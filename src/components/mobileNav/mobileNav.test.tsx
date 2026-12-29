import React from 'react';
import MobileNav from '../mobileNav';
import { render, fireEvent } from '@testing-library/react';
import { TiMediaPlay, TiCode, TiThSmall } from "react-icons/ti";

test('FilteredGrid content', () => {

  const tabs = [
    {
      id: 'tab_1',
      name: 'Tab 1',
      icon: <TiMediaPlay/>,
      content: ('Tab 1 Content</p>')
    },
    {
      id: 'tab_2',
      name: 'Tab 2',
      icon: <TiCode/>,
      content: ('Tab 2 Content')
    },
    {
      id: 'tab_3',
      name: 'Tab 3',
      icon: <TiThSmall/>,
      content: ('Tab 3 Content')
    }
  ]
  const { container } = render(<MobileNav tabs={tabs}/>);
  const tabButtons = () => Array.from(container.querySelectorAll('.mobile_nav_tab'));
  const content = () => container.querySelector('.mobile_nav_content')?.textContent;

  expect(tabButtons().length).toBe(tabs.length);
  expect(tabButtons()[0]).toHaveClass('active');
  expect(tabButtons()[1]).not.toHaveClass('active');
  expect(tabButtons()[2]).not.toHaveClass('active');
  expect(content()).toBe(tabs[0].content);

  fireEvent.click(tabButtons()[1]);
  expect(tabButtons().length).toBe(tabs.length);
  expect(tabButtons()[0]).not.toHaveClass('active');
  expect(tabButtons()[1]).toHaveClass('active');
  expect(tabButtons()[2]).not.toHaveClass('active');
  expect(content()).toBe(tabs[1].content);

  fireEvent.click(tabButtons()[2]);
  expect(tabButtons().length).toBe(tabs.length);
  expect(tabButtons()[0]).not.toHaveClass('active');
  expect(tabButtons()[1]).not.toHaveClass('active');
  expect(tabButtons()[2]).toHaveClass('active');
  expect(content()).toBe(tabs[2].content);
});
