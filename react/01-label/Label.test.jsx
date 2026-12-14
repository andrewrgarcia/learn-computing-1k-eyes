import React from 'react';
import { render, screen } from '@testing-library/react';
import Label from './Label';

test('Has expected label', () => {
  render(<Label value={'Solution'} color={'blue'} />);
  expect(screen.getByText('Solution')).toBeInTheDocument();
});

test('Has expected color', () => {
  const { container } = render(<Label value={'Solution'} color={'blue'} />);
  const firstElement = container.firstChild;
  expect(firstElement).toHaveStyle({ color: 'blue' });
});
