function fibs(num) {
  if (num <= 0) return [];

  if (num === 1) return [0];
  if (num === 2) return [0, 1];

  const arr = [0, 1];
  for (let i = 2; i < num; ++i) {
    arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
  }

  return arr;
}

console.log(fibs(8));

function fibsRec(num, arr = []) {
  if (num <= 0) return arr;
  if (num === 1) {
    arr.push(1);
    return arr;
  }
  if (num == 2) {
    arr.push(0);
    arr.push(1);
    return arr;
  }

  const temp = fibsRec(num - 1, arr);

  arr.push(temp.at(-1) + temp.at(-2));
  return arr;
}

console.log(fibsRec(8));
