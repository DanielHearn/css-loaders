import React from 'react';
import Grid from '../grid';
import { render } from '@testing-library/react';

test('Grid content', () => {
  const columns = 1
  const { container } = render(<Grid columns={columns} items={[
    <p key="item_1">Item 1</p>,
    <p key="item_2">Item 2</p>
  ]}/>);
  expect(container.querySelectorAll('p').length).toBe(2);
  expect(container.firstChild).toHaveAttribute('style', expect.stringContaining(`repeat(${columns}, 1fr)`));
});

test('Grid columns', () => {
  const items = [
    <p key="item_1">Item 1</p>,
    <p key="item_2">Item 2</p>
  ];
  const { container, rerender } = render(<Grid columns={1} items={items}/>);
  expect(container.firstChild).toHaveAttribute('style', expect.stringContaining('repeat(1, 1fr)'));
  rerender(<Grid columns={2} items={items}/>);
  expect(container.firstChild).toHaveAttribute('style', expect.stringContaining('repeat(2, 1fr)'));
  rerender(<Grid columns={3} items={items}/>);
  expect(container.firstChild).toHaveAttribute('style', expect.stringContaining('repeat(3, 1fr)'));
});
