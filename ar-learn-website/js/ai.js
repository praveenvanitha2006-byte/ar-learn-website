/* AI layer: calls the Anthropic API directly from the browser (replaces the Flask backend). */
const LEVELS = {
  brief: "a brief 4-5 sentence explanation",
  simple: "an explanation in very simple words with one everyday analogy",
  detailed: "a detailed explanation with key terms"
};

function imageBlock(dataUrl) {
  const m = /^data:(image\/\w+);base64,(.+)$/s.exec(dataUrl || "");
  if (!m) throw new Error("Please upload a valid image.");
  return { type: "image", source: { type: "base64", media_type: m[1], data: m[2] } };
}

function parseJson(text, opener = "{", closer = "}") {
  const a = text.indexOf(opener), b = text.lastIndexOf(closer);
  if (a < 0 || b < 0) throw new Error("The AI answer could not be read. Please try again.");
  return JSON.parse(text.slice(a, b + 1));
}

async function claude(messages, maxTokens, signal) {
  const key = document.getElementById("key").value.trim();
  if (!key) throw new Error("Add your Anthropic API key under Setup, or try a built-in sample.");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    signal,
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model: document.getElementById("model").value,
      max_tokens: maxTokens,
      messages
    })
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((j.error && j.error.message) || "API error (" + res.status + ")");
  return j.content.filter(b => b.type === "text").map(b => b.text).join("");
}

async function aiExplain(image, level, lang, signal) {
  const l = LEVELS[level] || LEVELS.brief;
  const prompt =
    "You are a tutor and a 3D modeller. Look at the student's image. Return ONLY one JSON object (no markdown, no code fences):\n" +
    '{"title":"...","explanation":"' + l + ", written in " + lang + '",' +
    '"parts":[{"name":"short name in ' + lang + '","desc":"one sentence on what it is/does in ' + lang + '",' +
    '"shape":"sphere|box|cylinder|cone|torus","color":"#rrggbb","pos":[x,y,z],"size":[sx,sy,sz],"rot":[rx,ry,rz],"opacity":1}]}\n' +
    "Rules: build a simple 3D model of what the image shows out of 4 to 14 primitive parts so it looks like the object or diagram. " +
    "y is up. Keep all positions between -3 and 3. size is the full width/height/depth of the part (a cylinder's height is sy and its " +
    "diameter is sx and sz; a sphere with different sizes is an ellipsoid). rot is in degrees. Use realistic colours from the image. " +
    "Use opacity 0.3-0.6 for outer shells, membranes or glass so inner parts are visible. Each part must be a meaningful labelled part of the image.";
  const text = await claude([{ role: "user", content: [imageBlock(image), { type: "text", text: prompt }] }], 4000, signal);
  const data = parseJson(text);
  if (!data.parts || !data.parts.length) throw new Error("No model parts were returned. Please try again.");
  return data;
}

async function aiChat(image, explanation, lang, turns) {
  const intro =
    "You are a friendly tutor. The student uploaded the attached image. Earlier explanation:\n" + explanation +
    "\nAnswer doubts briefly in " + lang + ", plain text, no markdown. Student's first question: ";
  const msgs = turns.map(t => ({ role: t.role, content: t.content }));
  msgs[0].content = [imageBlock(image), { type: "text", text: intro + msgs[0].content }];
  return claude(msgs, 800);
}

async function aiQuiz(image, explanation, lang) {
  const prompt =
    "Make 3 multiple-choice questions on this image and explanation. Language: " + lang + ".\nExplanation:\n" + explanation +
    '\nReturn ONLY JSON: [{"q":"...","options":["...","...","...","..."],"answer":0,"why":"one sentence"}]; answer is the index of the correct option.';
  const text = await claude([{ role: "user", content: [imageBlock(image), { type: "text", text: prompt }] }], 1500);
  return parseJson(text, "[", "]");
}
