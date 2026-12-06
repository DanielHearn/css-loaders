
import React from 'react';
import {
  useRouteMatch,
  Redirect 
} from "react-router-dom";
import { ScreenTypes } from '../../store/actions'

import Loader from './../../components/loader'
import Tabs from './../../components/tabs'
import ScrollBox from './../../components/scrollBox'
import MobileNav from './../../components/mobileNav'
import LoaderSelection from './../../components/loaderSelection'
import CodeBlock from './../../components/codeBlock'
import { slugify, unslugify, capitaliseWords, capitaliseAll } from './../../helpers'
import { useTitle } from './../../hooks'
import loaders from './../../loaders'
import { titleRoot } from './../../constants'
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
} : Props) : JSX.Element {
  const loaderMatch = useRouteMatch<{ loaderName: string }>('/:loaderName');
  let loaderName = 'square'
  if (loaderMatch) {
    loaderName = loaderMatch.params.loaderName;
  }
  useTitle(`${capitaliseWords(unslugify(loaderName))} - ${titleRoot}`)
  const smallScreen = screen === ScreenTypes.SMALL_SCREEN

  const storedLoader = loaders.filter((loader: LoaderType) : boolean => 
    loaderName === loader.key
  )[0]

  if (storedLoader) {
    let codeTabs = [];
    const languages = Object.keys(storedLoader.code)
    for (const language of languages) {
      codeTabs.push(
        {
          id: `${slugify(storedLoader.name)}_${language}`,
          name: capitaliseAll(unslugify(language)),
          content: <CodeBlock language={language} code={storedLoader.code[language]} link={storedLoader.link}/>
        }
      )
    }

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
                <Loader html={storedLoader.code.html} css={storedLoader.code.css}/>
              </div>
            </div>
          )
        },
        {
          id: `${slugify(storedLoader.name)}_code`,
          name: 'Code',
          icon: <TiCode/>,
          content: (
            <Tabs tabs={codeTabs}/>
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
                <Loader html={storedLoader.code.html} css={storedLoader.code.css}/>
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
            <Tabs tabs={codeTabs}/>
          </div>
        </div>
      )
    }
  } else {
    return (
      <Redirect to="/square"/>
    );
  }
}