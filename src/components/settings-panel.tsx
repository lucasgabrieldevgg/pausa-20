'use client'

import {
  Bell,
  BellOff,
  FlaskConical,
  Play,
  Settings,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Switch } from '@/components/ui/switch'
import { challengeText, CHALLENGES } from '@/lib/challenges'
import { useLanguage } from '@/lib/i18n'
import { ALARM_NAME } from '@/lib/i18n-dict'
import type { AlarmDuration, EyeBreakSettings } from '@/hooks/use-eye-break'
import { ALARM_SOUNDS, previewAlarm, primeAudio, type AlarmSoundId } from '@/lib/sound'

interface SettingsPanelProps {
  settings: EyeBreakSettings
  onChange: (patch: Partial<EyeBreakSettings>) => void
  onRequestNotifications: () => Promise<
    'granted' | 'denied' | 'default' | 'unsupported'
  >
  onTestAlert: () => void
}

const INTERVALS = [5, 10, 15, 20, 30, 45, 60] as const

const ALARM_DURATION_VALUES: readonly AlarmDuration[] = [
  'until-off',
  5,
  10,
  15,
  30,
  60,
]

export function SettingsPanel({
  settings,
  onChange,
  onRequestNotifications,
  onTestAlert,
}: SettingsPanelProps) {
  const { lang, t } = useLanguage()
  const [permission, setPermission] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  const disabledSet = new Set(settings.disabledChallenges)
  const disabledCount = disabledSet.size
  const enabledCount = CHALLENGES.length - disabledCount

  const toggleChallenge = (id: number) => {
    const next = new Set(disabledSet)
    if (next.has(id)) {
      next.delete(id)
    } else {
      // mantém sempre pelo menos 1 desafio ativo
      if (enabledCount <= 1) return
      next.add(id)
    }
    onChange({ disabledChallenges: [...next] })
  }

  const enableAllChallenges = () => {
    onChange({ disabledChallenges: [] })
  }

  const handleNotificationToggle = async (checked: boolean) => {
    if (!checked) {
      onChange({ notifications: false })
      return
    }
    const result = await onRequestNotifications()
    setPermission(result)
    onChange({ notifications: result === 'granted' })
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t('openSettings')}>
          <Settings className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col gap-6 sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{t('settings')}</SheetTitle>
          <SheetDescription>{t('settingsDesc')}</SheetDescription>
        </SheetHeader>

        <div className="scrollbar-fine flex flex-col gap-6 overflow-y-auto px-4 pb-6">
          {/* Intervalo */}
          <div className="space-y-2">
            <Label htmlFor="interval">{t('remindEvery')}</Label>
            <Select
              value={String(settings.intervalMinutes)}
              onValueChange={(value) =>
                onChange({ intervalMinutes: Number(value) })
              }
            >
              <SelectTrigger id="interval" className="w-full">
                <SelectValue placeholder={t('chooseInterval')} />
              </SelectTrigger>
              <SelectContent>
                {INTERVALS.map((min) => (
                  <SelectItem key={min} value={String(min)}>
                    {min === 20 ? t('minutesRecommended') : t('minutesN', { n: min })}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
{t('intervalHelp')}
            </p>
          </div>

          {/* Modo */}
          <div className="space-y-2">
            <Label htmlFor="mode">{t('alertStyle')}</Label>
            <Select
              value={settings.mode}
              onValueChange={(value) =>
                onChange({ mode: value as EyeBreakSettings['mode'] })
              }
            >
              <SelectTrigger id="mode" className="w-full">
                <SelectValue placeholder={t('chooseStyle')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="challenge">{t('styleChallenge')}</SelectItem>
                <SelectItem value="simple">{t('styleSimple')}</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              {settings.mode === 'challenge'
                ? t('styleChallengeHelp')
                : t('styleSimpleHelp')}
            </p>
          </div>

          {/* Desafios personalizados */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>{t('challenges')}</Label>
              <span className="text-xs tabular-nums text-muted-foreground">
{t('activeOf', {
                  active: CHALLENGES.length - disabledCount,
                  total: CHALLENGES.length,
                })}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
{t('challengesHelp')}
            </p>
            <div className="scrollbar-fine max-h-72 space-y-0.5 overflow-y-auto rounded-lg border p-1.5">
              {CHALLENGES.map((c) => {
                const checked = !disabledSet.has(c.id)
                const isLastEnabled = checked && enabledCount === 1
                return (
                  <label
                    key={c.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-md p-2 transition-colors ${
                      isLastEnabled
                        ? 'cursor-not-allowed opacity-60'
                        : 'hover:bg-accent/60'
                    }`}
                  >
                    <Checkbox
                      checked={checked}
                      disabled={isLastEnabled}
                      onCheckedChange={() => toggleChallenge(c.id)}
                      aria-label={t('challengeAria', { title: challengeText(c, lang).title })}
                    />
                    <span aria-hidden="true">{c.emoji}</span>
                    <span className="text-sm leading-tight">{challengeText(c, lang).title}</span>
                  </label>
                )
              })}
            </div>
            {disabledCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={enableAllChallenges}
              >
                {t('enableAll')}
              </Button>
            )}
          </div>

          {/* Som */}
          <div className="space-y-3 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {settings.sound ? (
                  <Volume2 className="h-4 w-4 text-primary" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                )}
                <div className="space-y-0.5">
                  <Label htmlFor="sound">{t('sound')}</Label>
                  <p className="text-xs text-muted-foreground">
                    {t('soundHelp')}
                  </p>
                </div>
              </div>
              <Switch
                id="sound"
                checked={settings.sound}
                onCheckedChange={(checked) => onChange({ sound: checked })}
              />
            </div>

            {settings.sound && (
              <div className="space-y-2 border-t pt-3">
                <Label htmlFor="alarm-sound">{t('alarmSound')}</Label>
                <div className="flex gap-2">
                  <Select
                    value={settings.alarmSound}
                    onValueChange={(value) => {
                      onChange({ alarmSound: value as AlarmSoundId })
                      // toca na hora para a pessoa ouvir como ficou
                      primeAudio()
                      previewAlarm(value as AlarmSoundId)
                    }}
                  >
                    <SelectTrigger id="alarm-sound" className="w-full">
                      <SelectValue placeholder={t('chooseSound')} />
                    </SelectTrigger>
                    <SelectContent>
                      {ALARM_SOUNDS.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.emoji} {ALARM_NAME[lang][s.id] ?? s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={t('previewAlarmAria')}
                    onClick={() => {
                      primeAudio()
                      previewAlarm(settings.alarmSound)
                    }}
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
{t('previewHelp')}
                </p>

                <Label htmlFor="alarm-duration">{t('alarmDuration')}</Label>
                <Select
                  value={String(settings.alarmDuration)}
                  onValueChange={(value) =>
                    onChange({
                      alarmDuration:
                        value === 'until-off'
                          ? 'until-off'
                          : (Number(value) as AlarmDuration),
                    })
                  }
                >
                  <SelectTrigger id="alarm-duration" className="w-full">
                    <SelectValue placeholder={t('chooseDuration')} />
                  </SelectTrigger>
                  <SelectContent>
                    {ALARM_DURATION_VALUES.map((value) => (
                      <SelectItem key={String(value)} value={String(value)}>
                        {value === 'until-off'
                          ? t('durationUntilOff')
                          : value === 60
                            ? t('durationMinute')
                            : t('durationSeconds', { n: value })}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  {settings.alarmDuration === 'until-off'
                    ? t('durationUntilOffHelp')
                    : t('durationTimedHelp')}
                </p>
              </div>
            )}
          </div>

          {/* Notificações */}
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-3">
              {settings.notifications ? (
                <Bell className="h-4 w-4 text-primary" aria-hidden="true" />
              ) : (
                <BellOff className="h-4 w-4" aria-hidden="true" />
              )}
              <div className="space-y-0.5">
                <Label htmlFor="notifications">{t('notifications')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('notificationsHelp')}
                </p>
              </div>
            </div>
            <Switch
              id="notifications"
              checked={settings.notifications}
              onCheckedChange={handleNotificationToggle}
            />
          </div>
          {permission === 'denied' && (
            <p className="-mt-4 text-xs text-destructive">
{t('notificationsDenied')}
            </p>
          )}

          {/* Testar */}
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                primeAudio()
                onTestAlert()
                setOpen(false) // fecha o painel para o aviso ficar visível
              }}
            >
              <FlaskConical className="mr-2 h-4 w-4" aria-hidden="true" />
              {t('testAlert')}
            </Button>
            <p className="text-xs text-muted-foreground">
{t('testAlertHelp')}
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
