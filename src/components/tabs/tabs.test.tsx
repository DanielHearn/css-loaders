import React from 'react';
import Tabs from '../tabs';
import { render, fireEvent } from '@testing-library/react';

test('FilteredGrid content', () => {
  const tabItems = [
    {
      id: '1',
      name: 'Tab 1',
      content: 'Text 1'
    },
    {
      id: '2',
      name: 'Tab 2',
      content: 'Text 2'
    }
  ]
  const { container } = render(<Tabs tabs={tabItems}/>);
  const tabs = () => container.querySelector('.tabs') as HTMLElement;
  const content = () => container.querySelector('.tabs_content')?.textContent;

  expect(container.querySelectorAll('.tab').length).toBe(tabItems.length);
  expect(tabs().children[0]).toHaveClass('active');
  expect(tabs().children[1]).not.toHaveClass('active');
  expect(content()).toBe(tabItems[0].content);

  fireEvent.click(tabs().children[1]);
  expect(container.querySelectorAll('.tab').length).toBe(tabItems.length);
  expect(tabs().children[0]).not.toHaveClass('active');
  expect(tabs().children[1]).toHaveClass('active');
  expect(content()).toBe(tabItems[1].content);
});
