import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Layers,
  LayoutGrid,
  Sparkles,
} from 'lucide-react'
import { createEditorialPlaceholder } from '../utils/placeholderArtwork'

function MilestonePhoto({
  imageUrl,
  imagePosition = 'object-center',
  caption,
  number,
  id,
  className = '',
}) {
  const [failed, setFailed] = useState(false)
  const fallback = createEditorialPlaceholder({
    label: `Memory #${number}`,
    sublabel: caption || 'Replace with a favorite photo',
    variant: `milestone${id}`,
  })

  return (
    <div
      className={`overflow-hidden rounded-xl border border-[#C59B27]/35 bg-[#EFE8DE] p-1.5 ${className}`}
    >
      <div className="aspect-[4/5] w-full overflow-hidden rounded-lg">
        <img
          src={!failed ? imageUrl : fallback}
          alt={caption || `Milestone ${number}`}
          onError={() => setFailed(true)}
          loading="lazy"
          className={`h-full w-full object-cover ${imagePosition} transition-transform duration-700 group-hover:scale-[1.03]`}
        />
      </div>
      {caption && (
        <p className="mt-1.5 px-1 text-center font-editorial italic text-xs text-[#645652]">
          {caption}
        </p>
      )}
    </div>
  )
}

/**
 * Interactive "26 Reasons" section with Editorial Bento Grid & Swipeable Card Deck views.
 */
export default function ReasonsSection({
  reasons,
  heartedIds,
  onToggleHeart,
  onSelectReason,
}) {
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'deck'
  const [deckIndex, setDeckIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const currentReason = reasons[deckIndex]

  const goNext = () => {
    if (deckIndex < reasons.length - 1) {
      setDirection(1)
      setDeckIndex((i) => i + 1)
    }
  }

  const goPrev = () => {
    if (deckIndex > 0) {
      setDirection(-1)
      setDeckIndex((i) => i - 1)
    }
  }

  useEffect(() => {
    if (viewMode !== 'deck') return
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  })

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -60 || info.velocity.x < -400) {
      goNext()
    } else if (info.offset.x > 60 || info.velocity.x > 400) {
      goPrev()
    }
  }

  return (
    <section
      id="reasons-section"
      className="relative z-10 mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:px-14"
    >
      {/* Section Header & View Mode Switcher */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center justify-between gap-6 border-b border-[#C59B27]/35 pb-8 md:flex-row md:items-end"
      >
        <div className="text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#6B2737]">
            <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
            The Collection
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#231A18]">
            Twenty-Six Reasons
          </h2>
          <p className="mt-2 max-w-md text-sm sm:text-base text-[#645652]">
            Every little detail, quiet habit, and unforgettable moment that makes you,{' '}
            <span className="italic font-editorial text-lg text-[#6B2737]">you</span>.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          {/* Loved counter pill */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC2C4] bg-white/70 px-3.5 py-1.5 text-xs text-[#645652]">
            <Heart className="h-3.5 w-3.5 fill-[#6B2737] text-[#6B2737]" />
            <span>
              <strong className="font-medium text-[#231A18]">{heartedIds.length}</strong> / 26 loved
            </span>
          </div>

          {/* Grid vs Deck Segmented Toggle */}
          <div
            role="tablist"
            aria-label="Choose view mode"
            className="inline-flex rounded-full border border-[#C59B27]/40 bg-white/80 p-1 shadow-xs backdrop-blur-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                viewMode === 'grid'
                  ? 'bg-[#6B2737] text-[#F8F4EE] shadow-sm'
                  : 'text-[#645652] hover:text-[#231A18]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Editorial Grid</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'deck'}
              onClick={() => setViewMode('deck')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                viewMode === 'deck'
                  ? 'bg-[#6B2737] text-[#F8F4EE] shadow-sm'
                  : 'text-[#645652] hover:text-[#231A18]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Card Deck</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* View Content */}
      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div
            key="grid-view"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {reasons.map((reason, idx) => {
              const isMilestone = Boolean(reason.featured)
              const hasPhoto = Boolean(reason.imageUrl)
              const isHearted = heartedIds.includes(reason.id)

              return (
                <motion.article
                  key={reason.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.55,
                    delay: Math.min((idx % 6) * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  onClick={() => onSelectReason(reason)}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border bg-white/80 p-6 sm:p-7 backdrop-blur-xs transition-all duration-300 hover:bg-white hover:shadow-[0_20px_45px_rgba(35,26,24,0.09)] ${
                    isMilestone
                      ? 'md:col-span-2 border-[#C59B27]/50 bg-gradient-to-br from-white/95 to-[#F6ECEA]/90'
                      : hasPhoto
                      ? 'border-[#C59B27]/35 bg-gradient-to-b from-white/90 to-[#F7F0EC]/80'
                      : 'border-[#C59B27]/25 hover:border-[#C59B27]/65'
                  }`}
                >
                  <div
                    className={
                      isMilestone && hasPhoto
                        ? 'grid grid-cols-1 items-center gap-6 md:grid-cols-12'
                        : 'flex flex-col'
                    }
                  >
                    <div className={isMilestone && hasPhoto ? 'md:col-span-7' : ''}>
                      {/* Top row: stylized number & category */}
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-serif text-4xl sm:text-5xl font-normal italic leading-none text-[#C59B27]/85 transition-colors group-hover:text-[#C59B27]">
                          {reason.number}
                        </span>

                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-[#DFC2C4]/40 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B2737]">
                            {reason.category}
                          </span>
                          <button
                            type="button"
                            aria-label={isHearted ? 'Remove heart' : 'Heart this reason'}
                            onClick={(e) => {
                              e.stopPropagation()
                              onToggleHeart(reason.id)
                            }}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-transparent transition-colors hover:border-[#DFC2C4] hover:bg-[#DFC2C4]/30"
                          >
                            <Heart
                              className={`h-3.5 w-3.5 transition-all ${
                                isHearted
                                  ? 'scale-110 fill-[#6B2737] text-[#6B2737]'
                                  : 'text-[#645652]/55 group-hover:text-[#6B2737]'
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <h3 className="mt-5 font-serif text-xl sm:text-2xl leading-snug text-[#231A18]">
                        {reason.title}
                      </h3>

                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#645652]">
                        {reason.body}
                      </p>
                    </div>

                    {hasPhoto && (
                      <MilestonePhoto
                        imageUrl={reason.imageUrl}
                        imagePosition={reason.imagePosition}
                        caption={reason.imageCaption}
                        number={reason.number}
                        id={reason.id}
                        className={
                          isMilestone ? 'md:col-span-5 mt-0' : 'mt-5 mx-auto w-full max-w-[260px]'
                        }
                      />
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#C59B27]/20 pt-3.5 text-[11px] uppercase tracking-[0.16em] text-[#645652]/80">
                    <span>{isMilestone ? 'Milestone Note' : 'Click to spotlight'}</span>
                    <span className="text-[#6B2737] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Open &rarr;
                    </span>
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        ) : (
          <motion.div
            key="deck-view"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-10 flex flex-col items-center"
          >
            {/* Interactive Card Stack */}
            <div className="relative mx-auto w-full max-w-xl py-4">
              {/* Background stacked illusion cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-7 bottom-1 -rotate-2 rounded-3xl border border-[#C59B27]/30 bg-[#EFE8DE]/85"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-5 bottom-2 rotate-1 rounded-3xl border border-[#C59B27]/35 bg-white/85"
              />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentReason.id}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    x: direction > 0 ? 70 : -70,
                    rotate: direction > 0 ? 2 : -2,
                  }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{
                    opacity: 0,
                    x: direction > 0 ? -70 : 70,
                    rotate: direction > 0 ? -2 : 2,
                  }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={handleDragEnd}
                  className="group relative cursor-grab active:cursor-grabbing rounded-3xl border border-[#C59B27]/50 bg-[#F8F4EE] p-7 sm:p-10 shadow-[0_24px_65px_rgba(35,26,24,0.13)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-5xl sm:text-6xl font-normal italic leading-none text-[#C59B27]">
                        {currentReason.number}
                      </span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#645652]">
                        of 26
                      </span>
                    </div>

                    <span className="rounded-full bg-[#DFC2C4]/45 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B2737]">
                      {currentReason.category}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl sm:text-3xl leading-snug text-[#231A18]">
                    {currentReason.title}
                  </h3>

                  {currentReason.imageUrl && (
                    <MilestonePhoto
                      imageUrl={currentReason.imageUrl}
                      imagePosition={currentReason.imagePosition}
                      caption={currentReason.imageCaption}
                      number={currentReason.number}
                      id={currentReason.id}
                      className="mt-5 mx-auto max-w-[260px]"
                    />
                  )}

                  <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#645652]">
                    {currentReason.body}
                  </p>

                  <div className="mt-8 flex items-center justify-between border-t border-[#C59B27]/25 pt-5">
                    <button
                      type="button"
                      onClick={() => onToggleHeart(currentReason.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all ${
                        heartedIds.includes(currentReason.id)
                          ? 'border-[#6B2737] bg-[#6B2737] text-[#F8F4EE]'
                          : 'border-[#C59B27]/40 bg-white/80 text-[#645652] hover:border-[#6B2737]/50 hover:text-[#6B2737]'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          heartedIds.includes(currentReason.id)
                            ? 'fill-[#DFC2C4] text-[#DFC2C4]'
                            : ''
                        }`}
                      />
                      <span>
                        {heartedIds.includes(currentReason.id) ? 'Loved' : 'Love This'}
                      </span>
                    </button>

                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#645652]/80">
                      Swipe or click arrows
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Deck Controls */}
            <div className="mt-6 flex items-center gap-5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={goPrev}
                disabled={deckIndex === 0}
                aria-label="Previous card"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/45 bg-white/85 text-[#231A18] shadow-xs transition-colors hover:border-[#6B2737] hover:text-[#6B2737] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              <div className="flex flex-col items-center gap-2">
                <span className="font-serif text-base text-[#231A18]">
                  {currentReason.number}{' '}
                  <span className="text-xs font-sans text-[#645652]">/ 26</span>
                </span>
                <div className="h-1.5 w-40 sm:w-56 overflow-hidden rounded-full bg-[#DFC2C4]/50">
                  <motion.div
                    animate={{ width: `${((deckIndex + 1) / reasons.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#6B2737] to-[#C59B27]"
                  />
                </div>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={goNext}
                disabled={deckIndex === reasons.length - 1}
                aria-label="Next card"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C59B27]/45 bg-white/85 text-[#231A18] shadow-xs transition-colors hover:border-[#6B2737] hover:text-[#6B2737] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Compact number jump pills */}
            <div className="mt-6 flex max-w-xl flex-wrap justify-center gap-1.5">
              {reasons.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setDirection(i > deckIndex ? 1 : -1)
                    setDeckIndex(i)
                  }}
                  aria-label={`Jump to reason ${r.number}`}
                  className={`h-7 w-7 cursor-pointer rounded-full text-[11px] font-medium transition-all ${
                    i === deckIndex
                      ? 'bg-[#6B2737] text-[#F8F4EE] shadow-xs'
                      : heartedIds.includes(r.id)
                      ? 'bg-[#DFC2C4]/55 text-[#6B2737] hover:bg-[#DFC2C4]/85'
                      : 'bg-white/65 text-[#645652] hover:bg-white'
                  }`}
                >
                  {r.id}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
