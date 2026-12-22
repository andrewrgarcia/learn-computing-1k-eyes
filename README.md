# Exercises for *Computing Through 100 Eyes*

The practice problems from [*Computing Through 100 Eyes*](https://learn.andrewcomputing.com),
a free online book of computer science by Andrew R. Garcia. Each problem is a task, a starter
file you fill in, and tests that tell you when it works. Each problem's README says which
chapters to read first.

There are no solutions here, on purpose. The tests tell you when you are right.

## What you need

- [Node.js](https://nodejs.org) 20 or newer, and pnpm: `npm install -g pnpm`
- For the C++ problems, a C++20 compiler: clang++ or g++. On Linux and macOS the tests run
  with AddressSanitizer, so a memory leak or a use-after-free counts as a failure.
- Optional: [cargo-make](https://github.com/sagiegurari/cargo-make), for the `makers` shortcuts.

## Set up

```bash
git clone https://github.com/andrewrgarcia/learn-computing-1k-eyes.git
cd learn-computing-1k-eyes
pnpm install
```

If you use VS Code, open the folder through `cs-practice.code-workspace`. It turns AI
autocomplete off, so the code you write is your own.

## Doing a problem

1. Start an attempt. This copies the untouched starter into `attempts/`, so the original
   stays clean and you can try the problem again later:

   ```bash
   pnpm new-pass 02        # React problem 02
   pnpm new-pass cpp01     # C++ problem 01
   ```

   An optional last word, `learn`, `pair` or `exam`, only labels the folder: use `exam`
   when you time yourself.

2. Open the file it created and solve the problem there.

3. Run the tests with the command it printed. For example:

   ```bash
   pnpm exec jest --watchAll attempts/02-counter/pass-1_2026-12-14_learn
   pnpm cpp 01             # C++: compiles and tests your newest attempt at problem 01
   ```

## Practicing with an AI assistant

You can also work with an AI coding assistant beside your editor. Open this folder in it:
`AGENTS.md` tells it how to tutor without solving the problem for you. Then talk to it in
plain words, or use the short forms: `learn 02` (or `pair 02`, `exam 02`) to start,
`guide 02` to be walked through a hard problem one small step at a time,
`clue` for the next hint, `check` to run the tests, `done` for a review, and `solution` only
when you want the answer. If an explanation loses you, say so: it will slow down and explain
it another way. It keeps your progress and the next passes due in
`attempts/PROGRESS.md`.

## Problems

| Folder | Problem | In the book |
|---|---|---|
| `react/01-label` | Label | [Exercise 01](https://learn.andrewcomputing.com/react/exercises/01-label/) |
| `react/02-counter` | Counter | [Exercise 02](https://learn.andrewcomputing.com/react/exercises/02-counter/) |
| `react/03-toggle-message` | ToggleMessage | [Exercise 03](https://learn.andrewcomputing.com/react/exercises/03-toggle-message/) |
| `react/04-todo-list` | TodoList | [Exercise 04](https://learn.andrewcomputing.com/react/exercises/04-todo-list/) |
| `react/05-filter-list` | FilterList | [Exercise 05](https://learn.andrewcomputing.com/react/exercises/05-filter-list/) |
| `react/05b-daily-word` | DailyWord | [Exercise 05b](https://learn.andrewcomputing.com/react/exercises/05b-daily-word/) |
| `react/06-user-list` | UserList | [Exercise 06](https://learn.andrewcomputing.com/react/exercises/06-user-list/) |
| `cpp/01-linked-list` | Linked list | [Exercise 01](https://learn.andrewcomputing.com/cpp/exercises/01-linked-list/) |
| `cpp/02-stack` | Stack on a growing array | [Exercise 02](https://learn.andrewcomputing.com/cpp/exercises/02-stack/) |
| `cpp/03-ring-queue` | Queue on a ring buffer | [Exercise 03](https://learn.andrewcomputing.com/cpp/exercises/03-ring-queue/) |

New problems are added as the book grows. The React problems use React 16 with Jest and
React Testing Library, as in CoderPad-style interviews. The C++ track is described in
[cpp/README.md](cpp/README.md).

## About this repository

It is generated from the book's sources, so a pull request can't be merged here directly.
Issues are welcome: a test that is wrong, a README that is unclear, a setup that fails.

## Citing

If you use these exercises, cite the book: see [Cite this book](https://learn.andrewcomputing.com/#cite).
GitHub's "Cite this repository" button, in the sidebar, gives the same citation.

## License

The code (starters, tests, scripts) is under the MIT License; see [LICENSE](LICENSE). The
problem texts (the READMEs) are under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/),
like the book.
