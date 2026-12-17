'use client'

import { Globe, X } from 'lucide-react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { Button } from '@/components/ui/button'
import {
  DEFAULT_LANG,
  isLang,
  LANG_STORAGE_KEY,
  translate,
  type DictKey,
  type Lang,
} from '@/lib/i18n-dict'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: DictKey, vars?: Record<string, string | number>) => string
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (key, vars) => translate(DEFAULT_LANG, key, vars),
})

export function useLanguage() {
  return useContext(LanguageContext)
}

/**
 * English original/default. First open without a saved choice shows a
 * short language menu (English pre-selected, closing keeps English);
 * the choice persists in localStorage and can be changed in the header.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG)
  const [showPicker, setShowPicker] = useState(false)

  // Sync with localStorage after mount (avoids SSR mismatch), like the
  // timer hook does for settings.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(LANG_STORAGE_KEY)
    } catch {
      /* private mode etc. — fall back to English + picker */
    }
    if (isLang(stored)) {
      setLangState(stored)
    } else {
      setShowPicker(true)
    }
  }, [])
  /* eslint-enable react-hooks/set-state-in-effect */

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    setShowPicker(false)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      /* ignore storage failure */
    }
  }, [])

  useEffect(() => {
    const apply = () => {
      document.documentElement.lang = lang
      document.title = translate(lang, 'metaTitle')
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', translate(lang, 'metaDescription'))
    }
    apply()
    // Next re-syncs <head> once after hydration; re-apply so a saved
    // pt-BR choice also wins the tab title on first load.
    const id = window.setTimeout(apply, 400)
    return () => window.clearTimeout(id)
  }, [lang])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: (key, vars) => translate(lang, key, vars),
    }),
    [lang, setLang]
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
      {showPicker && <LanguagePicker onChoose={setLang} />}
    </LanguageContext.Provider>
  )
}

function LanguagePicker({ onChoose }: { onChoose: (lang: Lang) => void }) {
  const t = (key: DictKey) => translate(DEFAULT_LANG, key)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChoose(DEFAULT_LANG)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onChoose])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-background/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause20-lang-title"
    >
      <div className="relative w-full max-w-sm rounded-2xl border bg-card p-6 shadow-2xl">
        <button
          type="button"
          aria-label={t('closePicker')}
          onClick={() => onChoose(DEFAULT_LANG)}
          className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 id="pause20-lang-title" className="text-lg font-bold">
            {t('chooseLanguage')}
          </h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {t('chooseLanguageHelp')}
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Button
            size="lg"
            autoFocus
            aria-pressed="true"
            onClick={() => onChoose('en')}
            className="justify-start"
          >
            {t('languageNameEn')}
            <span className="ml-auto text-xs opacity-80">original</span>
          </Button>
          <Button
            size="lg"
            variant="outline"
            aria-pressed="false"
            onClick={() => onChoose('pt-BR')}
            className="justify-start"
          >
            {t('languageNamePt')}
          </Button>
        </div>
      </div>
    </div>
  )
}

/** Header language button — normal flow, never floating over the logo. */
export function LanguageButton() {
  const { lang, setLang, t } = useLanguage()
  const next: Lang = lang === 'en' ? 'pt-BR' : 'en'
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={t('switchLanguageAria')}
      title={t('language')}
      onClick={() => setLang(next)}
      className="gap-1.5 px-2"
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      <span className="text-xs font-semibold">
        {lang === 'en' ? 'EN' : 'PT'}
      </span>
    </Button>
  )
}
