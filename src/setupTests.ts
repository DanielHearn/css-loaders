// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/extend-expect';
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

// jsdom has no layout, but the code editor measures text with these. Empty results are enough for tests.
if (!Range.prototype.getClientRects) {
  Range.prototype.getClientRects = function(): DOMRectList {
    return [] as unknown as DOMRectList;
  };
}
if (!Range.prototype.getBoundingClientRect) {
  Range.prototype.getBoundingClientRect = function(): DOMRect {
    return { x: 0, y: 0, top: 0, left: 0, bottom: 0, right: 0, width: 0, height: 0, toJSON() {} } as DOMRect;
  };
}

window.matchMedia = window.matchMedia || function(): MediaQueryList {
  return {
    matches : false,
    media: '',
    onchange: null,
    addListener : function() {},
    removeListener: function() {},
    addEventListener: function() {},
    removeEventListener: function() {},
    dispatchEvent: function() { return false }
  } as MediaQueryList;
};