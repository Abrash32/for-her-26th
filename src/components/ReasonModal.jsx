import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react'
import { createEditorialPlaceholder } from '../utils/placeholderArtwork'

/**
 * Focused spotlight modal for reading a single reason with a heart reaction animation.
 */
export default function ReasonModal({
  reason,
  isHearted,
  onToggleHeart,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) {
  const [burstHearts, setBurstHearts] = useState([])
  const [failedImageUrl, setFailedImageUrl] = useState(null)
  const imgFailed = Boolean(reason?.imageUrl && failedImageUrl === reason.imageUrl)

  useEffect(() => {
    if (!reason) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext) onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [reason, onClose, onPrev, onNext, hasPrev, hasNext])

  const handleHeartClick = () => {
    const willHeart = !isHearted
    onToggleHeart(reason.id)
    if (willHeart) {
      const batchId = Date.now()
      const particles = Array.from({ length: 8 }, (_, idx) => ({
        id: `${batchId}-${idx}`,
        x: (idx - 3.5) * 16 + (idx % 2 === 0 ? 5 : -5),
        y: -45 - (idx % 3) * 20,
        rotate: (idx % 2 === 0 ? 1 : -1) * (12 + idx * 4),
        scale: 0.75 + (idx % 3) * 0.2,
      }))
      setBurstHearts(particles)
      setTimeout(() => setBurstHearts([]), 900)
    }
  }

  const fallbackImg = reason?.imageUrl
    ? createEditorialPlaceholder({
        label: `Milestone #${reason.number}`,
        sublabel: reason.imageCaption || 'Add your favorite photo here',
        variant: `milestone${reason.id}`,
      })
    : null

  return (
    <AnimatePresence>
      {reason && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231A18]/50 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-reason-title"
        >
          <motion.div
            key={reason.id}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C59B27]/50 bg-[#F8F4EE] shadow-[0_32px_90px_rgba(35,26,24,0.32)]"
          >
            {/* Top accent gradient */}
            <div className="h-1 w-full bg-gradient-to-r from-[#6B2737] via-[#C59B27] to-[#DFC2C4]" />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close spotlight"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/35 bg-[#F8F4EE]/95 text-[#231A18] transition-colors hover:border-[#6B2737] hover:bg-[#DFC2C4]/35"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-serif text-4xl sm:text-5xl font-normal italic text-[#C59B27]">
                  {reason.number}
                </span>
                <span className="h-5 w-px bg-[#C59B27]/40" />
                <span className="rounded-full bg-[#DFC2C4]/45 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#6B2737]">
                  {reason.category}
                </span>
              </div>

              <div
                className={
                  reason.imageUrl
                    ? 'mt-4 grid grid-cols-1 items-start gap-6 sm:grid-cols-12'
                    : ''
                }
              >
                <div className={reason.imageUrl ? 'sm:col-span-7' : ''}>
                  <h3
                    id="modal-reason-title"
                    className="mt-1 font-serif text-2xl sm:text-3xl leading-snug text-[#231A18]"
                  >
                    {reason.title}
                  </h3>

                  <p className="mt-4 font-sans text-base sm:text-[17px] leading-relaxed text-[#231A18]/85">
                    {reason.body}
                  </p>
                </div>

                {reason.imageUrl && (
                  <div className="sm:col-span-5 mx-auto w-full max-w-[260px] overflow-hidden rounded-xl border border-[#C59B27]/35 bg-[#EFE8DE] p-2">
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-lg">
                      <img
                        src={!imgFailed ? reason.imageUrl : fallbackImg}
                        alt={reason.imageCaption || reason.title}
                        onError={() => setFailedImageUrl(reason.imageUrl)}
                        className={`h-full w-full object-cover ${reason.imagePosition || 'object-center'}`}
                      />
                    </div>
                    {reason.imageCaption && (
                      <p className="mt-2 px-1 text-center font-editorial italic text-xs text-[#645652]">
                        {reason.imageCaption}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Footer: Heart reaction + Prev/Next */}
              <div className="mt-8 flex items-center justify-between border-t border-[#C59B27]/25 pt-5">
                <div className="relative">
                  <motion.button
                    type="button"
                    onClick={handleHeartClick}
                    whileTap={{ scale: 0.9 }}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-all ${
                      isHearted
                        ? 'border-[#6B2737] bg-[#6B2737] text-[#F8F4EE]'
                        : 'border-[#C59B27]/40 bg-white/75 text-[#645652] hover:border-[#6B2737]/50 hover:text-[#6B2737]'
                    }`}
                  >
                    <motion.span
                      animate={isHearted ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                      transition={{ duration: 0.35 }}
                    >
                      <Heart
                        className={`h-4 w-4 transition-colors ${
                          isHearted ? 'fill-[#DFC2C4] text-[#DFC2C4]' : 'text-[#645652]'
                        }`}
                      />
                    </motion.span>
                    <span>{isHearted ? 'Loved' : 'Love This'}</span>
                  </motion.button>

                  {/* Floating heart burst particles */}
                  <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2">
                    {burstHearts.map((heart) => (
                      <motion.span
                        key={heart.id}
                        initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                        animate={{
                          opacity: 0,
                          x: heart.x,
                          y: heart.y,
                          scale: heart.scale,
                          rotate: heart.rotate,
                        }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        className="absolute"
                      >
                        <Heart className="h-3.5 w-3.5 fill-[#6B2737] text-[#C59B27]" />
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrev}
                    disabled={!hasPrev}
                    aria-label="Previous reason"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/40 bg-white/80 text-[#231A18] transition-colors hover:border-[#6B2737] hover:text-[#6B2737] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    disabled={!hasNext}
                    aria-label="Next reason"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/40 bg-white/80 text-[#231A18] transition-colors hover:border-[#6B2737] hover:text-[#6B2737] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
