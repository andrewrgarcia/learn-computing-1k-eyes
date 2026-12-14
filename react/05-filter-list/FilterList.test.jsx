import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterList from './FilterList';

const fruits = ['Apple', 'Banana', 'Cherry', 'Mango'];

test('Shows every item when search is empty', () => {
  render(<FilterList items={fruits} />);
  expect(screen.getByPlaceholderText('Search')).toHaveValue('');
  expect(screen.getAllByRole('listitem')).toHaveLength(4);
});

test('Filters by substring, ignoring case', () => {
  render(<FilterList items={fruits} />);
  fireEvent.change(screen.getByPlaceholderText('Search'), { target: { value: 'AN' } });
  const items = screen.getAllByRole('listitem');
  expect(items).toHaveLength(2);
  expect(items[0]).toHaveTextContent('Banana');
  expect(items[1]).toHaveTextContent('Mango');
});

test('Shows No results when nothing matches', () => {
  render(<FilterList items={fruits} />);
  fireEvent.change(screen.getByPlaceholderText('Search'), { target: { value: 'kiwi' } });
  expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  expect(screen.getByText('No results')).toBeInTheDocument();
});

test('Clearing the search shows everything again', () => {
  render(<FilterList items={fruits} />);
  const input = screen.getByPlaceholderText('Search');
  fireEvent.change(input, { target: { value: 'kiwi' } });
  fireEvent.change(input, { target: { value: '' } });
  expect(screen.getAllByRole('listitem')).toHaveLength(4);
  expect(screen.queryByText('No results')).not.toBeInTheDocument();
});
