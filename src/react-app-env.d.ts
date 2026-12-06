/// <reference types="react-scripts" />

declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION__?: () => unknown
  }
}

declare module 'enzyme'
declare module 'enzyme-adapter-react-16'

export {}
