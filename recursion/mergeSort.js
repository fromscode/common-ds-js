function mergeSort(arr, start = 0, end = arr.length - 1) {
  if (start < end) {
    let mid = Math.floor((start + end) / 2);
    const leftSorted = mergeSort(arr.slice(start, mid + 1));
    const rightSorted = mergeSort(arr.slice(mid + 1, end + 1));
    return merge(leftSorted, rightSorted);
  }
  return arr;
}

function merge(leftSorted, rightSorted) {
  const arr = [];
  let left = 0;
  let right = 0;

  while (left < leftSorted.length && right < rightSorted.length) {
    if (leftSorted[left] <= rightSorted[right]) {
      arr.push(leftSorted[left]);
      ++left;
    } else {
      arr.push(rightSorted[right]);
      ++right;
    }
  }

  while (left < leftSorted.length) {
    arr.push(leftSorted[left++]);
  }

  while (right < rightSorted.length) {
    arr.push(rightSorted[right++]);
  }

  return arr;
}

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));
