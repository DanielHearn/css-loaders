import React from 'react';
import InputBox from '../inputBox';
import { render, screen, fireEvent } from '@testing-library/react';
import { TiUser } from "react-icons/ti";

test('InputBox AllProps', () => {
  const onChange = jest.fn()
  const clearCallback = jest.fn()
  const props = { inputPlaceholder: 'Placeholder text', icon: <TiUser />, clearButton: true, onChange, clearCallback };
  const { container, rerender } = render(<InputBox {...props} value=""/>);
  expect(container.querySelector('.input_icon')).not.toBeNull()

  fireEvent.change(screen.getByPlaceholderText('Placeholder text'), { target: { value: 'test' } })
  expect(onChange).toHaveBeenCalledTimes(1)
  rerender(<InputBox {...props} value="test"/>);
  expect(container.querySelector('.clear_button')).not.toBeNull()

  fireEvent.click(container.querySelector('.clear_button') as HTMLElement)
  expect(clearCallback).toHaveBeenCalledTimes(1)
});
