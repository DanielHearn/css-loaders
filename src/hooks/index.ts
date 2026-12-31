import { useState, useEffect, useRef, useCallback } from 'react';
import { compileStyles, StyleLanguage } from './../helpers/compile'
import type { Loader } from './../loaders'

export function useTitle(title: string) {
  useEffect(() => {
    title && (document.title = title);
  });
};

type useContainerDimensionsParams = {
  width: number,
  height: number
}

// Adapted from https://stackoverflow.com/questions/43817118/how-to-get-the-width-of-a-react-element
export const useContainerDimensions = (ref: any) : useContainerDimensionsParams => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const getDimensions = () => ({
      width: ref.current.offsetWidth,
      height: ref.current.offsetHeight
    })

    const handleResize = () => {
      setDimensions(getDimensions())
    }

    if (ref.current) {
      setDimensions(getDimensions())
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [ref] )

  return dimensions;
};

// Returns `value` once it has stopped changing for `delay` milliseconds.
export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay)
    return () => window.clearTimeout(timer)
  }, [value, delay])

  return debounced
}

export type CodeLanguage = 'html' | 'css' | 'scss' | 'sass' | 'less'

export const codeLanguages: CodeLanguage[] = ['html', 'css', 'scss', 'sass', 'less']

const stylesheetLanguages: StyleLanguage[] = ['scss', 'sass', 'less']
const compileDelay = 300

type LoaderDraft = {
  code: Loader['code'],
  errors: Partial<Record<CodeLanguage, string>>,
}

// Holds visitors' edits to each loader's code for the session. The HTML and CSS
// drafts drive the preview. Editing SCSS, Sass or Less recompiles it to CSS after a short
// pause; if it fails, the error is kept and the last working CSS stays in place.
export function useLoaderDrafts() {
  const [drafts, setDrafts] = useState<Record<string, LoaderDraft>>({})
  const timers = useRef<Record<string, number>>({})
  const versions = useRef<Record<string, number>>({})

  useEffect(() => {
    const pending = timers.current
    return () => Object.values(pending).forEach((timer) => window.clearTimeout(timer))
  }, [])

  const getDraft = (loader: Loader) => {
    const draft = drafts[loader.key] || { code: loader.code, errors: {} }
    const modified = codeLanguages.some((language) => draft.code[language] !== loader.code[language])
    return { code: draft.code, errors: draft.errors, modified }
  }

  const edit = useCallback((loader: Loader, language: CodeLanguage, text: string) => {
    const key = loader.key
    const isStylesheet = (stylesheetLanguages as string[]).includes(language)

    if (language === 'css' || isStylesheet) {
      // The latest stylesheet edit wins, so it supersedes any compile still waiting for this loader.
      const version = (versions.current[key] || 0) + 1
      versions.current[key] = version
      window.clearTimeout(timers.current[key])
    }

    if (isStylesheet) {
      const version = versions.current[key]

      timers.current[key] = window.setTimeout(async () => {
        let css: string | undefined
        let error: string | undefined
        try {
          css = await compileStyles(language as StyleLanguage, text)
        } catch (e) {
          error = (e as Error).message
        }
        if (versions.current[key] !== version) return

        setDrafts((prev) => {
          const current = prev[key] || { code: loader.code, errors: {} }
          return {
            ...prev,
            [key]: {
              code: css !== undefined ? { ...current.code, css } : current.code,
              errors: { ...current.errors, [language]: error },
            },
          }
        })
      }, compileDelay)
    }

    setDrafts((prev) => {
      const current = prev[key] || { code: loader.code, errors: {} }
      return { ...prev, [key]: { ...current, code: { ...current.code, [language]: text } } }
    })
  }, [])

  const reset = useCallback((loader: Loader) => {
    const key = loader.key
    versions.current[key] = (versions.current[key] || 0) + 1
    window.clearTimeout(timers.current[key])
    setDrafts((prev) => {
      const next = { ...prev }
      delete next[key]
      return next
    })
  }, [])

  // Restores one language to its original code. A stylesheet's preview is recompiled from it.
  const resetTab = useCallback((loader: Loader, language: CodeLanguage) => {
    setDrafts((prev) => {
      const current = prev[loader.key]
      if (!current) return prev
      return { ...prev, [loader.key]: { ...current, errors: { ...current.errors, [language]: undefined } } }
    })
    edit(loader, language, loader.code[language])
  }, [edit])

  return { getDraft, edit, reset, resetTab }
}
