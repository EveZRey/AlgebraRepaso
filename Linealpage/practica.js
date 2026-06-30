let currentMatrix = [];
let currentProblemType = "";
let currentAnswer = null;

const sizeSelect = document.getElementById("matrix-size");
const btnGenerate = document.getElementById("btn-generate");
const btnVerify = document.getElementById("btn-verify");
const displayArea = document.getElementById("display-area");
const matrixDisplay = document.getElementById("matrix-display");
const problemTitle = document.getElementById("problem-title");
const problemStatement = document.getElementById("problem-statement");
const inputArea = document.getElementById("input-area");
const feedbackArea = document.getElementById("feedback-area");

function generateRandomMatrix(rows, cols) {
  let matrix = [];
  for (let i = 0; i < rows; i++) {
    let row = [];
    for (let j = 0; j < cols; j++) {
      let val = Math.floor(Math.random() * 11) - 5;
      row.push(val);
    }
    matrix.push(row);
  }
  return matrix;
}

function matrixToLaTeX(matrix) {
  let tex = "\\begin{bmatrix} ";
  matrix.forEach((row, i) => {
    tex += row.join(" & ");
    if (i < matrix.length - 1) tex += " \\\\ ";
  });
  tex += " \\end{bmatrix}";
  return tex;
}

function updateMath() {
  if (window.MathJax) {
    MathJax.typesetPromise([displayArea]).catch((err) => console.error(err));
  }
}

function calculateDeterminantGauss(matrix) {
  let A = matrix.map((row) => [...row]);
  let n = A.length;
  let det = 1;
  let swaps = 0;

  for (let i = 0; i < n; i++) {
    let pivot = A[i][i];
    if (pivot === 0) {
      let swapRow = -1;
      for (let j = i + 1; j < n; j++) {
        if (A[j][i] !== 0) {
          swapRow = j;
          break;
        }
      }
      if (swapRow === -1) return 0;

      let temp = A[i];
      A[i] = A[swapRow];
      A[swapRow] = temp;
      swaps++;
      pivot = A[i][i];
    }

    for (let j = i + 1; j < n; j++) {
      let factor = A[j][i] / pivot;
      for (let k = i; k < n; k++) {
        A[j][k] -= factor * A[i][k];
      }
    }
    det *= pivot;
  }

  det = det * Math.pow(-1, swaps);
  return Math.round(det);
}

function calculateRREF(matrix) {
  let m = matrix.map((row) => [...row]);
  let lead = 0;
  let rowCount = m.length;
  let colCount = m[0].length;

  for (let r = 0; r < rowCount; r++) {
    if (colCount <= lead) return m;
    let i = r;

    while (Math.abs(m[i][lead]) < 1e-10) {
      i++;
      if (rowCount == i) {
        i = r;
        lead++;
        if (colCount == lead) return m;
      }
    }

    let temp = m[i];
    m[i] = m[r];
    m[r] = temp;

    let val = m[r][lead];
    for (let j = 0; j < colCount; j++) {
      m[r][j] /= val;
    }

    for (let i = 0; i < rowCount; i++) {
      if (i == r) continue;
      val = m[i][lead];
      for (let j = 0; j < colCount; j++) {
        m[i][j] -= val * m[r][j];
      }
    }
    lead++;
  }
  return m;
}

function setupProblem(matrix, rows, cols) {
  inputArea.innerHTML = "";
  feedbackArea.innerHTML = "";

  if (rows === cols) {
    const squareProblems = ["determinante", "cambio-base"];
    currentProblemType =
      squareProblems[Math.floor(Math.random() * squareProblems.length)];

    if (currentProblemType === "determinante") {
      problemTitle.innerText = "Problema: Cálculo de Determinante";
      problemStatement.innerHTML =
        "Utilizando el <strong>Método de Eliminación de Gauss</strong>, calcula el determinante de la matriz \\( A \\).";

      inputArea.innerHTML = `<input type="number" id="user-answer" class="input-math" placeholder="Valor numérico">`;
      currentAnswer = calculateDeterminantGauss(matrix);
    } else if (currentProblemType === "cambio-base") {
      problemTitle.innerText =
        "Problema: Matriz de Transición (Cambio de Base)";
      problemStatement.innerHTML = `Considera las columnas de la matriz \\( A \\) como los vectores de una base \\( \\beta \\) para \\( \\mathbb{R}^{${rows}} \\). Ingresa la matriz de transición de la base \\( \\beta \\) a la base canónica \\( C \\), es decir, \\( P_{C \\leftarrow \\beta} \\).`;

      let gridHTML = `<div class="matrix-input-grid" style="grid-template-columns: repeat(${cols}, 50px);">`;
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          gridHTML += `<input type="text" class="matrix-cell" data-row="${i}" data-col="${j}">`;
        }
      }
      gridHTML += `</div>`;
      inputArea.innerHTML = gridHTML;
    }
  } else {
    currentProblemType = "gauss-jordan";
    problemTitle.innerText = "Problema: Reducción de Gauss-Jordan";
    problemStatement.innerHTML =
      "Lleva la matriz a su forma escalonada reducida por renglones. <em>(Usa decimales)</em>.";

    let gridHTML = `<div class="matrix-input-grid" style="grid-template-columns: repeat(${cols}, 50px);">`;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        gridHTML += `<input type="text" class="matrix-cell" data-row="${i}" data-col="${j}">`;
      }
    }
    gridHTML += `</div>`;
    inputArea.innerHTML = gridHTML;
  }
}

btnGenerate.addEventListener("click", () => {
  const rows = Math.floor(Math.random() * 2) + 2;
  let cols = Math.floor(Math.random() * 3) + 2;

  if (Math.random() > 0.5) {
    cols = rows;
  }

  currentMatrix = generateRandomMatrix(rows, cols);

  matrixDisplay.innerHTML = `\\[ A = ${matrixToLaTeX(currentMatrix)} \\]`;
  displayArea.style.display = "block";

  setupProblem(currentMatrix, rows, cols);
  updateMath();
});

btnVerify.addEventListener("click", () => {
  feedbackArea.innerHTML = "";

  if (currentProblemType === "determinante") {
    const userInput = parseFloat(document.getElementById("user-answer").value);
    if (isNaN(userInput)) {
      feedbackArea.innerHTML = `<span class="incorrect">Por favor, ingresa un número válido.</span>`;
      return;
    }

    if (userInput === currentAnswer) {
      feedbackArea.innerHTML = `<span class="correct">¡Correcto! El determinante es ${currentAnswer}. Excelente uso de Gauss.</span>`;
    } else {
      feedbackArea.innerHTML = `<span class="incorrect">Incorrecto. Revisa tus operaciones por renglón y los cambios de signo.</span>`;
    }
  } else if (currentProblemType === "gauss-jordan") {
    const inputs = document.querySelectorAll(".matrix-cell");
    let userMatrix = [];
    let row = [];
    let colCount = currentMatrix[0].length;

    inputs.forEach((input, index) => {
      row.push(parseFloat(input.value) || 0);
      if ((index + 1) % colCount === 0) {
        userMatrix.push(row);
        row = [];
      }
    });

    const expectedMatrix = calculateRREF(currentMatrix);

    let isCorrect = true;
    for (let i = 0; i < expectedMatrix.length; i++) {
      for (let j = 0; j < expectedMatrix[0].length; j++) {
        if (Math.abs(userMatrix[i][j] - expectedMatrix[i][j]) > 0.05) {
          isCorrect = false;
          break;
        }
      }
    }

    if (isCorrect) {
      feedbackArea.innerHTML = `<span class="correct">¡Excelente! Tu reducción de Gauss-Jordan es perfecta.</span>`;
    } else {
      feedbackArea.innerHTML = `<span class="incorrect">Hay un error en tu matriz resultante. Revisa tus operaciones elementales.</span>`;
    }
  } else if (currentProblemType === "cambio-base") {
    const inputs = document.querySelectorAll(".matrix-cell");
    let userMatrix = [];
    let row = [];
    let colCount = currentMatrix[0].length;

    inputs.forEach((input, index) => {
      row.push(parseFloat(input.value) || 0);
      if ((index + 1) % colCount === 0) {
        userMatrix.push(row);
        row = [];
      }
    });

    let isCorrect = true;
    for (let i = 0; i < currentMatrix.length; i++) {
      for (let j = 0; j < currentMatrix[0].length; j++) {
        if (userMatrix[i][j] !== currentMatrix[i][j]) {
          isCorrect = false;
          break;
        }
      }
    }

    if (isCorrect) {
      feedbackArea.innerHTML = `<span class="correct">¡Correcto! Te diste cuenta de que las columnas ya están en la base canónica. La matriz de transición es la misma.</span>`;
    } else {
      feedbackArea.innerHTML = `<span class="incorrect">Incorrecto. Recuerda la teoría: si vas hacia la base canónica, ¿qué les pasa a los vectores de la base original?</span>`;
    }
  }
});
