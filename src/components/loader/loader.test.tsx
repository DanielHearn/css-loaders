import React from 'react';
import Loader from '../loader';
import { render } from '@testing-library/react';

test('Loader html and css', () => {
  const html = '<div class="loading_animation">Loading</div>';
  const css = '.loading_animation { background: red; }';
  const { container } = render(<Loader html={html} css={css}/>);
  expect(container.innerHTML).toContain(html);
  expect(container.innerHTML).toContain(css);
});
