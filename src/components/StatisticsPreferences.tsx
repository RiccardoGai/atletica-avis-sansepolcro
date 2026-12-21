'use client'

import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

type Choices = { analytics: boolean; speed: boolean }
const none = { analytics: false, speed: false }
const key = 'avis:statistics:v1'

function readChoices(): Choices | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (
      typeof saved?.expires !== 'number' ||
      saved.expires <= Date.now() ||
      typeof saved.analytics !== 'boolean' ||
      typeof saved.speed !== 'boolean'
    )
      return null
    return { analytics: saved.analytics, speed: saved.speed }
  } catch {
    return null
  }
}

// Recheck consent at send time, including on page exit and after a change in another tab.
function filterFor(service: keyof Choices) {
  return <T extends { url: string }>(event: T) => {
    if (!readChoices()?.[service]) return null
    const url = new URL(event.url, location.origin)
    if (
      url.origin !== location.origin ||
      !/^\/(?:notizie(?:\/[^/]+)?|gran-prix(?:\/\d{4})?|settore-giovanile|tesseramento|tesserati|sponsor)?$/.test(
        url.pathname,
      )
    )
      return null
    return { ...event, url: url.origin + url.pathname }
  }
}

const pageView = filterFor('analytics')
const vital = filterFor('speed')

export function StatisticsPreferences() {
  const pathname = usePathname()
  const [choices, setChoices] = useState<Choices | null>()
  const [editing, setEditing] = useState(false)
  const [storageError, setStorageError] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)

  useEffect(() => {
    function refresh() {
      setChoices(readChoices())
    }
    refresh()
    window.addEventListener('storage', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [])
  useEffect(() => {
    if (editing) panel.current?.focus()
  }, [editing])

  function save(next: Choices) {
    const expires = new Date()
    expires.setMonth(expires.getMonth() + 6)
    try {
      localStorage.setItem(key, JSON.stringify({ ...next, expires: expires.getTime() }))
      setStorageError(false)
    } catch {
      setStorageError(true)
      setChoices(none)
      setEditing(false)
      return
    }
    setChoices(next)
    setEditing(false)
    if (editing) trigger.current?.focus()
    // Unmounting the React wrappers alone doesn't unload injected scripts.
    if ((choices?.analytics && !next.analytics) || (choices?.speed && !next.speed)) window.location.reload()
  }

  const show = editing || (choices === null && pathname !== '/privacy')
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-inherit underline hover:text-white"
        aria-expanded={show}
        onClick={() => setEditing(true)}
      >
        Preferenze statistiche
      </button>
      {storageError && <span role="status">Salvataggio non disponibile. Statistiche disattivate.</span>}
      {show && (
        <section
          ref={panel}
          tabIndex={-1}
          aria-labelledby="statistics-title"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-h-[85dvh] max-w-220 overflow-auto rounded-box border border-t-4 border-line border-t-action bg-white p-5 text-[14px] leading-normal text-body shadow-xl sm:p-6"
        >
          <button
            type="button"
            aria-label="Chiudi senza accettare"
            className="absolute top-2 right-2 size-11 cursor-pointer border-0 bg-transparent text-[26px] text-heading"
            onClick={() => (choices ? setEditing(false) : save(none))}
          >
            ×
          </button>
          <h2 className="display mr-9 text-[28px]" id="statistics-title">
            Statistiche del sito
          </h2>
          <p className="mt-2 mb-3">
            Con il tuo consenso usiamo Vercel per contare le visite e misurare la velocità delle pagine. La X mantiene
            le scelte attuali. Al primo accesso le statistiche sono disattivate.{' '}
            <a href="/privacy" className="text-action underline">
              Informativa
            </a>
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const data = new FormData(e.currentTarget)
              save({ analytics: data.has('analytics'), speed: data.has('speed') })
            }}
          >
            {editing && (
              <div className="mb-3">
                <label className="flex min-h-11 items-center gap-2">
                  <input
                    className="size-5 accent-action"
                    type="checkbox"
                    name="analytics"
                    defaultChecked={choices?.analytics}
                  />
                  Web Analytics · Visite e provenienza
                </label>
                <label className="flex min-h-11 items-center gap-2">
                  <input
                    className="size-5 accent-action"
                    type="checkbox"
                    name="speed"
                    defaultChecked={choices?.speed}
                  />
                  Speed Insights · Prestazioni delle pagine
                </label>
              </div>
            )}
            <div className="flex flex-wrap gap-2 [&>button]:grow [&>button]:px-3 [&>button]:text-[12px]">
              <button type="button" className="button button--outline" onClick={() => save(none)}>
                Rifiuta tutto
              </button>
              <button
                type="button"
                className="button button--outline"
                onClick={() => save({ analytics: true, speed: true })}
              >
                Accetta tutto
              </button>
              {editing ? (
                <button key="save" type="submit" className="button button--solid">
                  Salva scelte
                </button>
              ) : (
                <button key="customize" type="button" className="button button--solid" onClick={() => setEditing(true)}>
                  Personalizza
                </button>
              )}
            </div>
          </form>
        </section>
      )}
      {choices?.analytics && <Analytics beforeSend={pageView} />}
      {choices?.speed && <SpeedInsights beforeSend={vital} />}
    </>
  )
}
