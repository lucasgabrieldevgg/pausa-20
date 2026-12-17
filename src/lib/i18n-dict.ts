/**
 * Pause 20 i18n — English is the original/default language.
 * pt-BR is a full dictionary option. Choice persists in localStorage
 * under `pause-20-lang`. Timer/settings/stats keys are never renamed.
 */

export type Lang = 'en' | 'pt-BR'

export const LANG_STORAGE_KEY = 'pause-20-lang'
export const DEFAULT_LANG: Lang = 'en'
export const LANGS: readonly Lang[] = ['en', 'pt-BR']

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'pt-BR'
}

const en = {
  appName: 'Pause 20',
  tagline: 'a reminder to look at other things',
  metaTitle: 'Pause 20 — Eye-rest reminder',
  metaDescription:
    'Keep this tab open and get periodic reminders to take your eyes off the screen and look at other things. Based on the 20-20-20 rule, with quick challenges and guided 20-second breaks.',
  minutes: 'minutes',
  paused: 'paused',
  untilBreak: 'until your break',
  statusIdle: 'Keep this tab open — I will let you know when it is time to rest your eyes.',
  statusRunning: 'Go about your day. I will remind you at the right moment.',
  statusPaused: 'Timer paused. Resume whenever you want to continue.',
  statusAlert: 'It is time! How about a quick break?',
  statusBreaking: 'Break in progress...',
  start: 'Start',
  pause: 'Pause',
  reset: 'Reset',
  resume: 'Resume',
  takeBreak20: 'Take a 20s break',
  ruleTitle: 'What is the 20-20-20 rule?',
  ruleBody:
    'Every 20 minutes — or less — look at something about 20 feet (≈ 6 meters) away for at least 20 seconds. In other words: never go more than 20 minutes without giving your eyes an escape. This small habit reduces screen eye strain, helps keep your eyes hydrated, and can improve your focus throughout the day.',
  breaksToday: 'Breaks completed today:',
  currentCycle: 'Current cycle:',
  modeLabel: 'Mode:',
  modeChallenge: 'guided challenge',
  modeSimple: 'just remind me',
  alertTitle: '👁️ Time to rest your eyes!',
  alertBody: 'Look at something far away for at least 20 seconds.',
  guidedBreak: 'Guided break (20s)',
  snooze5: 'Snooze 5 min',
  // settings
  openSettings: 'Open settings',
  settings: 'Settings',
  settingsDesc: 'Adjust the rhythm of your breaks the way that works for you.',
  remindEvery: 'Remind me every',
  chooseInterval: 'Choose the interval',
  minutesRecommended: '20 minutes (recommended)',
  minutesN: '{n} minutes',
  intervalHelp:
    'The ideal, by the 20-20-20 rule, is to pause every 20 minutes or less. Prefer fewer interruptions? The longer intervals are there — but 20 min stays recommended.',
  alertStyle: 'Alert style',
  chooseStyle: 'Choose the style',
  styleChallenge: '🎯 Guided challenge',
  styleSimple: '🔔 Just remind me',
  styleChallengeHelp: 'A quick full-screen challenge with a 20s countdown.',
  styleSimpleHelp: 'Just a discreet on-screen reminder, without interrupting.',
  challenges: 'Challenges',
  activeOf: '{active} of {total} active',
  challengesHelp:
    'Check only the challenges you can (and want to) do — unchecked ones never come up in the draw.',
  challengeAria: 'Challenge {title}',
  enableAll: 'Enable all',
  sound: 'Sound',
  soundHelp: 'Alarm when the cycle ends',
  alarmSound: 'Alarm sound',
  chooseSound: 'Choose the sound',
  previewAlarmAria: 'Hear a preview of the alarm sound',
  previewHelp: 'Tap ▶ to hear the preview. Any click or key stops the alarm right away.',
  alarmDuration: 'Alarm duration',
  chooseDuration: 'Choose the duration',
  durationUntilOff: '🔁 Rings until I turn it off',
  durationSeconds: '{n} seconds',
  durationMinute: '1 minute',
  durationUntilOffHelp:
    'The alarm repeats nonstop until you click anywhere on the page.',
  durationTimedHelp:
    'The alarm repeats for the chosen time — and a click stops it sooner, if you like.',
  notifications: 'Notifications',
  notificationsHelp: 'Alert through the system even in another tab',
  notificationsDenied:
    'Notifications are blocked in your browser permissions. Allow access in the site settings.',
  testAlert: 'Test alert now',
  testAlertHelp: 'Want to see how it looks? Fires a sample alert immediately.',
  // break overlay
  breakDialogAria: 'Eye-rest break',
  wellDone: 'Well done! 🎉',
  wellDoneBody:
    'Want to rest a little more? Take your time — the next cycle only restarts when you return to focus.',
  backToFocus: 'Back to focus',
  breakTime: 'Break time 👁️',
  secondsAtLeast: 'seconds · at least',
  shuffleChallenge: 'Swap challenge',
  skipBreak: 'Skip break',
  // notifications / tab title
  notificationTitle: 'Break time 👁️',
  titleBreaking: 'Break active 👁️',
  // language
  language: 'Language',
  chooseLanguage: 'Choose your language',
  chooseLanguageHelp: 'English is the original. You can change this anytime in the header.',
  languageNameEn: 'English',
  languageNamePt: 'Português (BR)',
  closePicker: 'Close and keep English',
  switchLanguageAria: 'Switch language (current: English)',
  themeAria: 'Toggle light/dark theme',
  themeTitle: 'Toggle theme',
} as const

export type DictKey = keyof typeof en

const ptBR: Record<DictKey, string> = {
  appName: 'Pausa 20',
  tagline: 'lembrete para olhar para outras coisas',
  metaTitle: 'Pausa 20 — Lembrete para descansar os olhos',
  metaDescription:
    'Deixe a aba aberta e receba avisos periódicos para tirar os olhos da tela e olhar para outras coisas. Baseado na regra 20-20-20, com desafios rápidos e pausas guiadas de 20 segundos.',
  minutes: 'minutos',
  paused: 'pausado',
  untilBreak: 'para a pausa',
  statusIdle: 'Deixe esta aba aberta — eu te aviso na hora de descansar os olhos.',
  statusRunning: 'Siga seus afazeres. Avisarei você no momento certo.',
  statusPaused: 'Timer pausado. Retome quando quiser continuar.',
  statusAlert: 'Chegou a hora! Que tal uma pausa rápida?',
  statusBreaking: 'Pausa em andamento...',
  start: 'Iniciar',
  pause: 'Pausar',
  reset: 'Zerar',
  resume: 'Retomar',
  takeBreak20: 'Fazer pausa de 20s',
  ruleTitle: 'O que é a regra 20-20-20?',
  ruleBody:
    'A cada 20 minutos — ou menos, olhe para algo a cerca de 20 pés (≈ 6 metros) de distância por pelo menos 20 segundos. Ou seja: nunca fique mais de 20 minutos sem dar uma escapada aos olhos. Esse pequeno hábito reduz a fadiga ocular causada por telas, ajuda a manter os olhos hidratados e pode melhorar sua concentração ao longo do dia.',
  breaksToday: 'Pausas concluídas hoje:',
  currentCycle: 'Ciclo atual:',
  modeLabel: 'Modo:',
  modeChallenge: 'desafio guiado',
  modeSimple: 'só avisar',
  alertTitle: '👁️ Hora de descansar os olhos!',
  alertBody: 'Olhe para algo longe por pelo menos 20 segundos.',
  guidedBreak: 'Pausa guiada (20s)',
  snooze5: 'Adiar 5 min',
  openSettings: 'Abrir configurações',
  settings: 'Configurações',
  settingsDesc: 'Ajuste o ritmo das pausas do jeito que funciona para você.',
  remindEvery: 'Avisar a cada',
  chooseInterval: 'Escolha o intervalo',
  minutesRecommended: '20 minutos (recomendado)',
  minutesN: '{n} minutos',
  intervalHelp:
    'O ideal, pela regra 20-20-20, é pausar a cada 20 minutos ou menos. Prefere interrupções menos frequentes? Os intervalos maiores estão aí — mas 20 min segue o recomendado.',
  alertStyle: 'Estilo do aviso',
  chooseStyle: 'Escolha o estilo',
  styleChallenge: '🎯 Desafio guiado',
  styleSimple: '🔔 Só avisar',
  styleChallengeHelp: 'Um desafio rápido em tela cheia com contagem de 20s.',
  styleSimpleHelp: 'Apenas um aviso discreto na tela, sem interromper.',
  challenges: 'Desafios',
  activeOf: '{active} de {total} ativos',
  challengesHelp:
    'Marque só os desafios que você consegue (e quer) fazer — os desmarcados nunca aparecem no sorteio.',
  challengeAria: 'Desafio {title}',
  enableAll: 'Ativar todos',
  sound: 'Som',
  soundHelp: 'Alarme quando o ciclo terminar',
  alarmSound: 'Som do alarme',
  chooseSound: 'Escolha o som',
  previewAlarmAria: 'Ouvir prévia do som do alarme',
  previewHelp: 'Toque no ▶ para ouvir a prévia. Qualquer clique ou tecla interrompe o alarme na hora.',
  alarmDuration: 'Duração do alarme',
  chooseDuration: 'Escolha a duração',
  durationUntilOff: '🔁 Toca até eu desligar',
  durationSeconds: '{n} segundos',
  durationMinute: '1 minuto',
  durationUntilOffHelp:
    'O alarme repete sem parar até você clicar em qualquer lugar da página.',
  durationTimedHelp:
    'O alarme repete pelo tempo escolhido — e um clique interrompe antes, se você quiser.',
  notifications: 'Notificações',
  notificationsHelp: 'Avisar pelo sistema mesmo em outra aba',
  notificationsDenied:
    'As notificações estão bloqueadas nas permissões do navegador. Libere o acesso nas configurações do site.',
  testAlert: 'Testar aviso agora',
  testAlertHelp: 'Quer ver como fica? Dispara um aviso de exemplo imediatamente.',
  breakDialogAria: 'Pausa para descanso dos olhos',
  wellDone: 'Muito bem! 🎉',
  wellDoneBody:
    'Quer descansar mais um pouco? Fique à vontade — o próximo ciclo só recomeça quando você voltar ao foco.',
  backToFocus: 'Voltar ao foco',
  breakTime: 'Hora da pausa 👁️',
  secondsAtLeast: 'segundos · no mínimo',
  shuffleChallenge: 'Trocar desafio',
  skipBreak: 'Pular pausa',
  notificationTitle: 'Hora da pausa 👁️',
  titleBreaking: 'Pausa ativa 👁️',
  language: 'Idioma',
  chooseLanguage: 'Escolha seu idioma',
  chooseLanguageHelp: 'English é o original. Você pode trocar quando quiser no cabeçalho.',
  languageNameEn: 'English',
  languageNamePt: 'Português (BR)',
  closePicker: 'Fechar e manter English',
  switchLanguageAria: 'Trocar idioma (atual: Português)',
  themeAria: 'Alternar tema claro/escuro',
  themeTitle: 'Alternar tema',
}

export const DICTS: Record<Lang, Record<DictKey, string>> = {
  en,
  'pt-BR': ptBR,
}

export function translate(
  lang: Lang,
  key: DictKey,
  vars?: Record<string, string | number>
): string {
  let text = DICTS[lang][key] ?? DICTS.en[key] ?? key
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value))
    }
  }
  return text
}

/** Challenge text per language, keyed by challenge id (EN lives in challenges.ts). */
export const CHALLENGE_PT: Record<number, { title: string; tip: string }> = {
  1: { title: 'Regra 20-20-20', tip: 'Olhe para algo a uns 6 metros de distância e mantenha o foco por 20 segundos.' },
  2: { title: 'Olhe pela janela', tip: 'Encontre o ponto mais distante que você consegue ver e relaxe o olhar nele.' },
  3: { title: 'Feche os olhos', tip: 'Feche os olhos devagar e faça 3 respirações profundas e lentas.' },
  4: { title: 'Pisque devagar', tip: 'Faça 10 piscadas bem lentas para hidratar e relaxar os olhos.' },
  5: { title: 'Alongue o pescoço', tip: 'Incline a cabeça para cada lado e para frente, segurando alguns segundos.' },
  6: { title: 'Levante-se', tip: 'Fique de pé e dê uma pequena caminhada pelo ambiente, mesmo curta.' },
  7: { title: 'Beba água', tip: 'Levante-se e beba alguns goles de água. Hidratação também é para os olhos!' },
  8: { title: 'Alongue braços e ombros', tip: 'Estique os braços para cima e gire os ombros para trás bem devagar.' },
  9: { title: 'Detalhes ao longe', tip: 'Escolha um objeto distante e note mentalmente 3 detalhes dele.' },
  10: { title: 'Olhe algo natural', tip: 'Se houver uma planta ou algo verde por perto, contemple por 20 segundos.' },
  11: { title: 'Luz natural', tip: 'Se possível, aproxime-se de uma janela e deixe a luz natural tocar seu rosto.' },
  12: { title: 'Sacuda o corpo', tip: 'Mexa os dedos, os punhos e os ombros por alguns segundos para soltar a tensão.' },
}

/** Alarm sound display names per language, keyed by sound id. */
export const ALARM_NAME: Record<Lang, Record<string, string>> = {
  en: {
    classico: 'Classic alarm',
    suave: 'Soft chime',
    sino: 'Double bell',
    melodia: 'Cheerful melody',
  },
  'pt-BR': {
    classico: 'Alarme clássico',
    suave: 'Campainha suave',
    sino: 'Sino duplo',
    melodia: 'Melodia alegre',
  },
}
