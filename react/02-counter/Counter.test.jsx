import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('Renders initial count', () => {
  render(<Counter initial={5} step={2} />);
  expect(screen.getByText('Count: 5')).toBeInTheDocument();
});

test('Increments and decrements by step', () => {
  render(<Counter initial={5} step={2} />);
  fireEvent.click(screen.getByRole('button', { name: '+' }));
  expect(screen.getByText('Count: 7')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: '-' }));
  fireEvent.click(screen.getByRole('button', { name: '-' }));
  expect(screen.getByText('Count: 3')).toBeInTheDocument();
});

test('Never goes below zero', () => {
  render(<Counter initial={1} step={5} />);
  fireEvent.click(screen.getByRole('button', { name: '-' }));
  expect(screen.getByText('Count: 0')).toBeInTheDocument();
});

test('Reset returns to initial', () => {
  render(<Counter initial={3} step={1} />);
  fireEvent.click(screen.getByRole('button', { name: '+' }));
  fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
  expect(screen.getByText('Count: 3')).toBeInTheDocument();
});

test('Calls onChange with the new value', () => {
  const onChange = jest.fn();
  render(<Counter initial={0} step={10} onChange={onChange} />);
  fireEvent.click(screen.getByRole('button', { name: '+' }));
  expect(onChange).toHaveBeenCalledWith(10);
  expect(onChange).toHaveBeenCalledTimes(1);
});
