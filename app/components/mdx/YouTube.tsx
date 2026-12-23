'use client'

import { useState } from 'react'

interface Props {
  id: string
  title: string
  channel: string
}

/** Vídeo de YouTube que no carga nada de YouTube hasta que se pulsa. */
export function YouTube({ id, title, channel }: Props) {
  const [play, setPlay] = useState(false)

  return (
    <figure className="not-prose my-8">
      <div className="aspect-video overflow-hidden rounded-xl bg-gray-900">
        {play ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlay(true)}
            className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center text-white"
          >
            <span className="rounded-full bg-red-600 px-6 py-3 text-lg" aria-hidden="true">▶</span>
            <span className="text-base font-semibold">Ver vídeo: {title}</span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-xs text-gray-600">
        Vídeo de {channel}, ajeno a PymesTools. Al pulsar se carga desde YouTube.{' '}
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer" className="underline">
          Abrir en YouTube
        </a>
      </figcaption>
    </figure>
  )
}
