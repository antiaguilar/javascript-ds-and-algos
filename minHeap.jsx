// ---------- class wrapper, same method names as heapq functions ----------
 
class MinHeap {
  constructor(iterable = []) {
    this.heap = [...iterable];
    heapify(this.heap);
  }
 
  heappush(item) {
    heappush(this.heap, item);
  }
 
  heappop() {
    if (this.heap.length === 0) throw new Error('IndexError: pop from empty heap');
    return heappop(this.heap);
  }
 
  heapreplace(item) {
    if (this.heap.length === 0) throw new Error('IndexError: replace on empty heap');
    return heapreplace(this.heap, item);
  }
 
  heappushpop(item) {
    return heappushpop(this.heap, item);
  }
 
  heapify() {
    heapify(this.heap);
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

function _siftdown(heap, startpos, pos) {
  const newitem = heap[pos];
  while (pos > startpos) {
    const parentpos = (pos - 1) >> 1;
    const parent = heap[parentpos];
    if (newitem < parent) {
      heap[pos] = parent;
      pos = parentpos;
      continue;
    }
    break;
  }
  heap[pos] = newitem;
}
 
function _siftup(heap, pos) {
  const endpos = heap.length;
  const startpos = pos;
  const newitem = heap[pos];
  let childpos = 2 * pos + 1;
  while (childpos < endpos) {
    const rightpos = childpos + 1;
    if (rightpos < endpos && !(heap[childpos] < heap[rightpos])) {
      childpos = rightpos;
    }
    heap[pos] = heap[childpos];
    pos = childpos;
    childpos = 2 * pos + 1;
  }
  heap[pos] = newitem;
  _siftdown(heap, startpos, pos);
}
 
function heappush(heap, item) {
  heap.push(item);
  _siftdown(heap, 0, heap.length - 1);
}
 
function heappop(heap) {
  const lastelt = heap.pop();
  if (heap.length > 0) {
    const returnitem = heap[0];
    heap[0] = lastelt;
    _siftup(heap, 0);
    return returnitem;
  }
  return lastelt;
}
 
function heapreplace(heap, item) {
  const returnitem = heap[0];
  heap[0] = item;
  _siftup(heap, 0);
  return returnitem;
}
 
function heappushpop(heap, item) {
  if (heap.length > 0 && heap[0] < item) {
    const tmp = heap[0];
    heap[0] = item;
    _siftup(heap, 0);
    return tmp;
  }
  return item;
}
 
function heapify(x) {
  const n = x.length;
  for (let i = (n >> 1) - 1; i >= 0; i--) {
    _siftup(x, i);
  }
  return x;
}
 
function nsmallest(n, iterable) {
  const heap = [...iterable];
  heapify(heap);
  const result = [];
  for (let i = 0; i < n && heap.length; i++) {
    result.push(heappop(heap));
  }
  return result;
}
 
function nlargest(n, iterable) {
  const arr = [...iterable].sort((a, b) => b - a);
  return arr.slice(0, n);
}