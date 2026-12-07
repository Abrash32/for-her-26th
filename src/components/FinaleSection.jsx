import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Flame, RotateCcw, Sparkles } from 'lucide-react'

/**
 * Self-contained 60fps HTML5 Canvas confetti burst in Merlot, Rosewater, Gold, and Alabaster tones.
 */
function ConfettiBurst({ active, triggerKey }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId
    const dpr = window.devicePixelRatio || 1
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const colors = ['#C59B27', '#DFC2C4', '#6B2737', '#DFC16B', '#F8F4EE', '#E8B4B8']
    const originX = window.innerWidth / 2
    const originY = window.innerHeight * 0.62

    const pieces = Array.from({ length: 120 }, (_, idx) => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.0
      const speed = 5.5 + Math.random() * 11.5
      return {
        x: originX + (Math.random() - 0.5) * 100,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 3.5,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        color: colors[idx % colors.length],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 10,
        gravity: 0.22 + Math.random() * 0.08,
        drag: 0.985,
        opacity: 1,
      }
    })

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      let alive = false

      for (const p of pieces) {
        p.vx *= p.drag
        p.vy = p.vy * p.drag + p.gravity
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.vRot
        if (p.y > window.innerHeight * 0.78) {
          p.opacity -= 0.018
        }

        if (p.opacity > 0.02 && p.y < window.innerHeight + 40) {
          alive = true
          ctx.save()
          ctx.globalAlpha = Math.max(0, p.opacity)
          ctx.translate(p.x, p.y)
          ctx.rotate((p.rotation * Math.PI) / 180)
          ctx.fillStyle = p.color
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
          ctx.restore()
        }
      }

      if (alive) {
        animationId = requestAnimationFrame(tick)
      }
    }

    animationId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [active, triggerKey])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  )
}

/**
 * Dedicated Finale Page View:
 * Top-left Back navigation, Centered Editorial Love Letter,
 * and Interactive "Make a Wish & Blow Out the Candles" Birthday Cake.
 */
export default function FinaleSection({
  girlfriendName,
  letterRecipientName,
  myName,
  closingLetter,
  onBackToReasons,
  onReplayIntro,
}) {
  const [candlesLit, setCandlesLit] = useState(true)
  const [confettiTrigger, setConfettiTrigger] = useState(0)

  const candlePositions = [110, 145, 180, 215, 250]

  const handleBlowCandles = useCallback(() => {
    if (!candlesLit) return
    setCandlesLit(false)
    setConfettiTrigger((k) => k + 1)
  }, [candlesLit])

  const handleRelight = () => {
    setCandlesLit(true)
  }

  return (
    <section className="relative z-10 min-h-screen w-full px-5 pt-20 pb-20 sm:px-8">
      <ConfettiBurst active={!candlesLit && confettiTrigger > 0} triggerKey={confettiTrigger} />

      {/* Subtle Top-Left Back Button */}
      <div className="fixed top-4 left-4 sm:top-6 sm:left-6 z-40">
        <motion.button
          type="button"
          onClick={onBackToReasons}
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C59B27]/45 bg-[#F8F4EE]/90 px-4 py-2 text-xs font-medium tracking-wide text-[#231A18] shadow-[0_6px_24px_rgba(35,26,24,0.09)] backdrop-blur-md transition-colors hover:border-[#6B2737] hover:text-[#6B2737]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#6B2737]" />
          <span>Back to 26 Reasons</span>
        </motion.button>
      </div>

      <div className="mx-auto w-full max-w-3xl">
        {/* 1. The Closing Love Letter */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl border border-[#C59B27]/50 bg-[#FFFDF9]/95 p-8 sm:p-14 md:p-16 shadow-[0_24px_75px_rgba(35,26,24,0.1)] backdrop-blur-xs"
        >
          {/* Inner hairline editorial frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3.5 rounded-2xl border border-[#C59B27]/25"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[#6B2737]">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
              The 26th Wish
            </span>

            <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-normal text-[#231A18]">
              A Letter for Your 26th Year
            </h1>

            <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C59B27]/65 to-transparent" />

            <div className="mt-8 space-y-5 text-left font-editorial text-xl sm:text-[23px] leading-relaxed text-[#231A18]/90">
              <p className="italic">Dearest {letterRecipientName || girlfriendName},</p>
              {closingLetter.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-10 text-right font-editorial italic text-2xl sm:text-[26px] text-[#231A18]">
              Forever yours, <span className="text-[#6B2737]">{myName}.</span>
            </p>
          </div>
        </motion.article>

        {/* 2. Interactive Birthday Cake & Candle Blow-Out */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 rounded-3xl border border-[#C59B27]/45 bg-white/85 p-8 sm:p-12 text-center shadow-[0_20px_60px_rgba(35,26,24,0.08)] backdrop-blur-xs"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#6B2737]">
            Make a Wish
          </p>

          <p className="mx-auto mt-3 max-w-lg font-editorial italic text-xl sm:text-2xl leading-relaxed text-[#231A18]/85">
            {candlesLit
              ? 'Close your eyes, make your 26th birthday wish, and tap the candles to blow them out.'
              : 'Your 26th birthday wish has been sent to the universe.'}
          </p>

          {/* Minimalist SVG Cake Illustration */}
          <motion.div
            onClick={handleBlowCandles}
            whileHover={candlesLit ? { scale: 1.025 } : {}}
            whileTap={candlesLit ? { scale: 0.98 } : {}}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && candlesLit) {
                e.preventDefault()
                handleBlowCandles()
              }
            }}
            aria-label={candlesLit ? 'Tap the candles to blow them out' : 'Candles extinguished'}
            className={`mx-auto mt-6 w-full max-w-[330px] select-none ${
              candlesLit ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            <svg viewBox="0 0 360 280" className="w-full overflow-visible">
              <defs>
                <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#C59B27" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#C59B27" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="cakeCream" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFDF9" />
                  <stop offset="100%" stopColor="#F2EAE0" />
                </linearGradient>
                <linearGradient id="cakeRosewater" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EFE0E1" />
                  <stop offset="100%" stopColor="#DFC2C4" />
                </linearGradient>
              </defs>

              {candlesLit && (
                <motion.ellipse
                  cx="180"
                  cy="74"
                  rx="115"
                  ry="42"
                  fill="url(#flameGlow)"
                  animate={{ opacity: [0.45, 0.72, 0.45] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              {/* 5 Taper Candles */}
              {candlePositions.map((cx, idx) => (
                <g key={cx}>
                  <rect
                    x={cx - 4}
                    y="72"
                    width="8"
                    height="48"
                    rx="3"
                    fill={idx % 2 === 0 ? '#F8F4EE' : '#DFC2C4'}
                    stroke="#C59B27"
                    strokeWidth="1"
                  />
                  <line
                    x1={cx - 3}
                    y1="86"
                    x2={cx + 3}
                    y2="82"
                    stroke="#6B2737"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <line
                    x1={cx - 3}
                    y1="100"
                    x2={cx + 3}
                    y2="96"
                    stroke="#6B2737"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <line x1={cx} y1="67" x2={cx} y2="72" stroke="#231A18" strokeWidth="1.3" />

                  <AnimatePresence>
                    {candlesLit ? (
                      <motion.g
                        key="flame"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{
                          opacity: 1,
                          scale: [1, 1.08, 0.96, 1.04, 1],
                          y: [0, -1.5, 0.5, -1, 0],
                        }}
                        exit={{ opacity: 0, scale: 0.1, y: -10 }}
                        transition={{
                          duration: 1.4 + idx * 0.15,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        style={{ transformOrigin: `${cx}px 65px` }}
                      >
                        <path
                          d={`M${cx} 45 C${cx - 7} 56 ${cx - 6} 66 ${cx} 67 C${cx + 6} 66 ${cx + 7} 56 ${cx} 45 Z`}
                          fill="#F59E0B"
                        />
                        <path
                          d={`M${cx} 52 C${cx - 3.5} 58 ${cx - 3} 65 ${cx} 66 C${cx + 3} 65 ${cx + 3.5} 58 ${cx} 52 Z`}
                          fill="#FEF3C7"
                        />
                      </motion.g>
                    ) : (
                      <motion.path
                        key="smoke"
                        d={`M${cx} 66 Q${cx - 6} 52 ${cx + 4} 38 Q${cx + 10} 26 ${cx - 2} 14`}
                        fill="none"
                        stroke="#645652"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.7 }}
                        animate={{ pathLength: 1, opacity: 0, y: -12 }}
                        transition={{ duration: 1.6, delay: idx * 0.06, ease: 'easeOut' }}
                      />
                    )}
                  </AnimatePresence>
                </g>
              ))}

              {/* Top Tier */}
              <rect
                x="100"
                y="118"
                width="160"
                height="52"
                rx="10"
                fill="url(#cakeCream)"
                stroke="#C59B27"
                strokeWidth="1.3"
              />
              {/* Muted Rosewater Frosting Drip */}
              <path
                d="M100 126 Q116 138 132 126 Q148 140 164 126 Q180 142 196 126 Q212 140 228 126 Q244 138 260 126 L260 118 Q260 118 250 118 L110 118 Q100 118 100 118 Z"
                fill="url(#cakeRosewater)"
                opacity="0.92"
              />

              {/* Subtle "26" plaque on top tier */}
              <text
                x="180"
                y="156"
                textAnchor="middle"
                fontFamily="Georgia, serif"
                fontStyle="italic"
                fontSize="18"
                fill="#6B2737"
              >
                26
              </text>

              {/* Bottom Tier */}
              <rect
                x="68"
                y="170"
                width="224"
                height="62"
                rx="12"
                fill="url(#cakeCream)"
                stroke="#C59B27"
                strokeWidth="1.3"
              />
              {/* Deep Merlot ribbon band on bottom tier */}
              <rect
                x="68"
                y="194"
                width="224"
                height="14"
                fill="#6B2737"
                fillOpacity="0.88"
              />
              {/* Antique gold pearls along base */}
              {[84, 108, 132, 156, 180, 204, 228, 252, 276].map((px) => (
                <circle key={px} cx={px} cy="227" r="2.8" fill="#C59B27" fillOpacity="0.8" />
              ))}

              {/* Pedestal Cake Stand */}
              <ellipse cx="180" cy="236" rx="138" ry="10" fill="#F8F4EE" stroke="#C59B27" strokeWidth="1.4" />
              <path d="M164 246 L196 246 L204 266 L156 266 Z" fill="#EFE8DE" stroke="#C59B27" strokeWidth="1.2" />
              <ellipse cx="180" cy="268" rx="48" ry="6" fill="#F8F4EE" stroke="#C59B27" strokeWidth="1.2" />
            </svg>
          </motion.div>

          {/* Celebratory Reveal or Action Button */}
          <div className="mt-5 flex flex-col items-center gap-4">
            {candlesLit ? (
              <motion.button
                type="button"
                onClick={handleBlowCandles}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#C59B27]/70 bg-[#6B2737] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F8F4EE] shadow-[0_12px_30px_rgba(107,39,55,0.22)] transition-all hover:bg-[#541D2A]"
              >
                <Flame className="h-4 w-4 text-[#DFC16B]" />
                <span>Blow Out the Candles</span>
              </motion.button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="flex flex-col items-center gap-4"
              >
                <p className="max-w-lg font-serif text-2xl sm:text-3xl leading-snug text-[#6B2737]">
                  Happy 26th Birthday, my love. May every single wish come true.
                </p>
                <button
                  type="button"
                  onClick={handleRelight}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C59B27]/45 bg-[#F8F4EE] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#645652] transition-colors hover:border-[#6B2737] hover:text-[#6B2737]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Relight Candles</span>
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>

        <footer className="mt-10 flex flex-col items-center gap-3 text-center text-xs tracking-[0.2em] uppercase text-[#645652]/75">
          <span>Made with love for {girlfriendName}&rsquo;s 26th Birthday</span>
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="cursor-pointer text-[10px] tracking-[0.2em] uppercase text-[#645652]/70 underline decoration-[#C59B27]/45 underline-offset-4 transition-colors hover:text-[#6B2737] hover:decoration-[#6B2737]"
            >
              Replay Intro
            </button>
          )}
        </footer>
      </div>
    </section>
  )
}
