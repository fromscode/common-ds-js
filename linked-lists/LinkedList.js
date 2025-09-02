import Node from "./Node.js";

export default class LinkedList {
  head = null;
  tail = null;

  append(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
  }

  prepend(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
  }

  get size() {
    const temp = this.head;
    let size = 0;
    while (temp !== null) {
      temp = temp.next;
      ++size;
    }
    return size;
  }

  at(index) {
    let temp = 0;
    let tempNode = this.head;

    while (temp < index && tempNode !== null) {
      ++index;
      tempNode = tempNode.next;
    }

    return tempNode.value;
  }

  pop() {
    let tempNode = this.head;
    while (tempNode.next !== this.tail) {
      tempNode = tempNode.next;
    }

    tempNode.next = null;
    this.tail = tempNode;
  }

  contains(value) {
    let temp = this.head;
    while (temp) {
      if (temp.value === value) return true;
    }
    return false;
  }

  find(value) {
    let index = 0;
    let temp = this.head;
    while (temp) {
      if (temp.value === value) return index;
      ++index;
      temp = temp.next;
    }

    return null;
  }

  toString() {
    let temp = this.head;
    let str = "";
    while (temp) {
      str += `( ${temp.value} ) -> `;
      temp = temp.next;
    }
    str += "null";
    return str;
  }
}
