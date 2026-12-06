import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles, Volume2 } from 'lucide-react'

const SEAL_SPARKLES = [
  { x: -54, y: -38, delay: 0.02, size: 12 },
  { x: 56, y: -34, delay: 0.06, size: 11 },
  { x: -70, y: 12, delay: 0.08, size: 9 },
  { x: 68, y: 16, delay: 0.04, size: 10 },
  { x: -28, y: -62, delay: 0.05, size: 10 },
  { x: 32, y: -60, delay: 0.09, size: 12 },
]

/**
 * Full-screen interactive wax-sealed envelope / gift cover intro gate.
 */
export default function EnvelopeIntro({ girlfriendName, myName, onOpenGift, onFinished }) {
  const [isOpening, setIsOpening] = useState(false)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  const handleOpen = () => {
    if (isOpening) return
    setIsOpening(true)
    onOpenGift?.()

    setTimeout(() => {
      onFinished?.()
    }, 1150)
  }

  return (
    <motion.div
      key="envelope-intro"
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{
        opacity: 0,
        y: '-100%',
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
      }}
      className="paper-grain fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F8F4EE] px-5 py-10"
      role="dialog"
      aria-modal="true"
      aria-label={`Birthday gift cover for ${girlfriendName}`}
    >
      {/* Subtle warm radial background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(223, 194, 196, 0.36) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(197, 155, 39, 0.14) 0%, transparent 45%), radial-gradient(circle at 50% 50%, rgba(107, 39, 55, 0.05) 0%, transparent 60%)',
        }}
      />

      {/* Delicate floating corner sparkles */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.75, 0.35], y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-14 left-10 hidden sm:block text-[#C59B27]/65"
      >
        <Sparkles className="h-5 w-5" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.3, 0.7, 0.3], y: [0, 6, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute bottom-16 right-12 hidden sm:block text-[#6B2737]/45"
      >
        <Sparkles className="h-6 w-6" />
      </motion.div>

      {/* Main Intro Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-lg flex-col items-center text-center"
      >
        {/* Top Eyebrow */}
        <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B27]/40 bg-white/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#645652] backdrop-blur-xs">
          <Sparkles className="h-3 w-3 text-[#C59B27]" />
          A little something for your 26th...
        </span>

        {/* Main Heading */}
        <h1 className="mt-5 font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#231A18]">
          For{' '}
          <span className="font-editorial italic font-semibold text-[#6B2737]">
            {girlfriendName}
          </span>
        </h1>

        {/* Illustrated Wax-Sealed Envelope */}
        <div className="relative mt-9 w-full max-w-[340px] sm:max-w-[380px]">
          <motion.div
            onClick={handleOpen}
            whileHover={!isOpening ? { y: -4 } : {}}
            whileTap={!isOpening ? { scale: 0.99 } : {}}
            className="relative mx-auto aspect-[4/3] w-full cursor-pointer select-none"
            style={{ perspective: '1100px' }}
          >
            {/* Envelope Back */}
            <div className="absolute inset-0 z-0 rounded-2xl border border-[#C59B27]/45 bg-gradient-to-b from-[#F4ECE4] to-[#EBDED5] shadow-[0_24px_65px_rgba(35,26,24,0.15)]" />

            {/* Inner Rising Invitation Note */}
            <motion.div
              initial={{ y: 14, opacity: 0.95 }}
              animate={isOpening ? { y: -64, opacity: 1 } : { y: 14, opacity: 0.95 }}
              transition={{
                duration: 0.65,
                delay: isOpening ? 0.25 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-4 top-4 bottom-5 z-10 flex flex-col items-center justify-start rounded-xl border border-[#C59B27]/45 bg-[#FFFDF9] px-5 pt-6 pb-5 shadow-md"
            >
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#C59B27]">
                Chapter Twenty-Six
              </span>
              <p className="mt-2 font-editorial italic text-xl sm:text-2xl text-[#231A18]">
                26 Reasons Why I Love You
              </p>
              <div className="mt-2.5 h-px w-16 bg-[#DFC2C4]" />
              {myName && (
                <p className="mt-2 font-editorial italic text-xs text-[#6B2737]">
                  From {myName}
                </p>
              )}
            </motion.div>

            {/* Front Left, Right & Bottom Envelope Pocket Folds */}
            <svg
              viewBox="0 0 400 300"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-2xl"
            >
              <polygon
                points="0,0 205,165 0,300"
                fill="#F5EDE6"
                stroke="#C59B27"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <polygon
                points="400,0 195,165 400,300"
                fill="#EFE4DC"
                stroke="#C59B27"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <polygon
                points="0,300 200,145 400,300"
                fill="#F8F1EA"
                stroke="#C59B27"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            </svg>

            {/* Top Flap */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={isOpening ? { rotateX: -175 } : { rotateX: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: isOpening ? 5 : 30,
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[56%]"
            >
              <svg viewBox="0 0 400 170" preserveAspectRatio="none" className="h-full w-full drop-shadow-sm">
                <path
                  d="M0,12 Q0,0 12,0 L388,0 Q400,0 400,12 L200,165 Z"
                  fill="#FAF5EF"
                  stroke="#C59B27"
                  strokeOpacity="0.5"
                  strokeWidth="1.3"
                />
              </svg>
            </motion.div>

            {/* Deep Merlot Wax Seal Centerpiece */}
            <motion.div
              initial={{ scale: 1, opacity: 1 }}
              animate={
                isOpening
                  ? { scale: 1.25, opacity: 0, y: -12 }
                  : { scale: [1, 1.04, 1], opacity: 1 }
              }
              transition={
                isOpening
                  ? { duration: 0.35, ease: 'easeOut' }
                  : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute top-[50%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
            >
              {/* Soft pulse ring */}
              {!isOpening && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.48], opacity: [0.45, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full border border-[#6B2737]"
                />
              )}

              <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C59B27]/85 bg-gradient-to-br from-[#843347] via-[#6B2737] to-[#541D2A] shadow-[0_10px_24px_rgba(35,26,24,0.28)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DFC2C4]/45">
                  <Heart className="h-5 w-5 fill-[#F8F4EE] text-[#F8F4EE]" />
                </div>
              </div>
            </motion.div>

            {/* Miniature Gold Sparkle Burst on Seal Break */}
            {isOpening &&
              SEAL_SPARKLES.map((s, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.4 }}
                  animate={{ opacity: 0, x: s.x, y: s.y, scale: 1.1, rotate: 45 }}
                  transition={{ duration: 0.7, delay: s.delay, ease: 'easeOut' }}
                  className="pointer-events-none absolute top-[50%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2 text-[#C59B27]"
                >
                  <Sparkles style={{ width: s.size, height: s.size }} />
                </motion.span>
              ))}
          </motion.div>
        </div>

        {/* Interactive CTA Button */}
        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          whileHover={!isOpening ? { scale: 1.03, y: -1 } : {}}
          whileTap={!isOpening ? { scale: 0.97 } : {}}
          animate={
            !isOpening
              ? {
                  boxShadow: [
                    '0 10px 28px rgba(107,39,55,0.22)',
                    '0 14px 36px rgba(197,155,39,0.34)',
                    '0 10px 28px rgba(107,39,55,0.22)',
                  ],
                }
              : {}
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="group relative mt-9 inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-[#C59B27]/70 bg-[#6B2737] px-8 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#F8F4EE] transition-colors hover:bg-[#541D2A] disabled:cursor-default disabled:opacity-85"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#C59B27]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
          <Heart className="relative h-4 w-4 fill-[#DFC2C4] text-[#DFC2C4]" />
          <span className="relative">
            {isOpening ? 'Opening Your Gift...' : 'Just for You'}
          </span>
        </motion.button>

        {/* Subtle sound cue */}
        <p className="mt-4 inline-flex items-center gap-1.5 font-editorial italic text-sm text-[#645652]">
          <Volume2 className="h-3.5 w-3.5 text-[#C59B27]" />
          <span>Turn your sound on gently before opening</span>
        </p>
      </motion.div>
    </motion.div>
  )
}
