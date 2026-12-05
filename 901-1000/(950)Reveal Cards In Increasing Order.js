class QueueNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

class MyQueue {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  peek() {
    if (!this.head) {
      return null;
    }

    return this.head.val;
  }

  enqueue(val) {
    const newNode = new QueueNode(val);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }

    return this;
  }

  dequeue() {
    if (!this.head) {
      return null;
    }

    const deletedHead = this.head;

    if (this.head.next) {
      this.head = this.head.next;
    } else {
      this.head = null;
      this.tail = null;
    }

    return deletedHead.val;
  }
}

/**
 * @param {number[]} deck
 * @return {number[]}
 */
var deckRevealedIncreasing = function(deck) {
  const N = deck.length;
  const queue = new MyQueue();

  for (let i = 0; i < N; i++) {
    queue.enqueue(i);
  }

  deck.sort((a, b) => a - b);

  const res = Array(N);
  for (let i = 0; i < N; i++) {

    res[queue.dequeue()] = deck[i];
    if (queue.peek() != null) {
      queue.enqueue(queue.dequeue());
    }
  }

  return res;
};

// time:  O(nlogn)
// space: O(n)

// [1, 1000]
// [17, 13, 11, 2, 3, 5, 7]