import Node from "./Node.js";

export default class Tree {
  root;

  constructor(array) {
    const sorted = [...new Set(array)].toSorted((a, b) => a - b); // remove dupes and sort

    this.root = this.buildTree(sorted);
  }

  buildTree(array, start = 0, end = array.length - 1) {
    if (start > end) return null;

    let mid = Math.floor((start + end) / 2);
    const root = new Node(array[mid]);

    root.left = this.buildTree(array, start, mid - 1);
    root.right = this.buildTree(array, mid + 1, end);

    return root;
  }

  insert(value) {
    if (!this.root) {
      this.root = new Node(value);
      return;
    }

    const node = new Node(value);
    let temp = this.root;
    while (true) {
      if (temp.data < value) {
        if (!temp.right) {
          temp.right = node;
          return;
        } else {
          temp = temp.right;
        }
      } else {
        if (!temp.left) {
          temp.left = node;
          return;
        } else {
          temp = temp.left;
        }
      }
    }
  }
}
