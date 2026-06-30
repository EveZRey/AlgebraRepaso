const flashcardsData = [
  {
    question:
      "¿Qué ecuación se plantea para verificar si un conjunto de vectores es linealmente independiente?",
    answer:
      "La combinación lineal nula: \\( \\alpha_1\\vec{v}_1 + \\alpha_2\\vec{v}_2 + \\dots + \\alpha_n\\vec{v}_n = \\vec{0} \\), donde se debe cumplir que todos los escalares \\( \\alpha_i = 0 \\).",
  },
  {
    question:
      "En el algoritmo de Gauss-Jordan, ¿cómo se expresa el resultado cuando existen variables libres?",
    answer:
      "Se realiza una parametrización asignando variables de holgura como \\( x_3 = t \\) (con \\( t \\in \\mathbb{R} \\)) para escribir el vector solución general.",
  },
  {
    question:
      "¿Cuáles son las dos condiciones axiomáticas para que una función \\( T: V \\to W \\) sea una transformación lineal?",
    answer:
      "1) Preservar la suma: \\( T(\\vec{u}+\\vec{v}) = T(\\vec{u}) + T(\\vec{v}) \\)<br>2) Preservar el escalar: \\( T(\\alpha\\vec{v}) = \\alpha T(\\vec{v}) \\).",
  },
  {
    question:
      "¿Qué denota la expresión \\( [T]_\\alpha^\\beta \\) en los diagramas conmutativos?",
    answer:
      "Representa la matriz asociada a la transformación lineal \\( T \\) que toma vectores en la base \\( \\alpha \\) y devuelve su imagen expresada en la base \\( \\beta \\).",
  },
  {
    question:
      "¿Cuál es la ecuación fundamental para calcular los eigenvalores \\( \\lambda \\) de una matriz cuadrada \\( A \\)?",
    answer:
      "Se resuelve el polinomio característico mediante el determinante: \\( \\det(A - \\lambda I) = 0 \\).",
  },
];

let currentIndex = 0;

const cardFront = document.getElementById("card-front");
const cardBack = document.getElementById("card-back");
const flashcard = document.getElementById("flashcard");
const btnNext = document.getElementById("btn-next");
const btnPrev = document.getElementById("btn-prev");
const btnFlip = document.getElementById("btn-flip");

function loadCard(index) {
  cardFront.innerHTML = flashcardsData[index].question;
  cardBack.innerHTML = flashcardsData[index].answer;

  if (flashcard.classList.contains("is-flipped")) {
    flashcard.classList.remove("is-flipped");

    setTimeout(() => renderMath(), 250);
  } else {
    renderMath();
  }
}

function renderMath() {
  if (window.MathJax && window.MathJax.typesetPromise) {
    MathJax.typesetPromise([cardFront, cardBack]).catch((err) =>
      console.error("Error MathJax:", err.message),
    );
  }
}

flashcard.addEventListener("click", () => {
  flashcard.classList.toggle("is-flipped");
});

btnFlip.addEventListener("click", (e) => {
  e.stopPropagation();
  flashcard.classList.toggle("is-flipped");
});

btnNext.addEventListener("click", (e) => {
  e.stopPropagation();
  currentIndex = (currentIndex + 1) % flashcardsData.length;
  loadCard(currentIndex);
});

btnPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  currentIndex =
    (currentIndex - 1 + flashcardsData.length) % flashcardsData.length;
  loadCard(currentIndex);
});

document.addEventListener("DOMContentLoaded", () => {
  loadCard(currentIndex);
});

document.addEventListener("DOMContentLoaded", () => {
  loadCard(currentIndex);

  const modal = document.getElementById("welcome-modal");
  const btnCloseModal = document.getElementById("btn-close-modal");

  if (modal && btnCloseModal) {
    btnCloseModal.addEventListener("click", () => {
      modal.classList.add("hidden");
    });
  }
});
