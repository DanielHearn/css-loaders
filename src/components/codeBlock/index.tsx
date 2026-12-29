import React, { useEffect, useRef } from 'react';
import Button from './../../components/button'
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { capitaliseAll } from './../../helpers'
import { FaRegClipboard, FaExternalLinkAlt } from "react-icons/fa";
import { toast } from 'react-toastify';
import { Annotation, Extension } from '@codemirror/state';
import { EditorView, lineNumbers } from '@codemirror/view';
import { minimalSetup } from 'codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { sass } from '@codemirror/lang-sass';
import { less } from '@codemirror/lang-less';
import type { CodeLanguage } from './../../hooks'

import './codeBlock.scss';

// Marks edits that come from the component's own props (such as Reset), so they aren't reported back as typing.
const externalChange = Annotation.define<boolean>()

const editorTheme = EditorView.theme({
  '&': { height: '100%', fontSize: '14px', backgroundColor: '#ffffff' },
  '.cm-scroller': { fontFamily: "'Roboto Mono', monospace", lineHeight: '1.5', overflow: 'auto' },
  '.cm-gutters': { backgroundColor: '#f4f6f8', color: '#8a96a3', border: 'none' },
})

function languageExtension(language: CodeLanguage): Extension {
  switch (language) {
    case 'css':
      return css()
    case 'scss':
      return sass()
    case 'sass':
      return sass({ indented: true })
    case 'less':
      return less()
    default:
      return html()
  }
}

type Props = {
  language: CodeLanguage,
  code: string,
  link?: string,
  onChange?: (code: string) => void,
  onReset?: () => void,
  modified?: boolean,
  error?: string,
}

export default function CodeContainer({
  language,
  code,
  link,
  onChange,
  onReset,
  modified = false,
  error,
} : Props) {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const initialCode = useRef(code);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const label = capitaliseAll(language);

  useEffect(() => {
    if (!editorRef.current) return;

    const view = new EditorView({
      parent: editorRef.current,
      doc: initialCode.current,
      extensions: [
        minimalSetup,
        lineNumbers(),
        EditorView.lineWrapping,
        editorTheme,
        languageExtension(language),
        EditorView.contentAttributes.of({ 'aria-label': `${label} code` }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged && !update.transactions.some((tr) => tr.annotation(externalChange))) {
            onChangeRef.current?.(update.state.doc.toString());
          }
        }),
      ],
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [language, label]);

  useEffect(() => {
    const view = viewRef.current;
    if (view && view.state.doc.toString() !== code) {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: code },
        annotations: externalChange.of(true),
      });
    }
  }, [code]);

  return (
  <div className="code_container">
    <div className="code_actions">
      <CopyToClipboard
          text={code}
          onCopy={() => {
            toast.clearWaitingQueue();
            toast(`Copied ${label}`);
          }}>
        <Button type="primary" title={`Copy ${label}`}><FaRegClipboard/></Button>
      </CopyToClipboard>
      {modified && onReset && (
        <Button type="primary" title="Reset to the original code" onClick={onReset}>Reset</Button>
      )}
      {link && <a href={link} target='_blank' rel="noopener noreferrer" className='code_codepen'><Button type="primary" title="Open CodePen Editor">CodePen <FaExternalLinkAlt/></Button></a>}
    </div>
    <div className="code_content">
      <div className="code_block" ref={editorRef}></div>
      {error && <p className="code_error" role="alert">{error}</p>}
    </div>
  </div>
  )
}
