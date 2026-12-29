import React from 'react';
import SearchForm from '../searchForm';
import { render, screen, fireEvent } from '@testing-library/react';

test('SearchForm', () => {
  const onSubmit = jest.fn()
  render(<SearchForm onSubmit={onSubmit}/>);
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } })
  expect(onSubmit).toHaveBeenCalledTimes(1)
});
