import React from 'react';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { EditorView } from '@codemirror/view';
import { undo } from '@codemirror/commands';
import Loaders from './index';
import { ScreenTypes } from '../../store/actions';

// The first stylesheet compile loads the Sass compiler, so these tests wait for the preview rather than a fixed time.
const previewTimeout = { timeout: 15000 };

function editorFor(container: HTMLElement): EditorView {
  return EditorView.findFromDOM(container.querySelector('.cm-editor') as HTMLElement) as EditorView;
}

function previewDocument(container: HTMLElement): string {
  return container.querySelector('iframe')?.getAttribute('srcdoc') ?? '';
}

function typeInto(container: HTMLElement, text: string) {
  const view = editorFor(container);
  act(() => {
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } });
  });
}

function tabButton(name: string, selector = 'button.tab'): HTMLElement {
  const tab = Array.from(document.querySelectorAll<HTMLElement>(selector))
    .find((element) => element.textContent === name);
  if (!tab) throw new Error(`No tab named ${name}`);
  return tab;
}

function openTab(name: string) {
  act(() => {
    fireEvent.click(tabButton(name));
  });
}

function renderLoaderPage(screen_ = ScreenTypes.LARGE_SCREEN) {
  return render(
    <MemoryRouter initialEntries={['/square']}>
      <Loaders screen={screen_} />
    </MemoryRouter>
  );
}

test('editing SCSS updates the preview, and a syntax error keeps the last working CSS', async () => {
  const { container } = renderLoaderPage();
  openTab('SCSS');

  typeInto(container, '.squareLoader { max-width: 99px; }');
  await waitFor(() => expect(previewDocument(container)).toContain('max-width: 99px'), previewTimeout);

  typeInto(container, '.squareLoader { max-width: ');
  await waitFor(() => expect(container.querySelector('.code_error')).not.toBeNull(), previewTimeout);
  expect(previewDocument(container)).toContain('max-width: 99px');
}, 30000);

test('Reset restores the original code and clears the preview changes', async () => {
  const { container } = renderLoaderPage();
  openTab('HTML');

  typeInto(container, '<div class="squareLoader">Changed</div>');
  await waitFor(() => expect(previewDocument(container)).toContain('Changed'), previewTimeout);

  act(() => {
    fireEvent.click(screen.getByTitle('Reset to the original code'));
  });
  await waitFor(() => expect(previewDocument(container)).not.toContain('Changed'), previewTimeout);
}, 30000);

test('the code editor stays up to date on small screens', () => {
  const { container } = renderLoaderPage(ScreenTypes.SMALL_SCREEN);
  act(() => {
    fireEvent.click(tabButton('Code', 'button.mobile_nav_tab'));
  });

  typeInto(container, 'Changed');
  expect(screen.getByTitle('Reset to the original code')).toBeInTheDocument();

  const select = screen.getByRole('combobox') as HTMLSelectElement;
  act(() => {
    fireEvent.mouseDown(select);
  });
  expect(select.value).toBe('css');
  expect(editorFor(container).state.doc.toString()).toContain('.squareLoader');
  openTab('HTML');
  expect(editorFor(container).state.doc.toString()).toBe('Changed');

  act(() => {
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'less' } });
  });
  expect((screen.getByRole('combobox') as HTMLSelectElement).value).toBe('less');
  expect(editorFor(container).state.doc.toString()).toContain('@squareSize');
});

test('undo after switching tab does not bring in another language', () => {
  const { container } = renderLoaderPage();
  openTab('CSS');
  const css = editorFor(container).state.doc.toString();

  act(() => {
    undo(editorFor(container));
  });

  expect(editorFor(container).state.doc.toString()).toBe(css);
});

test('narrow desktop screens show the stylesheet dropdown', () => {
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = (query: string) => ({ ...originalMatchMedia(query), media: query, matches: true });
  try {
    const { container } = renderLoaderPage();
    expect(container.querySelectorAll('select option').length).toBe(4);
    expect(container.querySelectorAll('button.tab').length).toBe(1);
  } finally {
    window.matchMedia = originalMatchMedia;
  }
});
