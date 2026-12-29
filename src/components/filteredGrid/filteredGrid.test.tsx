import React from 'react';
import FilteredGrid from '../filteredGrid';
import { render, screen, fireEvent } from '@testing-library/react';

test('FilteredGrid content', () => {
  const items = [
    {
      id: 1,
      content: 'Text 1'
    },
    {
      id: 2,
      content: 'Text 2'
    }
  ]
  const { container } = render(<FilteredGrid
    items={items}
    searchPlaceholder="Search items"
    noMatchElement={(<p>No matching items</p>)}
    matchFunction={(searchText, item) => {
      return searchText === '' ||
      item.content.toLowerCase().includes(searchText.toLowerCase())
    }}
    renderFunction={(item) => <p key={item.id}>{item.content}</p>}
  />);
  expect(container.querySelectorAll('p').length).toBe(items.length);

  fireEvent.change(screen.getByRole('textbox'), { target: { value: '2' } });

  expect(container.querySelectorAll('p').length).toBe(1);
  expect(container.querySelector('p')).toHaveTextContent(items[1].content);
});
