import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ToggleMessage from './ToggleMessage';

test('Starts hidden', () => {
  render(<ToggleMessage message={'Hi there'} />);
  expect(screen.getByRole('button', { name: 'Show' })).toBeInTheDocument();
  expect(screen.queryByText('Hi there')).not.toBeInTheDocument();
});

test('Shows message after click', () => {
  render(<ToggleMessage message={'Hi there'} />);
  fireEvent.click(screen.getByRole('button', { name: 'Show' }));
  expect(screen.getByText('Hi there')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Hide' })).toBeInTheDocument();
});

test('Hides again after second click', () => {
  render(<ToggleMessage message={'Hi there'} />);
  fireEvent.click(screen.getByRole('button'));
  expect(screen.getByText('Hi there')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button'));
  expect(screen.queryByText('Hi there')).not.toBeInTheDocument();
});

test('Calls onToggle with new visibility', () => {
  const onToggle = jest.fn();
  render(<ToggleMessage message={'Hi there'} onToggle={onToggle} />);
  fireEvent.click(screen.getByRole('button'));
  fireEvent.click(screen.getByRole('button'));
  expect(onToggle).toHaveBeenNthCalledWith(1, true);
  expect(onToggle).toHaveBeenNthCalledWith(2, false);
});
