'use client'

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { SanityPhoto } from './SanityPhoto'
import { photoRatio } from '@/lib/photos'
import type { SanityImage } from '@/lib/queries'

const OpenPhoto = createContext<(index: number) => void>(() => {})

const roundButton =
  'flex size-12 cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 p-0 text-white hover:bg-white/30 disabled:cursor-default disabled:opacity-30'

function Icon({ path }: { path: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  )
}

/** Wraps a page with photos: every <PhotoButton> inside opens the same full-screen gallery on its photo. */
export function PhotoGallery({ photos, children }: { photos: SanityImage[]; children: ReactNode }) {
  const [current, setCurrent] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const start = useRef(0)
  const isOpen = current !== null

  function open(index: number) {
    start.current = index
    setCurrent(index)
    dialog.current?.showModal()
  }

  // The slides exist only while the gallery is open: once they are there, jump to the chosen one.
  useEffect(() => {
    if (isOpen) strip.current?.scrollTo({ left: start.current * strip.current.clientWidth, behavior: 'instant' })
  }, [isOpen])

  function goTo(index: number) {
    if (index < 0 || index >= photos.length || !strip.current) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.current.scrollTo({ left: index * strip.current.clientWidth, behavior: reduced ? 'instant' : 'smooth' })
  }

  return (
    <OpenPhoto.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-label="Galleria foto"
        className="lightbox m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-blue-900 p-0 text-white"
        onClose={() => setCurrent(null)}
        onKeyDown={(e) => {
          if (current === null || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return
          e.preventDefault()
          goTo(current + (e.key === 'ArrowRight' ? 1 : -1))
        }}
      >
        {isOpen ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3">
              <span aria-live="polite" className="text-[15px] font-semibold">
                {current + 1} / {photos.length}
              </span>
              <button
                type="button"
                className={roundButton}
                aria-label="Chiudi la galleria"
                onClick={() => dialog.current?.close()}
              >
                <Icon path="M6 6l12 12M18 6 6 18" />
              </button>
            </div>
            <div
              ref={strip}
              className="flex min-h-0 flex-1 snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-contain"
              onScroll={(e) => setCurrent(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            >
              {photos.map((photo, i) => (
                <figure key={i} className="m-0 flex w-full shrink-0 snap-center snap-always flex-col px-2 md:px-20">
                  <div className="relative min-h-0 flex-1">
                    <SanityPhoto image={photo} sizes="100vw" fit="contain" />
                  </div>
                  {photo.caption ? (
                    <figcaption className="pt-3 text-center text-[15px]">{photo.caption}</figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
            <div className="flex min-h-18 items-center justify-center gap-4 py-3">
              {photos.length > 1 ? (
                <>
                  <button
                    type="button"
                    className={roundButton}
                    aria-label="Foto precedente"
                    disabled={current === 0}
                    onClick={() => goTo(current - 1)}
                  >
                    <Icon path="m15 5-7 7 7 7" />
                  </button>
                  <button
                    type="button"
                    className={roundButton}
                    aria-label="Foto successiva"
                    disabled={current === photos.length - 1}
                    onClick={() => goTo(current + 1)}
                  >
                    <Icon path="m9 5 7 7-7 7" />
                  </button>
                </>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </OpenPhoto.Provider>
  )
}

type PhotoButtonProps = { photo: SanityImage; index: number; sizes: string; priority?: boolean; className?: string }

/** Whole photo, never cropped, with its own proportions. A click opens the gallery. */
export function PhotoButton({ photo, index, sizes, priority, className }: PhotoButtonProps) {
  const openPhoto = useContext(OpenPhoto)
  return (
    <button
      type="button"
      aria-label={`Ingrandisci la foto: ${photo.alt || `numero ${index + 1}`}`}
      onClick={() => openPhoto(index)}
      style={{ '--ratio': photoRatio(photo) } as CSSProperties}
      className={`relative block aspect-(--ratio) cursor-zoom-in overflow-hidden rounded-box border-0 bg-blue-100 p-0 ${className ?? ''}`}
    >
      <SanityPhoto image={photo} sizes={sizes} priority={priority} />
    </button>
  )
}

/** One large photo, centred. Tall photos stop at 640 px so they fit on the screen. */
export function LargePhoto(props: Omit<PhotoButtonProps, 'className' | 'sizes'>) {
  return (
    <div className="flex justify-center rounded-box bg-blue-100">
      <PhotoButton
        {...props}
        sizes="(max-width: 860px) 100vw, 760px"
        className="w-full max-w-[calc(var(--ratio)*640px)]"
      />
    </div>
  )
}
