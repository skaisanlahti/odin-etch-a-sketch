// *** Variables and DOM elements ***
const DEFAULT_CANVAS_SIZE = 16;
const CANVAS_MIN_SIZE = 1;
const CANVAS_MAX_SIZE = 100;
const DEFAULT_COLOR = "#000000";
const MOUSE_BUTTON_LEFT = 0;
const MOUSE_BUTTON_RIGHT = 2;

let currentCanvasSize = DEFAULT_CANVAS_SIZE;
let showGridLines = false;
let currentColor = DEFAULT_COLOR;
let colorPickerOn = false;
let leftClickPressed = false;
let rightClickPressed = false;

const container = document.querySelector("#container");
const resetButton = document.querySelector("#resetButton");
const createCanvasButton = document.querySelector("#canvasButton");
const gridButton = document.querySelector("#gridButton");
const sizeInfo = document.querySelector(".currentSize");
const colorPicker = document.querySelector("#colorPicker");
const randomizer = document.querySelector("#randomizer");

// *** Functions ***
function preventDefault(event) {
  event.preventDefault();
}

function getCanvasSize() {
  const input = prompt(
    `Determine canvas side length (min = ${CANVAS_MIN_SIZE}, max = ${CANVAS_MAX_SIZE}).

Note:
If you fail to hit the given range, canvas size will default to ${DEFAULT_CANVAS_SIZE}x${DEFAULT_CANVAS_SIZE}.`,
  );

  if (input === null) {
    return null;
  }

  const size = Number(input);
  if (size < CANVAS_MIN_SIZE || size > CANVAS_MAX_SIZE || isNaN(size)) {
    return DEFAULT_CANVAS_SIZE;
  }

  return size;
}

function updateSizeInfo(size) {
  sizeInfo.textContent = `${size} x ${size}`;
}

function createNewCanvas(size) {
  container.innerHTML = ""; // remove previous squares

  for (let i = 0; i < size; i++) {
    const row = document.createElement("div");
    row.classList.add("row");
    container.appendChild(row);

    for (let j = 0; j < size; j++) {
      const square = document.createElement("div");
      square.classList.add("square");
      square.addEventListener("contextmenu", preventDefault);
      row.appendChild(square);
    }
  }
}

function updateGridLines(showGrid) {
  const squares = document.querySelectorAll(".square");

  if (showGrid) {
    gridButton.textContent = "Hide grid";
    squares.forEach((square) => {
      square.classList.add("grid");
    });
    return;
  }

  gridButton.textContent = "Show grid";
  squares.forEach((square) => {
    square.classList.remove("grid");
  });
}

function getRandomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function handleMouseEvents(event) {
  if (!(event instanceof MouseEvent)) {
    return;
  }

  if (event.type === "mouseup") {
    leftClickPressed = false;
    rightClickPressed = false;
    return;
  }

  if (event.type === "mousedown") {
    switch (event.button) {
      case MOUSE_BUTTON_LEFT: {
        leftClickPressed = true;
        break;
      }
      case MOUSE_BUTTON_RIGHT: {
        rightClickPressed = true;
        break;
      }
    }
  }

  if (colorPickerOn) {
    return;
  }

  const element = event.target;
  if (!(element instanceof HTMLElement)) {
    return;
  }

  if (!element.classList.contains("square")) {
    return;
  }

  if (rightClickPressed) {
    element.setAttribute("style", "background-color: white");
    return;
  }

  if (!leftClickPressed) {
    return;
  }

  if (randomizer.checked) {
    element.setAttribute("style", `background-color: ${getRandomRGB()}`);
    return;
  }

  element.setAttribute("style", `background-color: ${currentColor}`);
}

// *** Handle events ***

window.addEventListener("mousedown", handleMouseEvents);
window.addEventListener("mouseover", handleMouseEvents);
window.addEventListener("mouseup", handleMouseEvents);

// disable accidental drag/drop events when pressing down on mouse
document.body.addEventListener("dragstart", preventDefault);
document.body.addEventListener("drop", preventDefault);

resetButton.addEventListener("click", () => {
  createNewCanvas(currentCanvasSize);
  updateGridLines(showGridLines);
});

createCanvasButton.addEventListener("click", () => {
  const size = getCanvasSize();
  if (size === null) {
    return;
  }

  currentCanvasSize = size;
  updateSizeInfo(currentCanvasSize);

  createNewCanvas(currentCanvasSize);
  updateGridLines(showGridLines);
});

gridButton.addEventListener("click", () => {
  showGridLines = !showGridLines;
  updateGridLines(showGridLines);
});

colorPicker.addEventListener("click", () => {
  colorPickerOn = true;
});

colorPicker.addEventListener("change", (event) => {
  currentColor = event.target.value;
  randomizer.checked = false;
  colorPickerOn = false;
});

// *** Initialize ***

updateSizeInfo(currentCanvasSize);
createNewCanvas(currentCanvasSize);
updateGridLines(showGridLines);

if (colorPicker instanceof HTMLInputElement) {
  currentColor = colorPicker.value;
}

