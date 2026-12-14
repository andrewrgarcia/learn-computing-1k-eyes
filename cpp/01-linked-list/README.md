# C++ 01 · Linked list  (15 min)

Where voidland chapter 3 stopped. You own every node: you `new` it, you `delete` it.

```cpp
struct Node { int value; Node* next; };
```

## How it starts

There is no class here, just functions. A list is one pointer, `head`. The tests start
every list empty:

```cpp
Node* head = nullptr;
```

```text
head ──► ∅          (no nodes yet; size(head) == 0, to_vector(head) is {})
```

After `push_back(head, 1)` and `push_back(head, 2)`:

```text
head ──► [1 | ●]──► [2 | ∅]
```

## Functions

Write these in `linked_list.cpp`:

| Function | Does |
|---|---|
| `push_front(head, v)` | puts a new node with `v` at the start |
| `push_back(head, v)` | puts a new node with `v` at the end (works on an empty list too) |
| `size(head)` | how many nodes |
| `to_vector(head)` | the values in order, as a `std::vector<int>` |
| `reverse(head)` | flips the list in place and returns the new head; no new nodes |
| `free_list(head)` | deletes every node and sets `head` to `nullptr` |

`head` is passed as `Node*&` where the function may change which node is first.

The tests run with AddressSanitizer: a node you forget to `delete`, or one you use after
deleting it, fails the run even if every check passes.

Reading (read it, close it, then solve):
- Chapter 3, Pointers and references: https://learn.andrewcomputing.com/cpp/02-pointers-and-references/
- Chapter 4, The heap and the three memory bugs: https://learn.andrewcomputing.com/cpp/03-the-heap/
- Chapter 5, Linked lists: https://learn.andrewcomputing.com/cpp/04-linked-lists/

Run: `pnpm cpp 01`  (or `makers cpp 01`)
