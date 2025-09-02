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

  delete(value, node = this.root) {
    if (!node) return;

    if (value > node.data) {
      node.right = this.delete(value, node.right);
    } else if (value < node.data) {
      node.left = this.delete(value, node.left);
    } else {
      // node found

      // no child
      if (!node.left && !node.right) return null;

      // one child
      if (!node.left) return node.right;
      if (!node.right) return node.left;

      // two children
      let succ = this.#inOrderSuccessorParent(node.right);
      node.data = succ.data;
      node.right = this.delete(succ.data, node.right);
    }

    if (
      node === this.root &&
      node.data === value &&
      !node.left &&
      !node.right
    ) {
      this.root = null;
      return null;
    }

    return node;
  }

  #inOrderSuccessorParent(node) {
    let current = node;
    while (current.left) {
      current = current.left;
    }

    return current;
  }

  find(value) {
    let node = this.root;
    while (node && node.data !== value) {
      if (value > node.data) node = node.right;
      else node = node.left;
    }

    return node;
  }

  levelOrderForEach(callback) {
    if (!callback || typeof callback !== "function") {
      throw Error(
        "Callback function is needed as a parameter but not provided"
      );
    }

    let queue = [];
    let node = this.root;
    if (node) queue.push(node);

    while (queue.length) {
      node = queue.shift();
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
      callback(node);
    }
  }

  levelOrderForEachRecursive(callback) {
    if (!callback || typeof callback !== "function") {
      throw Error(
        "Callback function is needed as a parameter but not provided"
      );
    }

    const queue = [];
    let node = this.root;
    if (node) queue.push(node);

    function recurse() {
      if (!queue.length) return;

      const node = queue.shift();
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
      callback(node);
      recurse(queue);
    }
    recurse();
  }

  inOrderForEach(callback) {
    if (!callback || typeof callback !== "function") {
      throw Error(
        "Callback function is needed as a parameter but not provided"
      );
    }

    function recurse(node) {
      if (!node) return;

      recurse(node.left);
      callback(node);
      recurse(node.right);
    }

    recurse(this.root);
  }

  preOrderForEach(callback) {
    if (!callback || typeof callback !== "function") {
      throw Error(
        "Callback function is needed as a parameter but not provided"
      );
    }

    function recurse(node) {
      if (!node) return;

      callback(node);
      recurse(node.left);
      recurse(node.right);
    }

    recurse(this.root);
  }

  postOrderForEach(callback) {
    if (!callback || typeof callback !== "function") {
      throw Error(
        "Callback function is needed as a parameter but not provided"
      );
    }

    function recurse(node) {
      if (!node) return;

      recurse(node.left);
      recurse(node.right);
      callback(node);
    }

    recurse(this.root);
  }

  height(value) {
    const node = this.find(value);
    if (!node) return null;

    let height = 0;
    function dfs(node, depth) {
      if (!node) {
        height = Math.max(height, depth);
        return;
      }

      dfs(node.left, depth + 1);
      dfs(node.right, depth + 1);
    }

    dfs(node, -1);
    return height;
  }

  depth(value) {
    let node = this.root;
    let depth = 0;

    while (node && node.data !== value) {
      if (node.data > value) node = node.left;
      else node = node.right;
      ++depth;
    }

    if (!node) return null;
    return depth;
  }

  isBalanced() {
    function check(node) {
      if (!node) return 0;

      const left = check(node.left);
      if (left === -1) return -1;

      const right = check(node.right);
      if (right === -1) return -1;

      if (Math.abs(left - right) > 1) return -1;

      return 1 + Math.max(left, right);
    }

    return check(this.root) !== -1;
  }

  rebalance() {
    const arr = [];
    this.inOrderForEach((node) => arr.push(node.data));

    this.root = this.buildTree(arr);
  }
}
