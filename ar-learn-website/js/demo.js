/* Built-in samples: let the site work with no server and no API key. */
const SAMPLES = {
  atom: {
    title: "Atom (Bohr model)",
    explanation: "An atom is the smallest unit of an element. At the centre is the nucleus, made of positively charged protons and neutral neutrons. Electrons, which carry negative charge, move around the nucleus in energy levels called shells. In a neutral atom the number of electrons equals the number of protons.",
    parts: [
      {name:"Nucleus",desc:"The dense centre of the atom that holds almost all of its mass.",shape:"sphere",color:"#ef4444",pos:[0,0,0],size:[0.9,0.9,0.9],rot:[0,0,0],opacity:1},
      {name:"Proton",desc:"Positively charged particle inside the nucleus; its count decides the element.",shape:"sphere",color:"#f97316",pos:[0.25,0.2,0.2],size:[0.45,0.45,0.45],rot:[0,0,0],opacity:1},
      {name:"Neutron",desc:"Particle with no charge in the nucleus; adds mass.",shape:"sphere",color:"#9ca3af",pos:[-0.25,-0.15,0.2],size:[0.45,0.45,0.45],rot:[0,0,0],opacity:1},
      {name:"First shell",desc:"Inner energy level that holds up to 2 electrons.",shape:"torus",color:"#60a5fa",pos:[0,0,0],size:[2.6,2.6,2.6],rot:[75,0,0],opacity:0.5},
      {name:"Second shell",desc:"Next energy level that holds up to 8 electrons.",shape:"torus",color:"#38bdf8",pos:[0,0,0],size:[4.4,4.4,4.4],rot:[75,40,0],opacity:0.4},
      {name:"Electron A",desc:"Negatively charged particle orbiting in the first shell.",shape:"sphere",color:"#3b82f6",pos:[1.3,0,0],size:[0.3,0.3,0.3],rot:[0,0,0],opacity:1},
      {name:"Electron B",desc:"Negatively charged particle in the second shell.",shape:"sphere",color:"#3b82f6",pos:[-2.0,0.3,0.8],size:[0.3,0.3,0.3],rot:[0,0,0],opacity:1}
    ],
    quiz: [
      {q:"Which particles are found in the nucleus?",options:["Protons and neutrons","Electrons and protons","Only electrons","Neutrons and electrons"],answer:0,why:"The nucleus contains protons and neutrons; electrons orbit outside it."},
      {q:"What charge does an electron have?",options:["Positive","Negative","Neutral","It changes"],answer:1,why:"Electrons carry a negative charge."},
      {q:"How many electrons can the first shell hold?",options:["1","2","8","18"],answer:1,why:"The first shell is full with 2 electrons."}
    ],
    faq: [
      {k:["proton"],a:"Protons are positively charged particles in the nucleus. The number of protons is the atomic number and decides which element the atom is."},
      {k:["electron"],a:"Electrons are tiny negatively charged particles that move around the nucleus in shells."},
      {k:["neutron"],a:"Neutrons have no charge. They sit in the nucleus and add mass."},
      {k:["shell","orbit"],a:"Shells are energy levels. The first holds up to 2 electrons and the second up to 8."}
    ]
  },

  solar: {
    title: "The Solar System",
    explanation: "The Solar System is the Sun and everything that orbits it. The Sun is a star that gives light and heat. Four small rocky planets (Mercury, Venus, Earth, Mars) are close to the Sun. Farther out are giant planets such as Jupiter and Saturn. Sizes and distances in this model are not to scale.",
    parts: [
      {name:"Sun",desc:"The star at the centre; its gravity holds the planets in orbit.",shape:"sphere",color:"#facc15",pos:[0,0,0],size:[1.8,1.8,1.8],rot:[0,0,0],opacity:1},
      {name:"Mercury",desc:"Smallest planet and closest to the Sun.",shape:"sphere",color:"#9ca3af",pos:[1.5,0,0.3],size:[0.22,0.22,0.22],rot:[0,0,0],opacity:1},
      {name:"Venus",desc:"Hottest planet, wrapped in thick clouds.",shape:"sphere",color:"#fbbf24",pos:[-1.9,0,0.6],size:[0.4,0.4,0.4],rot:[0,0,0],opacity:1},
      {name:"Earth",desc:"Our home, the only known planet with life.",shape:"sphere",color:"#3b82f6",pos:[0.8,0,2.3],size:[0.42,0.42,0.42],rot:[0,0,0],opacity:1},
      {name:"Mars",desc:"The red planet, with iron-rich dust.",shape:"sphere",color:"#dc2626",pos:[-2.5,0,-1.2],size:[0.3,0.3,0.3],rot:[0,0,0],opacity:1},
      {name:"Jupiter",desc:"The largest planet, a gas giant.",shape:"sphere",color:"#d97706",pos:[2.6,0,-1.8],size:[1.0,1.0,1.0],rot:[0,0,0],opacity:1},
      {name:"Saturn's rings",desc:"Saturn is famous for its bright rings of ice and rock.",shape:"torus",color:"#fde68a",pos:[-0.6,0,-2.7],size:[1.3,1.3,1.3],rot:[80,0,0],opacity:0.8}
    ],
    quiz: [
      {q:"Which object is at the centre of the Solar System?",options:["Earth","The Sun","Jupiter","The Moon"],answer:1,why:"The Sun's gravity holds all the planets in orbit."},
      {q:"Which is the largest planet?",options:["Earth","Mars","Jupiter","Mercury"],answer:2,why:"Jupiter is the largest planet."},
      {q:"Which planet is called the red planet?",options:["Venus","Mars","Saturn","Mercury"],answer:1,why:"Mars looks red because of iron-rich dust."}
    ],
    faq: [
      {k:["sun"],a:"The Sun is a star. Its light and heat support life on Earth, and its gravity keeps the planets in orbit."},
      {k:["earth"],a:"Earth is the third planet from the Sun and the only one known to have life."},
      {k:["jupiter"],a:"Jupiter is a gas giant and the biggest planet in the Solar System."},
      {k:["saturn","ring"],a:"Saturn's rings are made of countless pieces of ice and rock."}
    ]
  },

  cell: {
    title: "Plant Cell",
    explanation: "A plant cell is the basic unit of a plant. It has a rigid cell wall outside the cell membrane. Inside, the nucleus controls the cell, chloroplasts make food by photosynthesis, mitochondria release energy, and a large central vacuole stores water and keeps the cell firm.",
    parts: [
      {name:"Cell wall",desc:"Rigid outer layer that gives the cell its shape and support.",shape:"box",color:"#16a34a",pos:[0,0,0],size:[5,3.4,3.4],rot:[0,0,0],opacity:0.3},
      {name:"Central vacuole",desc:"Large sac that stores water and keeps the cell firm.",shape:"sphere",color:"#93c5fd",pos:[0.7,0,0],size:[2.4,2.0,2.0],rot:[0,0,0],opacity:0.55},
      {name:"Nucleus",desc:"Controls the cell and holds the DNA.",shape:"sphere",color:"#7c3aed",pos:[-1.7,0.5,0.3],size:[1.0,1.0,1.0],rot:[0,0,0],opacity:1},
      {name:"Chloroplast",desc:"Contains chlorophyll and makes food by photosynthesis.",shape:"sphere",color:"#22c55e",pos:[1.5,1.1,0.6],size:[0.9,0.5,0.5],rot:[0,0,20],opacity:1},
      {name:"Chloroplast 2",desc:"Another chloroplast; plant cells have many.",shape:"sphere",color:"#22c55e",pos:[1.6,-1.0,-0.5],size:[0.9,0.5,0.5],rot:[0,0,-20],opacity:1},
      {name:"Mitochondrion",desc:"The powerhouse that releases energy from food.",shape:"sphere",color:"#f97316",pos:[-1.7,-0.9,-0.3],size:[0.8,0.4,0.4],rot:[0,0,30],opacity:1}
    ],
    quiz: [
      {q:"Which structure makes food by photosynthesis?",options:["Nucleus","Mitochondrion","Chloroplast","Cell wall"],answer:2,why:"Chloroplasts contain chlorophyll and carry out photosynthesis."},
      {q:"What does the cell wall do?",options:["Stores DNA","Gives shape and support","Makes energy","Digests food"],answer:1,why:"The cell wall is a rigid layer that supports the cell."},
      {q:"Which part stores water in a plant cell?",options:["Central vacuole","Nucleus","Mitochondrion","Chloroplast"],answer:0,why:"The large central vacuole stores water."}
    ],
    faq: [
      {k:["chloroplast","photosynthesis"],a:"Chloroplasts hold chlorophyll and use sunlight, water and carbon dioxide to make glucose and oxygen."},
      {k:["nucleus"],a:"The nucleus holds the cell's DNA and controls its activities."},
      {k:["mitochondri"],a:"Mitochondria release energy from food through respiration."},
      {k:["vacuole"],a:"The central vacuole stores water and helps keep the cell firm."}
    ]
  }
};

function demoAnswer(sample, question) {
  const q = question.toLowerCase();
  const hit = sample.faq.find(f => f.k.some(w => q.includes(w)));
  return hit ? hit.a : "In sample mode I can answer only a few questions about the parts shown. Add your API key under Setup and upload your own image to ask anything.";
}
