import React from 'react';
import LoaderSelection from '../loaderSelection';
import loaders from './../../loaders';
import { MemoryRouter } from 'react-router';
import { mount } from 'enzyme';

const resizeWindow = (x, y) => {
  window.innerWidth = x;
  window.innerHeight = y;
  window.dispatchEvent(new Event('resize'));
}

test('LoaderSelection', () => {
  const sortedLoaders = loaders.slice().sort((a, b) =>
    b.date.localeCompare(a.date) || a.name.localeCompare(b.name)
  )
  const loaderSelection = mount(
    <MemoryRouter initialEntries={[ '/' ]}>
      <LoaderSelection/>
    </MemoryRouter>
  );
  expect(loaderSelection.find('.grid_item').length).toBe(loaders.length)
  loaderSelection.find('.grid_item .grid_item_title').forEach((node, i) => {
    expect(node.text()).toContain(sortedLoaders[i].name);
  });
  expect(loaderSelection.find('.loader_new_banner').length).toBe(3)
  expect(loaderSelection.find('.loader_new_banner').map((node) =>
    node.closest('.grid_item').find('.grid_item_title').text()
  )).toEqual(sortedLoaders.slice(0, 3).map((loader) => loader.name))
});