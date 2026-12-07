import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, MailOpen, Sparkles, X } from 'lucide-react'

/**
 * ============================================================================
 *  CUSTOMIZE HERE: "OPEN WHEN..." LETTERS
 * ============================================================================
 *  Edit any prompt, label, or heartfelt note below.
 */
const OPEN_WHEN_LETTERS = [
  {
    id: 'miss-me',
    number: '01',
    tag: 'Late Nights',
    prompt: 'Open when you miss me at night',
    note: 'Close your eyes for a second and take a deep breath. Even when we’re miles apart under different roofs, you’re still the last thing on my mind before I sleep and the first person I want to talk to when I wake up. Call me or leave me a voice note—no matter how late it is, I’m always right here with you.',
  },
  {
    id: 'heavy-day',
    number: '02',
    tag: 'Breathe & Rest',
    prompt: 'Open when you’ve had a heavy or stressful day',
    note: 'Pause everything for two minutes and drop your shoulders. You carry so much with so much grace, and I’m endlessly proud of how hard you show up every single day. You don’t have to have it all figured out tonight—let me be your calm place. Tell me everything when you’re ready, and let me remind you just how incredible you are.',
  },
  {
    id: 'counting-down',
    number: '03',
    tag: 'Until Next Time',
    prompt: 'Open when you’re counting down until we see each other again',
    note: 'Think back to that unforgettable night two months ago—how effortless everything felt the second we were finally in the same space. Every quiet day and every mile between us right now is just leading us straight back to our next memory together. Until I get to hold you again, remember that you already have my whole heart.',
  },
]

/**
 * Interactive "Open When..." section with 3 sealed mini-envelopes
 * and a focused letter modal (preserving zero layout shift below).
 */
export default function OpenWhenSection({ myName }) {
  const [activeLetter, setActiveLetter] = useState(null)

  useEffect(() => {
    if (!activeLetter) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveLetter(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeLetter])

  return (
    <section
      id="open-when-section"
      className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:px-14"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#6B2737]">
          <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
          FOR THE MILES IN BETWEEN
        </span>

        <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#231A18]">
          Open When...
        </h2>

        <p className="mt-3 text-sm sm:text-base text-[#645652]">
          Keep this link saved&mdash;tap an envelope whenever you need a little piece of me.
        </p>

        <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-[#C59B27]/55 to-transparent" />
      </motion.div>

      {/* 3-Column Sealed Mini-Envelopes Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {OPEN_WHEN_LETTERS.map((letter, idx) => {
          const isOpen = activeLetter?.id === letter.id

          return (
            <motion.button
              key={letter.id}
              type="button"
              onClick={() => setActiveLetter(letter)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.985 }}
              className="group relative flex cursor-pointer flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
            >
              {/* Mini-Envelope Card */}
              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#C59B27]/45 bg-gradient-to-b from-[#FAF6F0] to-[#F2E9E1] p-6 pt-16 shadow-[0_14px_40px_rgba(35,26,24,0.07)] transition-all duration-300 group-hover:border-[#C59B27] group-hover:shadow-[0_22px_50px_rgba(107,39,55,0.13)]">
                {/* Envelope Top Flap SVG */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 overflow-hidden"
                >
                  <svg
                    viewBox="0 0 400 100"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <path
                      d="M0,0 L400,0 L200,88 Z"
                      fill="#FDFBF7"
                      stroke="#C59B27"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Wax Seal Centered on Flap Tip */}
                <motion.div
                  aria-hidden="true"
                  animate={isOpen ? { scale: 1.1, rotate: -8 } : { scale: 1, rotate: 0 }}
                  transition={{ duration: 0.28 }}
                  className="absolute top-[52px] left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C59B27]/85 bg-gradient-to-br from-[#843347] via-[#6B2737] to-[#541D2A] shadow-[0_6px_16px_rgba(35,26,24,0.22)] transition-transform duration-300 group-hover:scale-108"
                >
                  <Heart className="h-4 w-4 fill-[#F8F4EE] text-[#F8F4EE]" />
                </motion.div>

                {/* Inner Card Metadata & Prompt */}
                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif italic text-2xl text-[#C59B27]">
                      {letter.number}
                    </span>
                    <span className="rounded-full bg-[#DFC2C4]/45 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B2737]">
                      {letter.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl sm:text-[22px] leading-snug text-[#231A18]">
                    {letter.prompt}
                  </h3>
                </div>

                {/* Bottom Seal Cue */}
                <div className="mt-6 flex items-center justify-between border-t border-[#C59B27]/20 pt-3.5 text-[11px] uppercase tracking-[0.18em] text-[#645652]">
                  <span>Tap to unseal</span>
                  <span className="inline-flex items-center gap-1 text-[#6B2737] transition-transform duration-300 group-hover:translate-x-1">
                    <MailOpen className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Focused Opened Letter Modal (zero page layout shift) */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            key="open-when-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231A18]/50 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="open-when-modal-title"
          >
            <motion.div
              key={activeLetter.id}
              initial={{ opacity: 0, scale: 0.92, y: 24, rotateX: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#C59B27]/55 bg-[#F8F4EE] shadow-[0_32px_90px_rgba(35,26,24,0.34)]"
            >
              {/* Top Merlot & Gold Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#6B2737] via-[#C59B27] to-[#DFC2C4]" />

              {/* Subtle Inner Stationery Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-xl border border-[#C59B27]/20"
              />

              {/* Top-right Close X */}
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close letter"
                className="absolute top-5 right-5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/35 bg-[#F8F4EE] text-[#231A18] transition-colors hover:border-[#6B2737] hover:bg-[#DFC2C4]/35"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative p-7 sm:p-11">
                <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#6B2737]">
                  <Heart className="h-3.5 w-3.5 fill-[#6B2737] text-[#6B2737]" />
                  <span>{activeLetter.tag}</span>
                </div>

                <h3
                  id="open-when-modal-title"
                  className="mt-3 pr-8 font-serif text-2xl sm:text-3xl leading-snug text-[#231A18]"
                >
                  {activeLetter.prompt}
                </h3>

                <div className="mt-4 h-px w-16 bg-[#C59B27]/55" />

                <p className="mt-5 font-editorial text-xl sm:text-[22px] leading-relaxed text-[#231A18]/90">
                  &ldquo;{activeLetter.note}&rdquo;
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-[#C59B27]/25 pt-5">
                  <span className="font-editorial italic text-lg text-[#6B2737]">
                    Always yours, {myName || 'me'}
                  </span>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveLetter(null)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C59B27]/60 bg-[#6B2737] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F8F4EE] transition-colors hover:bg-[#541D2A]"
                  >
                    <span>Close Letter</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
