import React from 'react';
import CodeBlock from '../codeBlock';
import squareLoader from './../../loaders/individual/square'
import { mount } from 'enzyme';
import { EditorView } from '@codemirror/view';

export default {
  title: 'CodeBlock',
  component: CodeBlock,
};

function editorView(wrapper: any): EditorView {
  return EditorView.findFromDOM(wrapper.getDOMNode().querySelector('.cm-editor')) as EditorView;
}

test('CodeBlock content', () => {
  const codeBlock = mount(<CodeBlock language={'scss'} code={squareLoader.code['scss']}/>);
  const firstLine = squareLoader.code['scss'].split('\n')[0];
  expect(codeBlock.find('.code_content .code_block').text()).toContain(firstLine);
});

test('CodeBlock reports typing', () => {
  const onChange = jest.fn();
  const codeBlock = mount(<CodeBlock language={'css'} code={'a{}'} onChange={onChange}/>);
  editorView(codeBlock).dispatch({ changes: { from: 0, insert: 'b' } });
  expect(onChange).toHaveBeenLastCalledWith('ba{}');
});

test('CodeBlock shows new code without reporting it as typing', () => {
  const onChange = jest.fn();
  const codeBlock = mount(<CodeBlock language={'css'} code={'a{}'} onChange={onChange}/>);
  codeBlock.setProps({ code: 'p{}' });
  expect(editorView(codeBlock).state.doc.toString()).toBe('p{}');
  expect(onChange).not.toHaveBeenCalled();
});

test('CodeBlock reset and error', () => {
  const onReset = jest.fn();
  const unmodified = mount(<CodeBlock language={'css'} code={'a{}'} onReset={onReset}/>);
  expect(unmodified.find('button[title="Reset to the original code"]').length).toBe(0);

  const modified = mount(<CodeBlock language={'scss'} code={'a{}'} onReset={onReset} modified error={'Undefined variable.'}/>);
  modified.find('button[title="Reset to the original code"]').simulate('click');
  expect(onReset).toHaveBeenCalledTimes(1);
  expect(modified.find('.code_error').text()).toBe('Undefined variable.');
});
