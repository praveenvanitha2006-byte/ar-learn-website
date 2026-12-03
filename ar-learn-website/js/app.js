const $ = id => document.getElementById(id);

/* ---------- 3D viewer ---------- */
const T = THREE, cv = $('cv'), vid = $('vid');
const R = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
const S = new T.Scene(), C = new T.PerspectiveCamera(45, 1, .1, 100);
S.add(new T.AmbientLight(0xffffff, .75));
const DL = new T.DirectionalLight(0xffffff, .9); DL.position.set(4, 6, 6); S.add(DL);

let grp = null, parts = [], sel = -1, auto = true, rx = .25, ry = 0, zoom = 9, drag = false, lx = 0, ly = 0, moved = 0, pd = 0;
const num = (v, d) => { v = Number(v); return isFinite(v) ? v : d; };
const vec = (a, d) => Array.isArray(a) ? [0, 1, 2].map(i => num(a[i], d[i])) : d.slice();
const validColor = c => /^#[0-9a-f]{6}$/i.test(c) ? c : '#9aa3b5';

function makeMesh(p) {
  const s = vec(p.size, [1, 1, 1]).map(v => Math.max(.05, Math.min(8, v)));
  let g;
  switch (p.shape) {
    case 'box': g = new T.BoxGeometry(1, 1, 1); break;
    case 'cylinder': g = new T.CylinderGeometry(.5, .5, 1, 32); break;
    case 'cone': g = new T.CylinderGeometry(0, .5, 1, 32); break;
    case 'torus': g = new T.TorusGeometry(.5, .12, 16, 48); break;
    default: g = new T.SphereGeometry(.5, 28, 28);
  }
  const op = Math.max(.15, Math.min(1, num(p.opacity, 1)));
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: validColor(p.color), roughness: .5, metalness: .1, transparent: op < 1, opacity: op }));
  m.scale.set(...s);
  m.position.set(...vec(p.pos, [0, 0, 0]).map(v => Math.max(-6, Math.min(6, v))));
  const r = vec(p.rot, [0, 0, 0]);
  m.rotation.set(r[0] * Math.PI / 180, r[1] * Math.PI / 180, r[2] * Math.PI / 180);
  return m;
}

function buildModel(list) {
  if (grp) S.remove(grp);
  const inner = new T.Group();
  parts = [];
  list.slice(0, 16).forEach(p => {
    const m = makeMesh(p);
    m.userData.i = parts.length;
    inner.add(m);
    parts.push({ n: String(p.name || 'Part'), d: String(p.desc || ''), c: validColor(p.color), m });
  });
  const b = new T.Box3().setFromObject(inner), c = b.getCenter(new T.Vector3()), sz = b.getSize(new T.Vector3());
  inner.position.sub(c);
  const holder = new T.Group();
  holder.add(inner);
  holder.scale.setScalar(4.2 / Math.max(sz.x, sz.y, sz.z, .1));
  grp = holder; S.add(grp);
  $('ph').hidden = true; sel = -1; ry = 0; rx = .25; zoom = 9;
}

function select(i) {
  sel = i;
  document.querySelectorAll('.part').forEach((e, k) => e.classList.toggle('on', k === i));
  const d = $('desc'); d.hidden = i < 0;
  if (i >= 0) d.textContent = parts[i].n + ': ' + parts[i].d;
}

function showParts() {
  const P = $('parts'); P.innerHTML = '';
  parts.forEach((p, i) => {
    const d = document.createElement('div'); d.className = 'part';
    const dot = document.createElement('span'); dot.className = 'dot'; dot.style.background = p.c;
    d.append(dot, document.createTextNode(p.n));
    d.onclick = () => select(i);
    P.appendChild(d);
  });
}

cv.addEventListener('pointerdown', e => { drag = true; moved = 0; lx = e.clientX; ly = e.clientY; cv.setPointerCapture(e.pointerId); });
cv.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - lx, dy = e.clientY - ly;
  moved += Math.abs(dx) + Math.abs(dy); ry += dx * .01; rx += dy * .01; lx = e.clientX; ly = e.clientY;
});
cv.addEventListener('pointerup', e => {
  drag = false;
  if (moved < 5 && grp) {
    const r = cv.getBoundingClientRect(), rc = new T.Raycaster();
    rc.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), C);
    const h = rc.intersectObjects(parts.map(p => p.m))[0];
    if (h) select(h.object.userData.i);
  }
});
cv.addEventListener('wheel', e => { e.preventDefault(); zoom = Math.min(18, Math.max(4, zoom + e.deltaY * .01)); }, { passive: false });
cv.addEventListener('touchmove', e => {
  if (e.touches.length == 2) {
    const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
    if (pd) zoom = Math.min(18, Math.max(4, zoom - (d - pd) * .03));
    pd = d;
  }
}, { passive: true });
cv.addEventListener('touchend', () => pd = 0);

$('spin').onclick = e => { auto = !auto; e.target.classList.toggle('on', auto); };

let stream = null;
$('ar').onclick = async e => {
  try {
    if (stream) {
      stream.getTracks().forEach(t => t.stop()); stream = null;
      vid.style.display = 'none'; e.target.classList.remove('on'); return;
    }
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    vid.srcObject = stream; await vid.play(); vid.style.display = 'block'; e.target.classList.add('on');
  } catch (err) {
    alert('Camera not available. Allow camera access, use HTTPS/localhost, or open on a phone.');
  }
};

function resize() {
  const r = cv.parentElement.getBoundingClientRect();
  if (!r.width) return;
  R.setSize(r.width, r.height, false); C.aspect = r.width / r.height; C.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

(function loop() {
  requestAnimationFrame(loop);
  if (grp) {
    if (auto && !drag) ry += .006;
    grp.rotation.set(rx, ry, 0);
    parts.forEach((p, i) => p.m.material.emissive.setHex(i === sel ? 0x666666 : 0));
  }
  C.position.z = zoom; R.render(S, C);
})();

/* ---------- App logic ---------- */
let img = null, expl = '', turns = [], ctl = null, timedOut = false, sample = null;

function enableTools(on) { $('quiz').disabled = !on; $('q').disabled = !on; $('send').disabled = !on; }

function resetOutput() {
  expl = ''; turns = []; $('chat').innerHTML = ''; $('quizbox').innerHTML = '';
  $('parts').innerHTML = ''; $('desc').hidden = true; enableTools(false);
}

function shrink(f) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => {
      const s = Math.min(1, 1024 / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = im.width * s; c.height = im.height * s;
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      res(c.toDataURL('image/jpeg', .82));
    };
    im.src = URL.createObjectURL(f);
  });
}

async function take(f) {
  if (!f || !f.type.startsWith('image/')) return;
  sample = null; $('sample').value = '';
  img = await shrink(f);
  $('pv').src = img; $('pv').style.display = 'block';
  $('drop').textContent = 'Change image'; $('go').disabled = false;
  resetOutput();
  $('out').textContent = 'Ready. Add your API key under Setup, then tap “Explain in 3D”.';
  $('status').textContent = '';
}

$('drop').onclick = () => $('file').click();
$('file').onchange = e => take(e.target.files[0]);
$('drop').ondragover = e => e.preventDefault();
$('drop').ondrop = e => { e.preventDefault(); take(e.dataTransfer.files[0]); };

/* Built-in samples */
$('sample').onchange = e => {
  const s = SAMPLES[e.target.value];
  if (!s) return;
  sample = s; img = null; resetOutput();
  $('pv').style.display = 'none'; $('drop').textContent = 'Tap or drop an image here'; $('go').disabled = true;
  buildModel(s.parts); showParts();
  expl = s.title + '\n\n' + s.explanation; $('out').textContent = expl;
  $('status').textContent = 'Sample loaded. Tap a part in the model or the list.';
  enableTools(true);
};

/* Explain with AI */
$('go').onclick = async () => {
  if (!img) return;
  ctl = new AbortController(); timedOut = false;
  const tm = setTimeout(() => { timedOut = true; ctl.abort(); }, 170000);
  $('go').disabled = true; $('stop').hidden = false;
  $('out').textContent = 'Analysing your image… this can take up to a minute.';
  $('status').textContent = 'Waiting for the AI…';
  try {
    const j = await aiExplain(img, $('lvl').value, $('lang').value, ctl.signal);
    buildModel(j.parts); showParts();
    expl = (j.title ? j.title + '\n\n' : '') + (j.explanation || '');
    $('out').textContent = expl; select(-1);
    $('status').textContent = 'Done. Tap a part in the model or the list.';
    enableTools(true);
  } catch (e) {
    $('out').textContent = e.name === 'AbortError'
      ? (timedOut ? 'This took too long. Try a clearer image or choose Brief.' : 'Stopped.')
      : e.message;
    $('status').textContent = '';
  }
  clearTimeout(tm); $('go').disabled = false; $('stop').hidden = true;
};
$('stop').onclick = () => ctl && ctl.abort();

/* Chat */
function bubble(t, c) {
  const d = document.createElement('div'); d.className = 'm ' + c; d.textContent = t;
  $('chat').appendChild(d); $('chat').scrollTop = 1e9; return d;
}
async function ask() {
  const t = $('q').value.trim();
  if (!t) return;
  $('q').value = ''; bubble(t, 'u');
  if (sample) { bubble(demoAnswer(sample, t), 'a'); return; }
  if (!img) return;
  turns.push({ role: 'user', content: t });
  const b = bubble('Thinking…', 'a'); $('send').disabled = true;
  try {
    const r = await aiChat(img, expl, $('lang').value, turns);
    b.textContent = r; turns.push({ role: 'assistant', content: r });
  } catch (e) { b.textContent = e.message; turns.pop(); }
  $('send').disabled = false;
}
$('send').onclick = ask;
$('q').onkeydown = e => { if (e.key === 'Enter') ask(); };

/* Quiz */
function renderQuiz(qs) {
  const qb = $('quizbox'); qb.innerHTML = '';
  let score = 0, done = 0;
  qs.forEach((x, i) => {
    const d = document.createElement('div'); d.className = 'q';
    const h = document.createElement('div'); h.textContent = (i + 1) + '. ' + x.q; d.appendChild(h);
    x.options.forEach((o, j) => {
      const b = document.createElement('button'); b.className = 'opt'; b.textContent = o;
      b.onclick = () => {
        if (d.dataset.d) return; d.dataset.d = 1;
        d.querySelectorAll('.opt').forEach((n, k) => { if (k === x.answer) n.classList.add('ok'); });
        if (j !== x.answer) b.classList.add('no'); else score++;
        const w = document.createElement('div'); w.className = 'note'; w.textContent = x.why; d.appendChild(w);
        if (++done === qs.length) {
          const s = document.createElement('div'); s.textContent = 'Score: ' + score + ' / ' + qs.length;
          s.style.fontWeight = '600'; qb.appendChild(s);
        }
      };
      d.appendChild(b);
    });
    qb.appendChild(d);
  });
}
$('quiz').onclick = async () => {
  const qb = $('quizbox'); $('quiz').disabled = true;
  if (sample) { renderQuiz(sample.quiz); $('quiz').disabled = false; return; }
  qb.textContent = 'Making questions…';
  try { renderQuiz(await aiQuiz(img, expl, $('lang').value)); }
  catch (e) { qb.textContent = e.message; }
  $('quiz').disabled = false;
};
