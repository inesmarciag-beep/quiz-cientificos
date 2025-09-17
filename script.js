const questions = [
  {
    question: "¿Qué te motiva más?",
    options: ["Explorar el espacio", "Investigar el océano", "Innovar en medicina", "Resolver problemas matemáticos"],
  },
  {
    question: "¿Cómo prefieres trabajar?",
    options: ["En un laboratorio", "En la naturaleza", "Con computadoras", "Con personas"],
  },
  {
    question: "Tu herramienta favorita sería:",
    options: ["Microscopio", "Computadora", "Submarino", "Telescope"],
  }
];

const results = {
  "Explorar el espacio": {
    name: "Arístides Bastidas (astrónomo peruano ficticio para ejemplo)",
    fact: "Inspirado por el universo, apoyado por CONCYTEC en proyectos de astronomía."
  },
  "Investigar el océano": {
    name: "Yolanda Villacorta",
    fact: "Destacada investigadora marina, reconocida por sus aportes a la biodiversidad."
  },
  "Innovar en medicina": {
    name: "Fabiola León-Velarde",
    fact: "Científica peruana reconocida por sus investigaciones en fisiología de altura."
  },
  "Resolver problemas matemáticos": {
    name: "Godofredo García",
    fact: "Matemático peruano con aportes en geometría diferencial y ecuaciones."
  }
};

let currentQuestion = 0;
let selectedAnswer = "";

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => {
      document.querySelectorAll("#options button").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedAnswer = opt;
      nextBtn.disabled = false;
    };
    optionsEl.appendChild(btn);
  });
  nextBtn.disabled = true;
}

nextBtn.onclick = () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  document.getElementById("quiz-container").classList.add("hidden");
  const res = results[selectedAnswer] || {name: "Un científico peruano", fact: "Aportando a la ciencia desde Perú con apoyo de CONCYTEC."};
  resultEl.innerHTML = `<h2>Eres como <span>${res.name}</span></h2><p>${res.fact}</p>`;
  resultEl.classList.remove("hidden");
}

loadQuestion();
