import { motion } from 'framer-motion'
import { Music, Pause, Play, Volume2 } from 'lucide-react'

/**
 * Floating ambient music toggle button wired to the shared <audio> instance.
 */
export default function MusicToggle({ audioRef, isPlaying, onTogglePlay, onAudioError }) {
  return (
    <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40">
      <audio ref={audioRef} loop preload="auto" onError={onAudioError} />

      <motion.button
        type="button"
        onClick={onTogglePlay}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
        className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-[#C59B27]/45 bg-[#F8F4EE]/90 px-3.5 py-2 text-xs font-medium tracking-wide text-[#231A18] shadow-[0_6px_24px_rgba(35,26,24,0.09)] backdrop-blur-md transition-colors hover:border-[#C59B27] hover:bg-[#F8F4EE]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DFC2C4]/45 text-[#6B2737] transition-colors group-hover:bg-[#6B2737] group-hover:text-[#F8F4EE]">
          {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 translate-x-[0.5px]" />}
        </span>

        <span className="hidden sm:inline font-sans text-[11px] uppercase tracking-[0.14em] text-[#231A18]/85">
          {isPlaying ? 'Playing' : 'Soundtrack'}
        </span>

        {isPlaying ? (
          <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
            {[0, 1, 2].map((bar) => (
              <motion.span
                key={bar}
                animate={{ height: ['35%', '100%', '45%'] }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  delay: bar * 0.2,
                  ease: 'easeInOut',
                }}
                className="w-[2px] rounded-full bg-[#C59B27]"
              />
            ))}
          </span>
        ) : (
          <Music className="h-3.5 w-3.5 text-[#C59B27]" aria-hidden="true" />
        )}
        <span className="sr-only">
          <Volume2 className="h-3 w-3" />
        </span>
      </motion.button>
    </div>
  )
}
