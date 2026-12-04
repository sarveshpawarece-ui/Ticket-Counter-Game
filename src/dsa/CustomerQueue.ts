import type { Customer } from '../types/game';

/**
 * Singly-linked node used internally by the FIFO Queue.
 */
class QueueNode<T> {
  value: T;
  next: QueueNode<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

/**
 * Genuine FIFO (First-In, First-Out) Queue data structure implemented
 * using head and tail pointers for O(1) enqueue and O(1) dequeue.
 */
export class Queue<T> {
  private head: QueueNode<T> | null = null;
  private tail: QueueNode<T> | null = null;
  private count = 0;

  /**
   * ENQUEUE: Adds a new item at the REAR of the queue in O(1) time.
   */
  enqueue(item: T): void {
    const node = new QueueNode(item);
    if (this.tail === null) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.count += 1;
  }

  /**
   * DEQUEUE: Removes and returns the item at the FRONT of the queue in O(1) time.
   */
  dequeue(): T | undefined {
    if (this.head === null) {
      return undefined;
    }
    const frontValue = this.head.value;
    this.head = this.head.next;
    if (this.head === null) {
      this.tail = null;
    }
    this.count -= 1;
    return frontValue;
  }

  /**
   * Returns the item at the FRONT of the queue without removing it.
   */
  peek(): T | undefined {
    return this.head?.value;
  }

  /**
   * Returns the item at the REAR of the queue without removing it.
   */
  rear(): T | undefined {
    return this.tail?.value;
  }

  /**
   * Returns the number of items currently in the queue.
   */
  size(): number {
    return this.count;
  }

  /**
   * Returns true when the queue has no items.
   */
  isEmpty(): boolean {
    return this.count === 0;
  }

  /**
   * Removes all items from the queue.
   */
  clear(): void {
    this.head = null;
    this.tail = null;
    this.count = 0;
  }

  /**
   * Returns a shallow array snapshot from FRONT to REAR for UI rendering.
   */
  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;
    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }

  /**
   * Creates a shallow clone of the queue preserving exact FIFO order.
   */
  clone(): Queue<T> {
    const copy = new Queue<T>();
    let current = this.head;
    while (current !== null) {
      copy.enqueue(current.value);
      current = current.next;
    }
    return copy;
  }

  /**
   * Updates the front element in-place (used for updating front customer anger/status).
   */
  updateFront(updater: (front: T) => T): boolean {
    if (this.head === null) {
      return false;
    }
    this.head.value = updater(this.head.value);
    return true;
  }
}

export type CustomerQueue = Queue<Customer>;
