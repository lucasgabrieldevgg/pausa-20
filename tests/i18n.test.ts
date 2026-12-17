import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { CHALLENGES, challengeText } from '../src/lib/challenges'
import {
  ALARM_NAME,
  CHALLENGE_PT,
  DEFAULT_LANG,
  DICTS,
  isLang,
  LANG_STORAGE_KEY,
  translate,
} from '../src/lib/i18n-dict'

describe('pause-20 i18n', () => {
  test('English is the original/default and storage key is pause-20-lang', () => {
    expect(DEFAULT_LANG).toBe('en')
    expect(LANG_STORAGE_KEY).toBe('pause-20-lang')
    expect(isLang('en')).toBe(true)
    expect(isLang('pt-BR')).toBe(true)
    expect(isLang('es')).toBe(false)
    expect(isLang(null)).toBe(false)
  })

  test('dictionaries have identical keys and no empty values', () => {
    const enKeys = Object.keys(DICTS.en).sort()
    const ptKeys = Object.keys(DICTS['pt-BR']).sort()
    expect(ptKeys).toEqual(enKeys)
    for (const lang of ['en', 'pt-BR'] as const) {
      for (const value of Object.values(DICTS[lang])) {
        expect(value.trim().length).toBeGreaterThan(0)
      }
    }
  })

  test('zero Portuguese visible in English dictionary', () => {
    const ptMarkers =
      /\b(pausa|pausas|olhos|descansar|configurações|desafio|desafios|aviso|avisos|idioma|escolha|segundos|minutos|notificações|alarme|som|hora|você|para|com|sem|não|está|quer|foco|janela|água|pescoço)\b/i
    for (const [key, value] of Object.entries(DICTS.en)) {
      // language names are shown in their own language on purpose
      if (key === 'languageNamePt') continue
      expect(value, key).not.toMatch(ptMarkers)
      expect(value, key).not.toMatch(/[ãõçáéíóúâêôà]/i)
    }
  })

  test('translate interpolates and falls back to English keys', () => {
    expect(translate('en', 'activeOf', { active: 3, total: 12 })).toBe(
      '3 of 12 active'
    )
    expect(translate('pt-BR', 'activeOf', { active: 3, total: 12 })).toBe(
      '3 de 12 ativos'
    )
    expect(translate('en', 'appName')).toBe('Pause 20')
    expect(translate('pt-BR', 'appName')).toBe('Pausa 20')
  })

  test('every challenge has EN source and pt-BR text', () => {
    expect(CHALLENGES.length).toBe(12)
    for (const c of CHALLENGES) {
      expect(challengeText(c, 'en').title).toBe(c.title)
      expect(CHALLENGE_PT[c.id]).toBeDefined()
      expect(challengeText(c, 'pt-BR').title).toBe(CHALLENGE_PT[c.id].title)
      expect(challengeText(c, 'pt-BR').tip.length).toBeGreaterThan(10)
    }
  })

  test('alarm names exist in both languages for every sound id', () => {
    const ids = ['classico', 'suave', 'sino', 'melodia']
    for (const id of ids) {
      expect(ALARM_NAME.en[id]).toBeDefined()
      expect(ALARM_NAME['pt-BR'][id]).toBeDefined()
    }
  })

  test('saved-data keys are never renamed', () => {
    const hook = readFileSync(
      new URL('../src/hooks/use-eye-break.ts', import.meta.url),
      'utf8'
    )
    expect(hook).toContain("'pausa20:settings:v1'")
    expect(hook).toContain("'pausa20:stats:v1'")
  })

  test('layout defaults to English html lang and pause-20 domain', () => {
    const layout = readFileSync(
      new URL('../src/app/layout.tsx', import.meta.url),
      'utf8'
    )
    expect(layout).toContain('lang="en"')
    expect(layout).toContain('https://pause-20.vercel.app')
    expect(layout).not.toContain('lucasgabrieldevgg')
  })
})
