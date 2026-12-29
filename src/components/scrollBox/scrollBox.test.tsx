import React from 'react';
import ScrollBox from '../scrollBox';
import { render } from '@testing-library/react';

test('ScrollBox content', () => {
  const { container } = render(
  <ScrollBox x={true} y={true}>
    {Array.apply(null, Array(50)).map((_, i) => <p key={i}>TextcontentTextcontentTextcontentTextcontentTextcontentTextcontentTextcontentTextcontentTextcontentTextcontentTextcontentTextcontent</p>)}
  </ScrollBox>);
  expect(container.querySelectorAll('p').length).toBe(50);
});
