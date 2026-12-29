// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import fs from 'fs';
import path from 'path';
import { TextDecoder, TextEncoder } from 'util';

// react-router 7 needs these, and the jsdom in Jest 27 doesn't provide them.
Object.assign(globalThis, { TextEncoder, TextDecoder });

// The Sass compiler is loaded from public/sass with fetch. Tests have no server, so serve those files from disk.
window.fetch = (async (input: RequestInfo | URL) => {
  const { pathname } = new URL(String(input), 'http://localhost');
  const file = path.join(process.cwd(), 'public', pathname);
  if (!fs.existsSync(file)) return { ok: false, status: 404 } as Response;
  const body = fs.readFileSync(file, 'utf8');
  return { ok: true, status: 200, text: async () => body } as Response;
}) as typeof fetch;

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