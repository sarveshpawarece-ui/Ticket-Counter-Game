import type { DSAQuestion } from '../types/game';

/**
 * Array-based DSA Question Bank covering 10 core topics (40 questions total).
 */
export const QUESTION_BANK: DSAQuestion[] = [
  // 1. Stack (4)
  {
    id: 'Q-STK-01',
    topic: 'Stack',
    question: 'Which principle does a Stack follow when removing elements?',
    options: ['FIFO (First In, First Out)', 'LIFO (Last In, First Out)', 'Random Access', 'Priority Order'],
    correctIndex: 1,
    explanation: 'A Stack follows LIFO: the most recently pushed element is popped first.',
  },
  {
    id: 'Q-STK-02',
    topic: 'Stack',
    question: 'What is the time complexity of push() and pop() in a standard Stack?',
    options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
    correctIndex: 2,
    explanation: 'Both push and pop operate only at the top of the stack in constant O(1) time.',
  },
  {
    id: 'Q-STK-03',
    topic: 'Stack',
    question: 'Which data structure is typically used to implement function call recursion and Undo features?',
    options: ['Queue', 'Stack', 'Graph', 'Hash Table'],
    correctIndex: 1,
    explanation: 'The call stack and undo history both rely on LIFO ordering to return to the most recent state.',
  },
  {
    id: 'Q-STK-04',
    topic: 'Stack',
    question: 'Which error occurs when you attempt to pop() from an empty Stack?',
    options: ['Stack Overflow', 'Stack Underflow', 'Segmentation Fault', 'Deadlock'],
    correctIndex: 1,
    explanation: 'Attempting to remove an element from an empty stack triggers a Stack Underflow condition.',
  },

  // 2. Queue (4)
  {
    id: 'Q-QUE-01',
    topic: 'Queue',
    question: 'Which data structure follows FIFO (First In, First Out)?',
    options: ['Stack', 'Queue', 'Tree', 'Graph'],
    correctIndex: 1,
    explanation: 'A Queue serves elements in the exact order they arrive: First In, First Out.',
  },
  {
    id: 'Q-QUE-02',
    topic: 'Queue',
    question: 'In a Queue, where are new elements inserted and where are elements removed?',
    options: [
      'Inserted at Front, removed at Rear',
      'Inserted at Rear, removed at Front',
      'Inserted and removed at Top',
      'Inserted and removed at Middle',
    ],
    correctIndex: 1,
    explanation: 'ENQUEUE adds to the REAR and DEQUEUE removes from the FRONT.',
  },
  {
    id: 'Q-QUE-03',
    topic: 'Queue',
    question: 'Which Queue variant avoids wasted space in a fixed-size array by wrapping around?',
    options: ['Priority Queue', 'Circular Queue', 'Double Stack', 'Monotonic Stack'],
    correctIndex: 1,
    explanation: 'A Circular Queue connects the rear back to index 0 using modulo arithmetic.',
  },
  {
    id: 'Q-QUE-04',
    topic: 'Queue',
    question: 'Which traversal algorithm uses a Queue to visit nodes level by level?',
    options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Binary Search', 'Quick Sort'],
    correctIndex: 1,
    explanation: 'BFS uses a FIFO Queue to explore all neighbors at the current depth before moving deeper.',
  },

  // 3. Array (4)
  {
    id: 'Q-ARR-01',
    topic: 'Array',
    question: 'What is the time complexity to access an element by index in an Array?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctIndex: 0,
    explanation: 'Arrays store elements in contiguous memory, enabling direct O(1) address calculation.',
  },
  {
    id: 'Q-ARR-02',
    topic: 'Array',
    question: 'What is the worst-case time complexity of inserting an element at index 0 of an Array of size n?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctIndex: 2,
    explanation: 'All n existing elements must shift one position to the right, taking O(n) time.',
  },
  {
    id: 'Q-ARR-03',
    topic: 'Array',
    question: 'In a 0-indexed array of length n, what is the index of the last element?',
    options: ['n', 'n + 1', 'n - 1', 'n / 2'],
    correctIndex: 2,
    explanation: 'Indices run from 0 up to n - 1 inclusive.',
  },
  {
    id: 'Q-ARR-04',
    topic: 'Array',
    question: 'What happens when a Dynamic Array (like ArrayList or vector) runs out of capacity?',
    options: [
      'It crashes immediately',
      'It allocates a larger array and copies elements',
      'It converts into a Linked List',
      'It overwrites index 0',
    ],
    correctIndex: 1,
    explanation: 'Dynamic arrays typically double capacity and copy existing elements into the new buffer.',
  },

  // 4. Linked List (4)
  {
    id: 'Q-LNK-01',
    topic: 'Linked List',
    question: 'What does each node in a Singly Linked List contain?',
    options: [
      'Data and two pointers (prev, next)',
      'Data and a pointer to the next node',
      'Only an index and a value',
      'A hash key and bucket list',
    ],
    correctIndex: 1,
    explanation: 'Each node in a singly linked list stores its payload plus a reference to the next node.',
  },
  {
    id: 'Q-LNK-02',
    topic: 'Linked List',
    question: 'What is the time complexity to insert a node at the head of a Linked List?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctIndex: 0,
    explanation: 'Updating the new node’s next pointer and the head pointer takes O(1) time.',
  },
  {
    id: 'Q-LNK-03',
    topic: 'Linked List',
    question: 'Why does a Linked List not support O(1) random access by index?',
    options: [
      'Nodes are sorted alphabetically',
      'Nodes are not stored in contiguous memory',
      'Pointers only work in reverse',
      'Linked Lists are immutable',
    ],
    correctIndex: 1,
    explanation: 'You must traverse node by node from the head because nodes are scattered in memory.',
  },
  {
    id: 'Q-LNK-04',
    topic: 'Linked List',
    question: 'Which algorithm detects a cycle in a Linked List using O(1) extra space?',
    options: [
      'Floyd’s Tortoise and Hare (two pointers)',
      'Merge Sort',
      'Dijkstra’s Algorithm',
      'Binary Search',
    ],
    correctIndex: 0,
    explanation: 'A slow pointer (+1 step) and fast pointer (+2 steps) will meet if a cycle exists.',
  },

  // 5. Searching (4)
  {
    id: 'Q-SRC-01',
    topic: 'Searching',
    question: 'What prerequisite must an Array satisfy before Binary Search can be applied?',
    options: [
      'All elements must be unique',
      'The array must be sorted',
      'The array length must be a power of 2',
      'All elements must be positive',
    ],
    correctIndex: 1,
    explanation: 'Binary Search relies on sorted order to discard half of the search space each step.',
  },
  {
    id: 'Q-SRC-02',
    topic: 'Searching',
    question: 'What is the worst-case time complexity of Binary Search on n elements?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctIndex: 1,
    explanation: 'Halving the search interval each comparison takes at most O(log n) steps.',
  },
  {
    id: 'Q-SRC-03',
    topic: 'Searching',
    question: 'Which search algorithm checks elements one by one from start to end?',
    options: ['Binary Search', 'Linear Search', 'Interpolation Search', 'Jump Search'],
    correctIndex: 1,
    explanation: 'Linear Search scans sequentially and works on both sorted and unsorted lists.',
  },
  {
    id: 'Q-SRC-04',
    topic: 'Searching',
    question: 'At most how many comparisons does Binary Search need for a sorted array of 1,024 elements?',
    options: ['About 10', 'About 512', 'About 100', '1,024'],
    correctIndex: 0,
    explanation: 'Since 2^10 = 1,024, Binary Search takes about log₂(1024) = 10 comparisons.',
  },

  // 6. Sorting (4)
  {
    id: 'Q-SRT-01',
    topic: 'Sorting',
    question: 'What is the guaranteed worst-case time complexity of Merge Sort?',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
    correctIndex: 1,
    explanation: 'Merge Sort always divides the array in half and merges in linear time: O(n log n).',
  },
  {
    id: 'Q-SRT-02',
    topic: 'Sorting',
    question: 'Which sorting algorithm repeatedly swaps adjacent elements if they are in the wrong order?',
    options: ['Bubble Sort', 'Heap Sort', 'Counting Sort', 'Radix Sort'],
    correctIndex: 0,
    explanation: 'Bubble Sort compares adjacent pairs and bubbles larger elements toward the end.',
  },
  {
    id: 'Q-SRT-03',
    topic: 'Sorting',
    question: 'What is the average-case time complexity of Quick Sort?',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
    correctIndex: 1,
    explanation: 'With balanced pivot partitions, Quick Sort runs in O(n log n) average time.',
  },
  {
    id: 'Q-SRT-04',
    topic: 'Sorting',
    question: 'Which property means a sorting algorithm preserves the relative order of equal keys?',
    options: ['In-place', 'Stable', 'Recursive', 'Adaptive'],
    correctIndex: 1,
    explanation: 'A stable sort keeps equal elements in the same relative order as the input.',
  },

  // 7. Hashing (4)
  {
    id: 'Q-HSH-01',
    topic: 'Hashing',
    question: 'What is the average-case time complexity for lookup in a well-designed Hash Table?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctIndex: 0,
    explanation: 'A good hash function maps keys directly to buckets in O(1) expected time.',
  },
  {
    id: 'Q-HSH-02',
    topic: 'Hashing',
    question: 'What is it called when two different keys produce the same hash index?',
    options: ['Underflow', 'Collision', 'Recursion', 'Deadlock'],
    correctIndex: 1,
    explanation: 'When two keys map to the same bucket, a hash collision occurs.',
  },
  {
    id: 'Q-HSH-03',
    topic: 'Hashing',
    question: 'Which technique resolves hash collisions by storing a linked list at each bucket?',
    options: ['Separate Chaining', 'Binary Lifting', 'Topological Sort', 'Path Compression'],
    correctIndex: 0,
    explanation: 'Separate Chaining stores colliding elements in a list/chain at that bucket index.',
  },
  {
    id: 'Q-HSH-04',
    topic: 'Hashing',
    question: 'What happens when a Hash Table’s load factor becomes too high?',
    options: [
      'It converts to a Binary Tree',
      'It resizes (rehashes) into a larger table',
      'It deletes older keys automatically',
      'It stops accepting lookups',
    ],
    correctIndex: 1,
    explanation: 'Rehashing allocates a larger bucket array and reinserts keys to keep lookups fast.',
  },

  // 8. Graph (4)
  {
    id: 'Q-GRP-01',
    topic: 'Graph',
    question: 'Which data structure is used by Depth-First Search (DFS) on a Graph?',
    options: ['Queue', 'Stack (or recursion)', 'Heap', 'Trie'],
    correctIndex: 1,
    explanation: 'DFS explores as deep as possible along each branch using a Stack or call stack.',
  },
  {
    id: 'Q-GRP-02',
    topic: 'Graph',
    question: 'Which algorithm finds the shortest path in a weighted graph with non-negative edge weights?',
    options: ['Dijkstra’s Algorithm', 'Bubble Sort', 'Kruskal’s Algorithm', 'Preorder Traversal'],
    correctIndex: 0,
    explanation: 'Dijkstra’s Algorithm greedily relaxes shortest known distances with a priority queue.',
  },
  {
    id: 'Q-GRP-03',
    topic: 'Graph',
    question: 'For a sparse graph with V vertices and E edges, which representation uses O(V + E) space?',
    options: ['Adjacency Matrix', 'Adjacency List', 'Incidence Cube', 'Hash Matrix'],
    correctIndex: 1,
    explanation: 'An Adjacency List stores only existing edges, using O(V + E) memory.',
  },
  {
    id: 'Q-GRP-04',
    topic: 'Graph',
    question: 'A Topological Sort is only possible on which type of Graph?',
    options: [
      'Undirected Cyclic Graph',
      'Directed Acyclic Graph (DAG)',
      'Complete Undirected Graph',
      'Disconnected Tree',
    ],
    correctIndex: 1,
    explanation: 'Cycles make linear dependency ordering impossible, so only DAGs have a topological order.',
  },

  // 9. Tree (4)
  {
    id: 'Q-TRE-01',
    topic: 'Tree',
    question: 'In a Binary Search Tree (BST), which traversal visits nodes in sorted ascending order?',
    options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
    correctIndex: 1,
    explanation: 'Inorder traversal (Left → Root → Right) yields BST values in sorted order.',
  },
  {
    id: 'Q-TRE-02',
    topic: 'Tree',
    question: 'What is the maximum number of children a node can have in a Binary Tree?',
    options: ['1', '2', '3', 'Unlimited'],
    correctIndex: 1,
    explanation: 'Every node in a Binary Tree has at most two children: left and right.',
  },
  {
    id: 'Q-TRE-03',
    topic: 'Tree',
    question: 'What is the average search time complexity in a balanced Binary Search Tree?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctIndex: 1,
    explanation: 'A balanced BST has height O(log n), so search takes O(log n) comparisons.',
  },
  {
    id: 'Q-TRE-04',
    topic: 'Tree',
    question: 'In a Min-Heap tree, where is the smallest element always located?',
    options: ['At the rightmost leaf', 'At the root', 'At the middle level', 'At any leaf'],
    correctIndex: 1,
    explanation: 'The min-heap property guarantees every parent is <= its children, so the minimum is at the root.',
  },

  // 10. Time Complexity (4)
  {
    id: 'Q-CMP-01',
    topic: 'Time Complexity',
    question: 'Which Big-O notation represents the fastest-growing (slowest) runtime among these?',
    options: ['O(1)', 'O(log n)', 'O(n log n)', 'O(n²)'],
    correctIndex: 3,
    explanation: 'Quadratic O(n²) grows much faster than O(n log n), O(log n), or O(1).',
  },
  {
    id: 'Q-CMP-02',
    topic: 'Time Complexity',
    question: 'What is the time complexity of two nested loops each running from 1 to n?',
    options: ['O(n)', 'O(2n)', 'O(n²)', 'O(log n)'],
    correctIndex: 2,
    explanation: 'The inner loop executes n times for each of the n outer iterations: n × n = O(n²).',
  },
  {
    id: 'Q-CMP-03',
    topic: 'Time Complexity',
    question: 'What does O(1) time complexity mean?',
    options: [
      'It always takes 1 millisecond',
      'Runtime stays constant regardless of input size n',
      'It runs only once per program',
      'It uses 1 byte of memory',
    ],
    correctIndex: 1,
    explanation: 'O(1) means the number of operations does not grow as input size n increases.',
  },
  {
    id: 'Q-CMP-04',
    topic: 'Time Complexity',
    question: 'If an algorithm halves the problem size in every step, its time complexity is:',
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(2ⁿ)'],
    correctIndex: 1,
    explanation: 'Repeatedly dividing by 2 takes log₂(n) steps before reaching size 1.',
  },
];

/**
 * Fisher-Yates shuffle returning a new array of questions.
 */
export function shuffleQuestions(questions: DSAQuestion[]): DSAQuestion[] {
  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Array-backed Question Deck that draws random questions without repeating
 * until every question in the array has been used, then reshuffles.
 */
export class QuestionDeck {
  private pool: DSAQuestion[];
  private cursor = 0;

  constructor(source: DSAQuestion[] = QUESTION_BANK) {
    this.pool = shuffleQuestions(source);
  }

  /**
   * Draws the next non-repeating question from the array.
   */
  draw(): DSAQuestion {
    if (this.cursor >= this.pool.length) {
      this.pool = shuffleQuestions(this.pool);
      this.cursor = 0;
    }
    const q = this.pool[this.cursor];
    this.cursor += 1;
    return q;
  }

  /**
   * Finds a question by ID in the source array.
   */
  static findById(id: string): DSAQuestion | undefined {
    return QUESTION_BANK.find((q) => q.id === id);
  }

  /**
   * Resets and reshuffles the deck.
   */
  reset(): void {
    this.pool = shuffleQuestions(this.pool);
    this.cursor = 0;
  }

  remainingBeforeReshuffle(): number {
    return this.pool.length - this.cursor;
  }
}
