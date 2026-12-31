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

test('CodeBlock disables resets when unmodified', () => {
  render(<CodeBlock language={'css'} code={'a{}'} onResetTab={jest.fn()} onResetLoader={jest.fn()}/>);
  expect(screen.getByRole('button', { name: 'Reset tab' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Reset loader' })).toBeDisabled();
});

test('CodeBlock resets the tab and the whole loader separately', () => {
  const onResetTab = jest.fn();
  const onResetLoader = jest.fn();
  render(<CodeBlock language={'scss'} code={'a{}'} onResetTab={onResetTab} tabModified onResetLoader={onResetLoader} modified error={'Undefined variable.'}/>);
  fireEvent.click(screen.getByRole('button', { name: 'Reset tab' }));
  expect(onResetTab).toHaveBeenCalledTimes(1);
  expect(onResetLoader).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Reset loader' }));
  expect(onResetLoader).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('alert')).toHaveTextContent('Undefined variable.');
});
