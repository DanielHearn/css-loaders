import React from 'react';
import Nav from '../nav';
import { MemoryRouter } from 'react-router-dom';
import { render } from '@testing-library/react';

test('Nav cotent', () => {
  const { container } = render(<MemoryRouter><Nav/></MemoryRouter>);
  expect(container).toHaveTextContent('CSS Loaders')
});
