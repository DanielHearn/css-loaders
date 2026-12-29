import React from 'react';
import LoaderSelection from '../loaderSelection';
import loaders from './../../loaders';
import { MemoryRouter } from 'react-router-dom';
import { render } from '@testing-library/react';

test('LoaderSelection', () => {
  const sortedLoaders = loaders.slice().sort((a, b) =>
    b.date.localeCompare(a.date) || a.name.localeCompare(b.name)
  )
  const { container } = render(
    <MemoryRouter initialEntries={[ '/' ]}>
      <LoaderSelection/>
    </MemoryRouter>
  );
  expect(container.querySelectorAll('.grid_item').length).toBe(loaders.length)
  container.querySelectorAll('.grid_item .grid_item_title').forEach((node, i) => {
    expect(node.textContent).toContain(sortedLoaders[i].name);
  });
  const banners = container.querySelectorAll('.loader_new_banner');
  expect(banners.length).toBe(3)
  expect(Array.from(banners).map((node) =>
    node.closest('.grid_item')?.querySelector('.grid_item_title')?.textContent
  )).toEqual(sortedLoaders.slice(0, 3).map((loader) => loader.name))
});
