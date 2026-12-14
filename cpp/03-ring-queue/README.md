# C++ 03 · Circular queue  (15 min)

A **circular queue** (also called a ring buffer): a queue with a **fixed** capacity, stored in one array that wraps around: when the back
reaches the end of the array it continues at index 0. No shifting elements, no
`std::queue`, no `std::deque`.

## How it starts

The constructor takes **one** input, the capacity (the tests write `RingQueue q(3);`).
It makes an array of that many ints on the heap, with no items in it yet:

```text
RingQueue q(3);

data ──► [ _ | _ | _ ]     capacity 3 (slots), 0 items
          front is at index 0
```

So right after `RingQueue q(3);`, the tests expect `q.size() == 0`, `q.empty() == true`
and `q.full() == false`. Which members you keep (the array, the capacity, where the
front is, how many items) is up to you; the starter leaves them for you to choose.

## Members

| Member | Does |
|---|---|
| `RingQueue(capacity)` | makes the empty queue described above |
| `push(v)` | adds `v` at the back; returns `false` (and changes nothing) if full |
| `pop()` | removes the front and returns it |
| `front()` | returns the front without removing it |
| `size()`, `empty()`, `full()` | what they say |
| `~RingQueue()` | frees the array |

You may assume `pop()` and `front()` are never called on an empty queue.
Hint for the wrap: an index `i` moves to `(i + 1) % capacity`.

Reading (read it, close it, then solve):
- Chapter 8, Queues and the circular queue: https://learn.andrewcomputing.com/cpp/08-queues-and-ring-buffers/

Run: `pnpm cpp 03`  (or `makers cpp 03`)
