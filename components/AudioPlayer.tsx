
'use client'
import { useRef, useState } from 'react'

export default function AudioPlayer({ src }: { src: string }) {
  const ref = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  return (
    <div className="flex items-center gap-3">
      <button className="btn btn-ghost" onClick={() => {
        const a = ref.current
        if (!a) return
        if (a.paused) { a.play(); setPlaying(true) } else { a.pause(); setPlaying(false) }
      }}>{playing ? 'Pause' : 'Play'}</button>
      <audio ref={ref} src={src} preload="none" controls className="w-full" />
    </div>
  )
}
