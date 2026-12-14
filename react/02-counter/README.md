# 02 · Counter  (12 min)

Create a React component named `Counter`. It takes an `initial` number and a `step`
number as props, and an optional `onChange` callback.

It must render:
- a `<span>` showing the text `Count: N`, where N is the current value
- a button labeled `+` that adds `step` to the count
- a button labeled `-` that subtracts `step` from the count
- a button labeled `Reset` that sets the count back to `initial`

Every time the count changes, call `onChange` with the new value, if `onChange` was
provided. The count must never go below 0: if a `-` click would make it negative, set
it to 0.

For example, `<Counter initial={5} step={2} />` should first render as:

```html
<div>
  <span>Count: 5</span>
  <button>+</button>
  <button>-</button>
  <button>Reset</button>
</div>
```

Reading (read it, close it, then solve):
- Part 2, Chapter 2, State: https://learn.andrewcomputing.com/react/02-state/
- Part 2, Chapter 3, Events and inputs: https://learn.andrewcomputing.com/react/03-events-and-inputs/
- Part 2, Chapter 5, Callback props: https://learn.andrewcomputing.com/react/05-callback-props/

Run: `makers test 02`
