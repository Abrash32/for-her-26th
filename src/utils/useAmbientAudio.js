import { useCallback, useEffect, useRef, useState } from 'react'
import { createAmbientMusicBlobUrl } from './ambientAudio'

/**
 * Shared audio controller for the background soundtrack.
 * Supports a custom audio URL (e.g. "/song.mp3") with seamless fallback
 * to the synthesized royalty-free ambient melody if the custom file is missing,
 * plus a smooth 2-second volume fade-in up to 30% volume on user interaction.
 */
export function useAmbientAudio(musicUrl) {
  const audioRef = useRef(null)
  const blobUrlRef = useRef(null)
  const fadeRafRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [useFallback, setUseFallback] = useState(!musicUrl)

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current) {
      cancelAnimationFrame(fadeRafRef.current)
      fadeRafRef.current = null
    }
  }, [])

  const revokeBlob = useCallback(() => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current)
      blobUrlRef.current = null
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (musicUrl && !useFallback) {
      audio.src = musicUrl
      audio.volume = 0.3
      return () => {
        cancelFade()
      }
    }

    const blobUrl = createAmbientMusicBlobUrl()
    blobUrlRef.current = blobUrl
    audio.src = blobUrl
    audio.volume = 0.3

    return () => {
      cancelFade()
      audio.pause()
      audio.removeAttribute('src')
      revokeBlob()
    }
  }, [musicUrl, useFallback, cancelFade, revokeBlob])

  const fadeVolumeTo = useCallback(
    (targetVolume = 0.3, durationMs = 2000) => {
      const audio = audioRef.current
      if (!audio) return
      cancelFade()

      const startTime = performance.now()
      audio.volume = 0

      const step = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(1, elapsed / durationMs)
        // Smooth ease-out curve for gentle fade-in
        const eased = 1 - Math.pow(1 - progress, 2)
        audio.volume = Math.min(targetVolume, eased * targetVolume)

        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step)
        } else {
          fadeRafRef.current = null
        }
      }

      fadeRafRef.current = requestAnimationFrame(step)
    },
    [cancelFade],
  )

  const startWithFadeIn = useCallback(
    async (targetVolume = 0.3, durationMs = 2000) => {
      const audio = audioRef.current
      if (!audio) return

      if (!audio.paused) {
        return
      }

      try {
        audio.volume = 0
        await audio.play()
        setIsPlaying(true)
        fadeVolumeTo(targetVolume, durationMs)
      } catch {
        // Fallback immediately inside user gesture if custom /song.mp3 isn't available
        if (musicUrl && !useFallback) {
          revokeBlob()
          const blobUrl = createAmbientMusicBlobUrl()
          blobUrlRef.current = blobUrl
          audio.src = blobUrl
          setUseFallback(true)
          try {
            audio.volume = 0
            await audio.play()
            setIsPlaying(true)
            fadeVolumeTo(targetVolume, durationMs)
            return
          } catch {
            // Autoplay blocked or audio error
          }
        }
        setIsPlaying(false)
      }
    },
    [musicUrl, useFallback, revokeBlob, fadeVolumeTo],
  )

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      cancelFade()
      audio.pause()
      setIsPlaying(false)
      return
    }

    await startWithFadeIn(0.3, 900)
  }, [isPlaying, cancelFade, startWithFadeIn])

  const handleAudioError = useCallback(() => {
    if (musicUrl && !useFallback) {
      setUseFallback(true)
    }
  }, [musicUrl, useFallback])

  return {
    audioRef,
    isPlaying,
    togglePlay,
    startWithFadeIn,
    handleAudioError,
  }
}
