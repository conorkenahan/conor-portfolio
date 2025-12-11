'use client'

import { useState } from 'react'

export default function MusicPlayer({ track }: { track: any }) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="border border-gray-200 p-6 hover:border-gray-400 transition-colors">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-light mb-1">{track.title}</h3>
          <p className="text-sm text-gray-600">{track.description}</p>
        </div>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 border border-gray-900 rounded-full flex items-center justify-center hover:bg-gray-900 hover:text-white transition-colors"
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
      </div>
      {track.audioUrl && (
        <audio
          src={track.audioUrl}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full mt-4"
          controls
        />
      )}
    </div>
  )
}