import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import { createEditorialPlaceholder } from '../utils/placeholderArtwork'

/**
 * Full-viewport editorial cover Hero Section.
 */
export default function HeroSection({
  girlfriendName,
  subtitle,
  editionLabel,
  heroPhotoUrl,
  heroPhotoPosition = 'object-center',
  heroPhotoCaption,
  onBeginReading,
}) {
  const [imgFailed, setImgFailed] = useState(false)
  const fallbackPhoto = createEditorialPlaceholder({
    label: 'You & Me',
    sublabel: 'Swap with our favorite photo',
    variant: 'hero',
  })

  const displaySrc = heroPhotoUrl && !imgFailed ? heroPhotoUrl : fallbackPhoto

  return (
    <section className="relative z-10 flex min-h-screen flex-col justify-between px-5 pt-16 pb-10 sm:px-8 lg:px-14">
      {/* Subtle Magazine Masthead */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[#C59B27]/35 pb-4 text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#645652]"
      >
        <span>{editionLabel}</span>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-[#231A18]/80">
          <Sparkles className="h-3 w-3 text-[#C59B27]" />
          Chapter Twenty-Six
        </span>
        <span>Liora Archive</span>
      </motion.header>

      {/* Main Split Editorial Layout */}
      <div className="mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Typography & Scroll Cue */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6B2737]/25 bg-[#DFC2C4]/35 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#231A18]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C59B27]" />
            A Love Letter in 26 Notes
          </div>

          <h1 className="font-serif text-4xl leading-[1.08] font-normal tracking-tight text-[#231A18] sm:text-6xl xl:text-[4.25rem]">
            Happy{' '}
            <span className="italic text-[#6B2737] font-medium">26th</span>{' '}
            Birthday,{' '}
            <span className="block mt-1 font-editorial italic font-semibold text-[#231A18]">
              {girlfriendName}
            </span>
          </h1>

          <p className="mt-5 max-w-xl mx-auto lg:mx-0 font-editorial text-xl sm:text-2xl leading-relaxed text-[#645652]">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <motion.button
              type="button"
              onClick={onBeginReading}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#C59B27]/65 bg-[#6B2737] px-7 py-3.5 text-sm font-medium tracking-wide text-[#F8F4EE] shadow-[0_12px_30px_rgba(107,39,55,0.2)] transition-all hover:bg-[#541D2A] hover:shadow-[0_14px_34px_rgba(197,155,39,0.26)]"
            >
              <span>Begin Reading</span>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-4 w-4 text-[#DFC2C4]" />
              </motion.span>
            </motion.button>

            <span className="text-xs uppercase tracking-[0.2em] text-[#645652]/85">
              01 &mdash; 26 Reasons
            </span>
          </div>
        </motion.div>

        {/* Right: Stylized Scrapbook Polaroid / Editorial Photo Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ rotate: 0, scale: 1.015 }}
          className="lg:col-span-5 mx-auto w-full max-w-[340px] sm:max-w-[380px]"
        >
          <div className="relative rounded-sm border border-[#C59B27]/50 bg-white p-3.5 pb-6 shadow-[0_24px_60px_rgba(35,26,24,0.13)] transition-shadow duration-500 hover:shadow-[0_28px_70px_rgba(35,26,24,0.18)]">
            {/* Washi tape scrapbook detail */}
            <div
              aria-hidden="true"
              className="absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2 border border-[#C59B27]/30 bg-[#DFC2C4]/65 backdrop-blur-xs"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE8DE]">
              <img
                src={displaySrc}
                alt={`Hero portrait with ${girlfriendName}`}
                onError={() => setImgFailed(true)}
                className={`h-full w-full object-cover ${heroPhotoPosition} transition-transform duration-700 hover:scale-105`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#C59B27]/35"
              />
            </div>

            <div className="mt-4 flex items-center justify-between px-1">
              <p className="font-editorial italic text-base text-[#231A18]/85">
                {heroPhotoCaption}
              </p>
              <span className="font-serif text-xs tracking-widest text-[#C59B27]">
                No. 26
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Guide */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mx-auto flex w-full max-w-6xl items-center justify-center pt-2"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C59B27]/40 to-transparent" />
        <span className="px-4 text-[10px] uppercase tracking-[0.26em] text-[#645652]/80">
          Scroll to explore
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C59B27]/40 to-transparent" />
      </motion.div>
    </section>
  )
}
