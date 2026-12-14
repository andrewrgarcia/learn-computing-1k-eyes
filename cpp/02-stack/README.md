# C++ 02 · Stack on a growing array  (15 min)

Build `IntStack`, a stack of ints stored in an array **you allocate yourself**
(no `std::vector`, no `std::stack`). This is what `std::vector` does inside.

## How it starts

The constructor takes **no inputs** (the tests write `IntStack s;`). It always starts
the same way: an array of **2** ints on the heap, and no items in it yet.

```text
data_ ──► [ _ | _ ]      capacity_ = 2   (slots in the array)
                         size_     = 0   (items actually stored)
```

So right after `IntStack s;`, the tests expect `s.capacity() == 2`, `s.size() == 0`
and `s.empty() == true`.

## How it grows

2 is only the **starting** size. The stack never refuses a push. When all the slots are
full and another push comes, it moves to a new array **twice as big**, then stores the
item:

```text
push 1, 2:   data_ ──► [ 1 | 2 ]                  capacity 2, size 2   (full)
push 3:      data_ ──► [ 1 | 2 | 3 | _ ]          capacity 4, size 3   (grew, then stored)
push 4, 5:   data_ ──► [ 1 | 2 | 3 | 4 | 5 | _ | _ | _ ]   capacity 8, size 5
```

Growing is four steps: make a new array of `capacity_ * 2` ints, copy the `size_`
items into it, `delete[]` the old array, point `data_` at the new one and double
`capacity_`. The tests push 1000 items and expect the capacity to reach 1024.

## Members

| Member | Does |
|---|---|
| `IntStack()` | makes the 2-slot array described above |
| `push(v)` | adds `v` on top; when the array is full, allocate one twice as big, copy, `delete[]` the old one |
| `pop()` | removes the top and returns it |
| `top()` | returns the top without removing it |
| `size()`, `empty()`, `capacity()` | what they say |
| `~IntStack()` | frees the array |

You may assume `pop()` and `top()` are never called on an empty stack.
Copying a stack is disabled on purpose (two stacks sharing one array would delete it twice).

Reading (read it, close it, then solve):
- Chapter 6, Classes that own memory: https://learn.andrewcomputing.com/cpp/06-classes-that-own-memory/
- Chapter 7, Stacks and recursion: https://learn.andrewcomputing.com/cpp/07-stack/

Run: `pnpm cpp 02`  (or `makers cpp 02`)
