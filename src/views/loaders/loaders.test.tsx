import React from 'react';
import { mount } from 'enzyme';
import { act } from 'react-dom/test-utils';
import { MemoryRouter } from 'react-router-dom';
import { EditorView } from '@codemirror/view';
import { undo } from '@codemirror/commands';
import Loaders from './index';
import { ScreenTypes } from '../../store/actions';

// The first stylesheet compile loads the Sass compiler, so these tests poll rather than wait a fixed time.
async function waitUntil(wrapper: any, check: () => boolean, timeout = 15000) {
  const start = Date.now();
  while (!check()) {
    if (Date.now() - start > timeout) {
      throw new Error('Timed out waiting for the preview to update');
    }
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
    wrapper.update();
  }
}

function editorFor(wrapper: any): EditorView {
  return EditorView.findFromDOM(wrapper.getDOMNode().querySelector('.cm-editor')) as EditorView;
}

function previewDocument(wrapper: any): string {
  wrapper.update();
  return wrapper.find('iframe').prop('srcDoc') as string;
}

function typeInto(wrapper: any, text: string) {
  const view = editorFor(wrapper);
  act(() => {
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } });
  });
}

function openTab(wrapper: any, name: string) {
  act(() => {
    wrapper.find('button.tab').filterWhere((tab: any) => tab.text() === name).simulate('click');
  });
}

function mountLoaderPage() {
  return mount(
    <MemoryRouter initialEntries={['/square']}>
      <Loaders screen={ScreenTypes.LARGE_SCREEN} />
    </MemoryRouter>
  );
}

test('editing SCSS updates the preview, and a syntax error keeps the last working CSS', async () => {
  const wrapper = mountLoaderPage();
  openTab(wrapper, 'SCSS');

  typeInto(wrapper, '.squareLoader { max-width: 99px; }');
  await waitUntil(wrapper, () => previewDocument(wrapper).includes('max-width: 99px'));

  typeInto(wrapper, '.squareLoader { max-width: ');
  await waitUntil(wrapper, () => wrapper.find('.code_error').length > 0);
  expect(previewDocument(wrapper)).toContain('max-width: 99px');
}, 30000);

test('Reset restores the original code and clears the preview changes', async () => {
  const wrapper = mountLoaderPage();
  openTab(wrapper, 'HTML');

  typeInto(wrapper, '<div class="squareLoader">Changed</div>');
  await waitUntil(wrapper, () => previewDocument(wrapper).includes('Changed'));

  act(() => {
    wrapper.find('button[title="Reset to the original code"]').simulate('click');
  });
  await waitUntil(wrapper, () => !previewDocument(wrapper).includes('Changed'));
}, 30000);

test('the code editor stays up to date on small screens', () => {
  const wrapper = mount(
    <MemoryRouter initialEntries={['/square']}>
      <Loaders screen={ScreenTypes.SMALL_SCREEN} />
    </MemoryRouter>
  );
  act(() => {
    wrapper.find('button.mobile_nav_tab').filterWhere((tab: any) => tab.text() === 'Code').simulate('click');
  });
  wrapper.update();

  typeInto(wrapper, 'Changed');
  wrapper.update();
  expect(wrapper.find('button[title="Reset to the original code"]').length).toBe(1);

  act(() => {
    wrapper.find('select').simulate('mousedown');
  });
  wrapper.update();
  expect(wrapper.find('select').prop('value')).toBe('css');
  expect(editorFor(wrapper).state.doc.toString()).toContain('.squareLoader');
  openTab(wrapper, 'HTML');
  wrapper.update();
  expect(editorFor(wrapper).state.doc.toString()).toBe('Changed');

  act(() => {
    wrapper.find('select').simulate('change', { target: { value: 'less' } });
  });
  wrapper.update();
  expect(wrapper.find('select').prop('value')).toBe('less');
  expect(editorFor(wrapper).state.doc.toString()).toContain('@squareSize');
});

test('undo after switching tab does not bring in another language', () => {
  const wrapper = mountLoaderPage();
  openTab(wrapper, 'CSS');
  wrapper.update();
  const css = editorFor(wrapper).state.doc.toString();

  act(() => {
    undo(editorFor(wrapper));
  });

  expect(editorFor(wrapper).state.doc.toString()).toBe(css);
});

test('narrow desktop screens show the stylesheet dropdown', () => {
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = (query: string) => ({ ...originalMatchMedia(query), media: query, matches: true });
  try {
    const wrapper = mountLoaderPage();
    wrapper.update();
    expect(wrapper.find('select option').length).toBe(4);
    expect(wrapper.find('button.tab').length).toBe(1);
  } finally {
    window.matchMedia = originalMatchMedia;
  }
});
