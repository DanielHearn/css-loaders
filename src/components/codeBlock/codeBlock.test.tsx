import React from 'react';
import CodeBlock from '../codeBlock';
import squareLoader from './../../loaders/individual/square'
import { render, screen, fireEvent, act } from '@testing-library/react';
import { EditorView } from '@codemirror/view';

export default {
  title: 'CodeBlock',
  component: CodeBlock,
};

function editorView(container: HTMLElement): EditorView {
  return EditorView.findFromDOM(container.querySelector('.cm-editor') as HTMLElement) as EditorView;
}

test('CodeBlock content', () => {
  const { container } = render(<CodeBlock language={'scss'} code={squareLoader.code['scss']}/>);
  const firstLine = squareLoader.code['scss'].split('\n')[0];
  expect(container.querySelector('.code_content .code_block')).toHaveTextContent(firstLine);
});

test('CodeBlock reports typing', () => {
  const onChange = jest.fn();
  const { container } = render(<CodeBlock language={'css'} code={'a{}'} onChange={onChange}/>);
  act(() => {
    editorView(container).dispatch({ changes: { from: 0, insert: 'b' } });
  });
  expect(onChange).toHaveBeenLastCalledWith('ba{}');
});

test('CodeBlock shows new code without reporting it as typing', () => {
  const onChange = jest.fn();
  const { container, rerender } = render(<CodeBlock language={'css'} code={'a{}'} onChange={onChange}/>);
  rerender(<CodeBlock language={'css'} code={'p{}'} onChange={onChange}/>);
  expect(editorView(container).state.doc.toString()).toBe('p{}');
  expect(onChange).not.toHaveBeenCalled();
});

test('CodeBlock hides reset when unmodified', () => {
  const onReset = jest.fn();
  render(<CodeBlock language={'css'} code={'a{}'} onReset={onReset}/>);
  expect(screen.queryByTitle('Reset to the original code')).toBeNull();
});

test('CodeBlock reset and error', () => {
  const onReset = jest.fn();
  render(<CodeBlock language={'scss'} code={'a{}'} onReset={onReset} modified error={'Undefined variable.'}/>);
  fireEvent.click(screen.getByTitle('Reset to the original code'));
  expect(onReset).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('alert')).toHaveTextContent('Undefined variable.');
});
