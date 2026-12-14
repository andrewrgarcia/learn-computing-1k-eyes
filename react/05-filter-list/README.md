# 05 · FilterList  (12 min)

Create a React component named `FilterList`. It takes an `items` prop: an array of
strings.

- Render a text `<input>` with `placeholder="Search"`. It starts empty.
- Render a `<ul>` with one `<li>` per item that **contains** the search text,
  ignoring upper/lower case. With an empty search, every item shows.
- Keep the items in their original order.
- If no item matches, render `<p>No results</p>` instead of the list items.

`<FilterList items={['Apple', 'Banana', 'Cherry']} />` after typing `an` renders:

```html
<div>
  <input placeholder="Search" value="an" />
  <ul>
    <li>Banana</li>
  </ul>
</div>
```

New this time: the list is **derived** from the props and the search text. You don't
need a second piece of state for the filtered list; compute it during render.

Reading (read it, close it, then solve):
- Part 2, Chapter 2, State: https://learn.andrewcomputing.com/react/02-state/
- Part 2, Chapter 3, Events and inputs: https://learn.andrewcomputing.com/react/03-events-and-inputs/
- Part 2, Chapter 4, Conditionals and lists: https://learn.andrewcomputing.com/react/04-conditionals-and-lists/

Run: `makers test 05`
