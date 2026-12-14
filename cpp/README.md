# The C++ track: data structures by hand

Each structure is written from scratch, with no STL container doing the work for you.

**Read first:** chapters 1 to 4 of the online book, [*Computing Through 1000 Eyes*](https://learn.andrewcomputing.com),
then the chapters named in each problem's README.

Every problem has a README (the task and a time limit), a starter `.cpp` you fill in, and
`test.cpp`, which you don't touch.

```bash
pnpm new-pass cpp01     # start an attempt at problem 01
pnpm cpp 01             # compile and test your newest attempt at problem 01
```

**Memory errors count as failures.** The tests are compiled with AddressSanitizer: a node
you never `delete`, or memory used after `delete`, makes the run fail even when it prints
"6 passed, 0 failed". The report under it says which line allocated what. If your clang++
has no sanitizer runtime, the runner says so and runs without it; then use
`CXX=g++ pnpm cpp 01`, or install your clang's compiler-rt package (on Ubuntu, for example, `libclang-rt-18-dev`).
On Windows the sanitizers are off.

| # | Problem | New idea |
|---|---|---|
| cpp/01 | Linked list | `new`/`delete`, `Node*&`, reverse in place |
| cpp/02 | Stack on a growing array | `new[]`/`delete[]`, destructor, amortized doubling |
| cpp/03 | Circular queue (ring buffer) | modular indexing, fixed capacity |

More problems are added as the book's chapters are written: binary search, trees, hashing,
heaps and graphs.
