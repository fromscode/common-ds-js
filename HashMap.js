export default class HashMap {
  loadFactor;
  capacity;
  numEntries;
  map;

  constructor() {
    this.loadFactor = 0.8;
    this.capacity = 16;
    this.numEntries = 0;
    this.map = new Array(16).fill(null).map(() => []);
  }

  hash(key) {
    let hashCode = 0;
    const pm = 31;

    for (let i = 0; i < key.length; ++i) {
      hashCode = (hashCode * pm + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  grow() {
    this.capacity *= 2;
    const newMap = new Array(this.capacity).fill(null).map(() => []);

    const temp = this.map;
    this.map = newMap;
    this.numEntries = 0;

    for (const bucket of temp) {
      if (bucket.length === 0) continue;

      for (const pair of bucket) {
        this.set(pair[0], pair[1]);
      }
    }
  }

  set(key, val) {
    const hashValue = this.hash(key);

    if (this.map[hashValue].length === 0) {
      this.map[hashValue].push([key, val]);
      ++this.numEntries;
    } else {
      const bucket = this.map[hashValue];
      for (let i = 0; i < bucket.length; ++i) {
        if (bucket[i][0] === key) {
          bucket[i][1] = val;
          return;
        }
      }

      bucket.push([key, val]);
      ++this.numEntries;
    }

    if (this.numEntries >= Math.ceil(this.loadFactor * this.capacity)) {
      this.grow();
    }
  }

  get(key) {
    const hashVal = this.hash(key);
    if (this.map[hashVal].length === 0) return null;

    const bucket = this.map[hashVal];
    for (let i = 0; i < bucket.length; ++i) {
      if (bucket[i][0] == key) return bucket[i][1];
    }

    return null;
  }

  has(key) {
    const hashVal = this.hash(key);

    if (this.map[hashVal].length === 0) return false;

    const bucket = this.map[hashVal];
    for (let i = 0; i < bucket.length; ++i) {
      if (bucket[i][0] === key) return true;
    }

    return false;
  }

  remove(key) {
    const hashVal = this.hash(key);

    if (this.map[hashVal].length === 0) return false;

    const bucket = this.map[hashVal];
    const newBucket = bucket.filter((pair) => pair[0] !== key);

    this.map[hashVal] = newBucket;

    return newBucket.length < bucket.length;
  }

  length() {
    let length = 0;
    for (const bucket of this.map) {
      length += bucket.length;
    }

    return length;
  }

  clear() {
    this.map = new Array(16).fill(null).map(() => []);
  }

  keys() {
    const keys = [];
    for (const bucket of this.map) {
      for (const pair of this.map) {
        keys.push(pair[0]);
      }
    }

    return keys;
  }

  values() {
    const values = [];
    for (const bucket of this.map) {
      for (const pair of this.map) {
        values.push(pair[1]);
      }
    }

    return values;
  }

  entries() {
    const entries = [];
    for (const bucket of this.map) {
      for (const pair of bucket) {
        entries.push([pair[0], pair[1]]);
      }
    }
    return entries;
  }
}
