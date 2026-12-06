/**
 * Generates a gentle, royalty-free ambient music-box / warm Rhodes-style WAV loop
 * as an in-memory Blob URL. Used as a zero-dependency fallback when no custom
 * audio file URL is provided in SITE_CONFIG.ambientMusicUrl.
 */
export function createAmbientMusicBlobUrl() {
  const sampleRate = 22050
  const durationSeconds = 12
  const numSamples = sampleRate * durationSeconds
  const buffer = new ArrayBuffer(44 + numSamples * 2)
  const view = new DataView(buffer)

  // Write WAV header
  const writeString = (offset, str) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i))
    }
  }

  writeString(0, 'RIFF')
  view.setUint32(4, 36 + numSamples * 2, true)
  writeString(8, 'WAVE')
  writeString(12, 'fmt ')
  view.setUint32(16, 16, true) // PCM chunk size
  view.setUint16(20, 1, true) // PCM format
  view.setUint16(22, 1, true) // Mono
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeString(36, 'data')
  view.setUint32(40, numSamples * 2, true)

  // Warm romantic chord arpeggio progression (Fmaj7 -> Em7 -> Dm9 -> Cmaj7)
  // Frequencies in Hz
  const chords = [
    [174.61, 220.0, 261.63, 329.63, 440.0], // Fmaj7
    [164.81, 196.0, 246.94, 293.66, 392.0], // Em7
    [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
    [130.81, 196.0, 246.94, 329.63, 392.0], // Cmaj7
  ]

  const chordDuration = durationSeconds / chords.length
  const noteStagger = 0.35

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate
    const chordIdx = Math.min(chords.length - 1, Math.floor(t / chordDuration))
    const localT = t - chordIdx * chordDuration
    const chord = chords[chordIdx]

    let sample = 0
    for (let n = 0; n < chord.length; n++) {
      const noteStart = n * noteStagger
      if (localT >= noteStart) {
        const nt = localT - noteStart
        // Soft attack & long gentle decay
        const attack = Math.min(1, nt / 0.08)
        const decay = Math.exp(-nt * 1.15)
        const freq = chord[n]
        // Pure fundamental + subtle warm second harmonic
        const wave =
          Math.sin(2 * Math.PI * freq * nt) * 0.78 +
          Math.sin(2 * Math.PI * freq * 2 * nt) * 0.14
        sample += wave * attack * decay
      }
    }

    // Smooth crossfade at loop boundaries so looping is seamless
    const fadeIn = Math.min(1, t / 0.4)
    const fadeOut = Math.min(1, (durationSeconds - t) / 0.4)
    const normalized = Math.max(-0.9, Math.min(0.9, sample * 0.11 * fadeIn * fadeOut))
    view.setInt16(44 + i * 2, Math.floor(normalized * 32767), true)
  }

  const blob = new Blob([buffer], { type: 'audio/wav' })
  return URL.createObjectURL(blob)
}
