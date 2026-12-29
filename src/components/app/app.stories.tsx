import React from 'react';
import App from '../app';

export default {
  title: 'App',
  component: App,
  // App sets up its own router, so Storybook shouldn't add one.
  parameters: { router: false },
};

export const WithContent = () => <App/>;
