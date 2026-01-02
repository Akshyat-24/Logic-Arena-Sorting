const container = document.getElementById("array-container");
const generateBtn = document.getElementById("generate");
const bubbleBtn = document.getElementById("bubble");
const selectionBtn = document.getElementById("selection");
const insertionBtn = document.getElementById("insertion");
const explanation = document.getElementById("explanation");

let array = [];
let speed = 300;
let isSorting = false;

function sleep() {
  return new Promise(resolve => setTimeout(resolve, speed));
}

function generateRandomArray(size = 20) {
  const arr = [];
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 280) + 20);
  }
  return arr;
}

function renderBars(arr, active = [], special = [], sorted = []) {
  container.innerHTML = "";

  for (let i = 0; i < arr.length; i++) {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = arr[i] + "px";

    if (sorted.includes(i)) {
      bar.style.backgroundColor = "#22c55e"; // green
    } else if (special.includes(i)) {
      bar.style.backgroundColor = "#facc15"; // yellow
    } else if (active.includes(i)) {
      bar.style.backgroundColor = "#ef4444"; // red
    }

    container.appendChild(bar);
  }
}

function explain(text) {
  explanation.textContent = text;
}

generateBtn.addEventListener("click", () => {
  if (isSorting) return;
  array = generateRandomArray();
  renderBars(array);
  explain("New array generated");
});

/* ================= BUBBLE SORT ================= */

bubbleBtn.addEventListener("click", async () => {
  if (isSorting) return;
  isSorting = true;

  let n = array.length;
  let sorted = [];

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      explain(`Comparing ${array[j]} and ${array[j + 1]}`);
      renderBars(array, [j, j + 1], [], sorted);
      await sleep();

      if (array[j] > array[j + 1]) {
        explain(`${array[j]} > ${array[j + 1]} → swap`);
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        renderBars(array, [j, j + 1], [], sorted);
        await sleep();
      }
    }
    sorted.push(n - i - 1);
  }

  sorted.push(0);
  renderBars(array, [], [], sorted);
  explain("Bubble Sort completed");
  isSorting = false;
});

/* ================= SELECTION SORT ================= */

selectionBtn.addEventListener("click", async () => {
  if (isSorting) return;
  isSorting = true;

  let n = array.length;
  let sorted = [];

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    explain(`Assume ${array[i]} is minimum`);
    renderBars(array, [], [minIndex], sorted);
    await sleep();

    for (let j = i + 1; j < n; j++) {
      explain(`Comparing ${array[j]} with current minimum ${array[minIndex]}`);
      renderBars(array, [j], [minIndex], sorted);
      await sleep();

      if (array[j] < array[minIndex]) {
        minIndex = j;
        explain(`New minimum found: ${array[minIndex]}`);
        renderBars(array, [], [minIndex], sorted);
        await sleep();
      }
    }

    if (minIndex !== i) {
      explain(`Swapping minimum ${array[minIndex]} with ${array[i]}`);
      [array[i], array[minIndex]] = [array[minIndex], array[i]];
      renderBars(array, [], [], sorted);
      await sleep();
    }

    sorted.push(i);
  }

  sorted.push(n - 1);
  renderBars(array, [], [], sorted);
  explain("Selection Sort completed");
  isSorting = false;
});

/* ================= INSERTION SORT ================= */

insertionBtn.addEventListener("click", async () => {
  if (isSorting) return;
  isSorting = true;

  let n = array.length;
  let sorted = [0];

  for (let i = 1; i < n; i++) {
    let key = array[i];
    let j = i - 1;

    explain(`Key selected: ${key}`);
    renderBars(array, [], [i], sorted);
    await sleep();

    while (j >= 0 && array[j] > key) {
      explain(`${array[j]} > ${key} → shift right`);
      array[j + 1] = array[j];
      renderBars(array, [j], [i], sorted);
      await sleep();
      j--;
    }

    array[j + 1] = key;
    explain(`Inserted ${key} at correct position`);
    sorted.push(i);
    renderBars(array, [], [], sorted);
    await sleep();
  }

  explain("Insertion Sort completed");
  isSorting = false;
});

/* ================= INITIAL LOAD ================= */

array = generateRandomArray();
renderBars(array);
explain("Generate array or choose a sorting algorithm");
