import React from 'react';
import GridItem, { GridItemTitle } from '../gridItem';
import { render, screen, fireEvent } from '@testing-library/react';

test('GridItem content', () => {
  const content = <p>Content</p>
  render(<GridItem>{content}</GridItem>);
  expect(screen.getByText('Content')).toBeInTheDocument();
});

test('GridItem content with Title', () => {
  const content = <p>Content</p>
  render(<GridItem>{content}</GridItem>);
  expect(screen.getByText('Content')).toBeInTheDocument();
});

test('GridItemTitle content', () => {
  const content = <p>Title content</p>
  render(<GridItemTitle>{content}</GridItemTitle>);
  expect(screen.getByText('Title content')).toBeInTheDocument();
});

test('GridItemTitle mouseEnter', () => {
  const content = <p>Content</p>
  const enterFunction = jest.fn()
  const { container } = render(<GridItem onMouseEnter={enterFunction}>{content}</GridItem>);
  fireEvent.mouseEnter(container.firstChild as HTMLElement);
  expect(enterFunction).toHaveBeenCalledTimes(1)
});

test('GridItemTitle mouseLeave', () => {
  const content = <p>Content</p>
  const leaveFunction = jest.fn()
  const { container } = render(<GridItem onMouseLeave={leaveFunction}>{content}</GridItem>);
  fireEvent.mouseLeave(container.firstChild as HTMLElement);
  expect(leaveFunction).toHaveBeenCalledTimes(1)
});

test('GridItemTitle mouseEnter and mouseLeave', () => {
  const content = <p>Content</p>
  const enterFunction = jest.fn()
  const leaveFunction = jest.fn()
  const { container } = render(<GridItem onMouseEnter={enterFunction} onMouseLeave={leaveFunction}>{content}</GridItem>);
  const item = container.firstChild as HTMLElement;
  fireEvent.mouseEnter(item);
  expect(enterFunction).toHaveBeenCalledTimes(1)
  expect(leaveFunction).toHaveBeenCalledTimes(0)
  fireEvent.mouseLeave(item);
  expect(enterFunction).toHaveBeenCalledTimes(1)
  expect(leaveFunction).toHaveBeenCalledTimes(1)
});
