import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

/**
 * Luxury call-to-action card at the bottom of the main "26 Reasons" page
 * inviting her to transition smoothly into the dedicated Finale Page.
 */
export default function FinaleTeaser({ girlfriendName, onContinue, onReplayIntro }) {
  return (
    <section className="relative z-10 mx-auto w-full max-w-4xl px-5 pt-10 pb-20 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#C59B27]/50 bg-gradient-to-br from-white/95 via-[#FAF5EF] to-[#F3E6E4]/85 p-8 sm:p-14 text-center shadow-[0_24px_70px_rgba(35,26,24,0.09)] backdrop-blur-xs"
      >
        {/* Inner hairline editorial frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C59B27]/25"
        />

        <div className="relative mx-auto max-w-xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[#6B2737]">
            <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
            ONE LAST SURPRISE
          </span>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#231A18]">
            Ready for your birthday wish?
          </h2>

          <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-[#C59B27]/65 to-transparent" />

          <motion.button
            type="button"
            onClick={onContinue}
            whileHover={{ scale: 1.025, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group relative mt-8 inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#C59B27]/70 bg-[#6B2737] px-8 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-[#F8F4EE] shadow-[0_14px_34px_rgba(107,39,55,0.22)] transition-colors hover:bg-[#541D2A]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#C59B27]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative">Continue to Your Birthday Letter</span>
            <ArrowRight className="relative h-4 w-4 text-[#DFC2C4] transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </div>
      </motion.div>

      <footer className="mt-12 flex flex-col items-center gap-3 text-center text-xs tracking-[0.2em] uppercase text-[#645652]/75">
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
    </section>
  )
}
