
import React, { useState } from 'react';
import {
  useMatch,
  Navigate
} from "react-router-dom";
import { useMedia } from 'react-media'
import { ScreenTypes } from '../../store/actions'

import Preview from './../../components/preview'
import Tabs from './../../components/tabs'
import ScrollBox from './../../components/scrollBox'
import MobileNav from './../../components/mobileNav'
import LoaderSelection from './../../components/loaderSelection'
import CodeBlock from './../../components/codeBlock'
import { slugify, unslugify, capitaliseWords, capitaliseAll } from './../../helpers'
import { useTitle, useLoaderDrafts } from './../../hooks'
import type { CodeLanguage } from './../../hooks'
import loaders, { defaultLoader } from './../../loaders'
import { titleRoot, compactTabsQuery } from './../../constants'
import type { Loader as LoaderType } from './../../loaders'
import './loaders.scss'

import { TiMediaPlay, TiCode, TiThSmall } from "react-icons/ti";

type Props = {
  screen: (typeof ScreenTypes)[keyof typeof ScreenTypes],
  reduceMotion?: boolean,
  onToggleReducedMotion?: (reduceMotion: boolean) => void,
}

type MotionToggleProps = {
  reduceMotion: boolean,
  onChange: (reduceMotion: boolean) => void,
}

function MotionToggle({reduceMotion, onChange}: MotionToggleProps) {
  return (
    <label className="loader_motion_toggle">
      <input
        type="checkbox"
        role="switch"
        checked={reduceMotion}
        onChange={() => onChange(!reduceMotion)}
      />
      <span className="loader_motion_toggle__track" aria-hidden="true" />
      <span>Reduce motion</span>
    </label>
  )
}

export default function Loaders({
  screen = ScreenTypes.LARGE_SCREEN,
  reduceMotion = false,
  onToggleReducedMotion,
} : Props) : React.JSX.Element {
  const loaderMatch = useMatch('/:loaderName');
  let loaderName = defaultLoader.key
  if (loaderMatch) {
    loaderName = loaderMatch.params.loaderName;
  }
  useTitle(`${capitaliseWords(unslugify(loaderName))} - ${titleRoot}`)
  const smallScreen = screen === ScreenTypes.SMALL_SCREEN
  const drafts = useLoaderDrafts()
  const compactTabs = useMedia({ query: compactTabsQuery })
  // Small and narrow screens show one dropdown tab for the stylesheet languages; this remembers its choice.
  const [stylesheet, setStylesheet] = useState<CodeLanguage>('css')

  const storedLoader = loaders.filter((loader: LoaderType) : boolean =>
    loaderName === loader.key
  )[0]

  if (storedLoader) {
    const draft = drafts.getDraft(storedLoader)
    const codeTab = (language: CodeLanguage) => ({
      id: `${slugify(storedLoader.name)}_${language}`,
      name: capitaliseAll(unslugify(language)),
      content: (
        <CodeBlock
          // A separate editor for each loader and language, so undo can't bring in another one's code.
          key={`${storedLoader.key}_${language}`}
          language={language}
          code={draft.code[language]}
          onChange={(code) => drafts.edit(storedLoader, language, code)}
          onResetTab={() => drafts.resetTab(storedLoader, language)}
          tabModified={draft.code[language] !== storedLoader.code[language]}
          onResetLoader={() => drafts.reset(storedLoader)}
          modified={draft.modified}
          error={draft.errors[language]}
        />
      )
    })
    const codeTabs = (Object.keys(storedLoader.code) as CodeLanguage[]).map(codeTab)

    const stylesheets = (['css', 'scss', 'sass', 'less'] as CodeLanguage[])
      .filter((language) => language in storedLoader.code)
    const activeStylesheet = stylesheets.includes(stylesheet) ? stylesheet : stylesheets[0]
    const dropdownTabs = [
      codeTab('html'),
      {
        ...codeTab(activeStylesheet),
        id: `${slugify(storedLoader.name)}_stylesheet`,
        options: stylesheets.map((language) => ({ value: language, label: capitaliseAll(unslugify(language)) })),
        value: activeStylesheet,
        onValueChange: (value: string) => setStylesheet(value as CodeLanguage),
      },
    ]

    if (smallScreen) {
      const mobileNavTabs = [
        {
          id: `${slugify(storedLoader.name)}_animation`,
          name: 'Animation',
          icon: <TiMediaPlay/>,
          content: (
            <div className="row" style={{position: 'relative', height: '100%'}}>
              <h1 className="heading text-center text-white" style={{position: 'absolute', top: '20%', width: '100%'}}>{storedLoader.name}</h1>
              {onToggleReducedMotion && (
                <MotionToggle
                  reduceMotion={reduceMotion}
                  onChange={onToggleReducedMotion}
                />
              )}
              <div style={{display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', background: storedLoader.color}}>
                <Preview html={draft.code.html} css={draft.code.css} reduceMotion={reduceMotion}/>
              </div>
            </div>
          )
        },
        {
          id: `${slugify(storedLoader.name)}_code`,
          name: 'Code',
          icon: <TiCode/>,
          content: (
            <Tabs tabs={dropdownTabs}/>
          )
        },
        {
          id: `${slugify(storedLoader.name)}_library`,
          name: 'Library',
          icon: <TiThSmall/>,
          content: (
            <div className="row" style={{height: '100%'}}>
              <div className="content_container">
                  <ScrollBox y={true}>
                    <div className="content">
                      <div style={{marginBottom: '4em'}}>
                        <LoaderSelection initialActiveLoader={storedLoader.key}/>
                      </div>
                    </div>
                  </ScrollBox>
              </div>
            </div>
          )
        }
      ]

      return (
        <div className="row" style={{height: '90%'}}>
          <MobileNav tabs={mobileNavTabs} defaultTab={smallScreen && !loaderMatch ? mobileNavTabs[2] :null}/>
        </div>
      )
    } else {
      return (
        <div className="row" style={{height: 'calc(100% - 45px)'}}>
          <div className="column" style={{width: '50%', height: '100%'}}>
            <div className="row" style={{position: 'relative', height: '50%'}}>
              <h1 className="heading text-center text-white" style={{position: 'absolute', top: '20%', width: '100%'}}>{storedLoader.name}</h1>
              {onToggleReducedMotion && (
                <MotionToggle
                  reduceMotion={reduceMotion}
                  onChange={onToggleReducedMotion}
                />
              )}
              <div style={{display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', background: storedLoader.color}}>
                <Preview html={draft.code.html} css={draft.code.css} reduceMotion={reduceMotion}/>
              </div>
            </div>
            <div className="row" style={{height: '50%'}}>
              <div className="content_container">
                <div className="content">
                  <LoaderSelection initialActiveLoader={storedLoader.key}/>
                </div>
              </div>
            </div>
          </div>
          <div className="column" style={{width: '50%'}}>
            <Tabs tabs={compactTabs ? dropdownTabs : codeTabs}/>
          </div>
        </div>
      )
    }
  } else {
    return (
      <Navigate to={`/${defaultLoader.key}`}/>
    );
  }
}
