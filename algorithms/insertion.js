export async function insertionSort(arr, renderBars, sleep) {
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;

      renderBars(arr);
      await sleep();
    }

    arr[j + 1] = key;
    renderBars(arr);
    await sleep();
  }
}
