class MinHeap {
  constructor(iterable = [], key = identity) {
    this.key = key;
    this.heap = [...iterable];
    heapify(this.heap, this.key);
  }
 
  heappush(item) {
    heappush(this.heap, item, this.key);
  }
 
  heappop() {
    if (this.heap.length === 0) throw new Error('IndexError: pop from empty heap');
    return heappop(this.heap, this.key);
  }
 
  heapreplace(item) {
    if (this.heap.length === 0) throw new Error('IndexError: replace on empty heap');
    return heapreplace(this.heap, item, this.key);
  }
 
  heappushpop(item) {
    return heappushpop(this.heap, item, this.key);
  }
 
  heapify() {
    heapify(this.heap, this.key);
  }
 
  peek() {
    if (this.heap.length === 0) throw new Error('IndexError: peek from empty heap');
    return this.heap[0];
  }
 
  get size() {
    return this.heap.length;
  }
 
  isEmpty() {
    return this.heap.length === 0;
  }
 
  toArray() {
    return [...this.heap];
  }
}

const identity = (x) => x;
  
function _siftdown(heap, startpos, pos, key) {
  const newitem = heap[pos];
  const newkey = key(newitem);
  while (pos > startpos) {
    const parentpos = (pos - 1) >> 1;
    const parent = heap[parentpos];
    if (newkey < key(parent)) {
      heap[pos] = parent;
      pos = parentpos;
      continue;
    }
    break;
  }
  heap[pos] = newitem;
}
 
function _siftup(heap, pos, key) {
  const endpos = heap.length;
  const startpos = pos;
  const newitem = heap[pos];
  let childpos = 2 * pos + 1;
  while (childpos < endpos) {
    const rightpos = childpos + 1;
    if (rightpos < endpos && !(key(heap[childpos]) < key(heap[rightpos]))) {
      childpos = rightpos;
    }
    heap[pos] = heap[childpos];
    pos = childpos;
    childpos = 2 * pos + 1;
  }
  heap[pos] = newitem;
  _siftdown(heap, startpos, pos, key);
}
 
function heappush(heap, item, key = identity) {
  heap.push(item);
  _siftdown(heap, 0, heap.length - 1, key);
}
 
function heappop(heap, key = identity) {
  const lastelt = heap.pop();
  if (heap.length > 0) {
    const returnitem = heap[0];
    heap[0] = lastelt;
    _siftup(heap, 0, key);
    return returnitem;
  }
  return lastelt;
}
 
function heapreplace(heap, item, key = identity) {
  const returnitem = heap[0];
  heap[0] = item;
  _siftup(heap, 0, key);
  return returnitem;
}
 
function heappushpop(heap, item, key = identity) {
  if (heap.length > 0 && key(heap[0]) < key(item)) {
    const tmp = heap[0];
    heap[0] = item;
    _siftup(heap, 0, key);
    return tmp;
  }
  return item;
}
 
function heapify(x, key = identity) {
  const n = x.length;
  for (let i = (n >> 1) - 1; i >= 0; i--) {
    _siftup(x, i, key);
  }
  return x;
}
 
function nsmallest(n, iterable, key = identity) {
  const heap = [...iterable];
  heapify(heap, key);
  const result = [];
  for (let i = 0; i < n && heap.length; i++) {
    result.push(heappop(heap, key));
  }
  return result;
}
 
function nlargest(n, iterable, key = identity) {
  const arr = [...iterable].sort((a, b) => key(b) - key(a));
  return arr.slice(0, n);
}