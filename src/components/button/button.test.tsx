import React from 'react';
import Button from '../button';
import { render, screen, fireEvent } from '@testing-library/react';

test('Button children', () => {
  const buttonText = 'Button Text';
  render(<Button>{buttonText}</Button>);
  expect(screen.getByRole('button')).toHaveTextContent(buttonText);
});

test('Button click', () => {
  const buttonText = 'Button Text';
  const clickFunction = jest.fn();
  render(<Button onClick={clickFunction}>{buttonText}</Button>);
  expect(clickFunction).toHaveBeenCalledTimes(0);
  fireEvent.click(screen.getByRole('button'));
  expect(clickFunction).toHaveBeenCalledTimes(1);
});

test('Button type', () => {
  const buttonText = 'Button Text';
  const type = 'primary';
  render(<Button type={type}>{buttonText}</Button>);
  expect(screen.getByRole('button')).toHaveClass(type);
});
