import fs from 'fs';
import path from 'path';
import React from 'react';
import { render } from '@testing-library/react';
import { withRouter } from '../.storybook/withRouter';

// Snapshot every story. Each story is a plain function component, given a router the same way
// Storybook's preview decorator gives one.
function storyFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return storyFiles(fullPath);
    return entry.name.endsWith('.stories.tsx') ? [fullPath] : [];
  });
}

const files = [
  ...storyFiles(path.join(__dirname, 'components')),
  ...storyFiles(path.join(__dirname, 'views')),
].sort();

describe.each(files.map((file) => [path.relative(__dirname, file), file]))('%s', (_name, file) => {
  const { default: meta, ...stories } = require(file);

  Object.entries(stories).forEach(([storyName, Story]) => {
    it(storyName, () => {
      const StoryComponent = Story as React.ComponentType;
      const { container } = render(withRouter(<StoryComponent />, meta?.parameters));
        expect(container).toMatchSnapshot();
      });
    });
});
