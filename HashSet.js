export default class HashSet {
  loadFactor;
  capacity;
  numEntries;
  set;

  constructor() {
    this.loadFactor = 0.8;
    this.capacity = 16;
    this.numEntries = 0;
    this.set = Array.from({ length: 16 }, () => []);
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
    const newset = Array.from({ length: this.capacity }, () => []);

    const temp = this.set;
    this.set = newset;
    this.numEntries = 0;

    for (const bucket of temp) {
      if (bucket.length === 0) continue;

      for (const key of bucket) {
        this.add(key);
      }
    }
  }

  add(key) {
    const hashValue = this.hash(key);

    if (this.set[hashValue].length === 0) {
      this.set[hashValue].push(key);
      ++this.numEntries;
    } else {
      const bucket = this.set[hashValue];
      if (bucket.includes(key)) return;

      bucket.push(key);
      ++this.numEntries;
    }

    if (this.numEntries >= Math.ceil(this.loadFactor * this.capacity)) {
      this.grow();
    }
  }

  get(key) {
    const hashVal = this.hash(key);
    if (this.set[hashVal].length === 0) return null;

    const bucket = this.set[hashVal];
    for (const temp of bucket) {
      if (temp === key) return temp;
    }

    return null;
  }

  has(key) {
    const hashVal = this.hash(key);

    if (this.set[hashVal].length === 0) return false;

    const bucket = this.set[hashVal];
    return bucket.includes(key);
  }

  remove(key) {
    const hashVal = this.hash(key);

    if (this.set[hashVal].length === 0) return false;

    const bucket = this.set[hashVal];
    const newBucket = bucket.filter((temp) => temp !== key);

    this.set[hashVal] = newBucket;

    if (newBucket.length < bucket.length) {
      --this.numEntries;
      return true;
    }
    return false;
  }

  length() {
    return this.numEntries;
  }

  clear() {
    --this.numEntries;
    this.capacity = 16;
    this.set = Array.from({ length: 16 }, () => []);
  }

  keys() {
    const keys = [];
    for (const bucket of this.set) {
      for (const temp of bucket) {
        keys.push(temp);
      }
    }

    return keys;
  }
}
