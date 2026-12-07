import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import AmbientParticles from './components/AmbientParticles'
import EnvelopeIntro from './components/EnvelopeIntro'
import FinaleSection from './components/FinaleSection'
import FinaleTeaser from './components/FinaleTeaser'
import HeroSection from './components/HeroSection'
import MusicToggle from './components/MusicToggle'
import OpenWhenSection from './components/OpenWhenSection'
import ReasonModal from './components/ReasonModal'
import ReasonsSection from './components/ReasonsSection'
import { useAmbientAudio } from './utils/useAmbientAudio'

/**
 * ============================================================================
 *  CUSTOMIZE HERE: PERSONAL DETAILS, PHOTOS, MUSIC & CLOSING LETTER
 * ============================================================================
 *  1. Replace `girlfriendName` and `myName` with your names.
 *  2. Your photos live in `/public/photos/` and are linked below.
 *  3. Optionally set `ambientMusicUrl` to your own MP3 file (e.g. "/our-song.mp3").
 *     When left null, a soft royalty-free ambient melody plays automatically.
 */
const SITE_CONFIG = {
  girlfriendName: 'Adebola',
  letterRecipientName: 'Liora',
  myName: 'Rsquare',
  editionLabel: 'Volume 26 · Birthday Issue',
  subtitle: '26 reasons why you are my favorite person.',
  heroPhotoUrl: '/photos/img_4404.jpg',
  heroPhotoPosition: 'object-[30%_85%]',
  heroPhotoCaption: 'My favorite place to be — right next to you.',
  ambientMusicUrl: '/song.mp3', // Place song.mp3 in /public; falls back gracefully to soft ambient melody if absent
  closingLetter: [
    'Happy 26th birthday to the woman who turns ordinary days into my favorite memories. Putting this list together made me realize that twenty-six reasons barely scratches the surface—there are a thousand tiny things you do every week that still make me fall for you all over again.',
    'Thank you for your warmth, your laughter, your fierce heart, and the gentle way you make life feel both exciting and completely safe. Here is to twenty-six: to new adventures, quiet Sunday mornings, big dreams coming true, and every chapter still waiting for us.',
  ],
}

/**
 * ============================================================================
 *  CUSTOMIZE HERE: THE 26 REASONS WHY I LOVE YOU
 * ============================================================================
 *  Edit any `title`, `category`, or `body` text below.
 *  Selected cards and milestones (#01, #13, #26) display your personal photos
 *  from `/public/photos/`.
 */
const REASONS = [
  {
    id: 1,
    number: '01',
    category: 'Your Joy',
    title: 'The unmistakable music of your laugh',
    body: 'Not just your polite laugh, but the unguarded, head-tilted-back laugh that takes over the whole room. The moment I hear it, whatever stress I was carrying vanishes on the spot.',
    featured: true,
    imageUrl: '/photos/img_2579.jpg',
    imagePosition: 'object-[50%_45%]',
    imageCaption: 'Still my favorite sound in the entire world.',
  },
  {
    id: 2,
    number: '02',
    category: 'Kindness',
    title: 'How gently you treat everyone around you',
    body: 'You remember the little things people mention in passing, check in on friends without being asked, and notice the quiet person in the corner. Your kindness isn’t loud for applause—it’s just who you are.',
    imageUrl: '/photos/img_2189.png',
    imagePosition: 'object-[50%_42%]',
    imageCaption: 'Warmth that everyone around you feels.',
  },
  {
    id: 3,
    number: '03',
    category: 'Quiet Moments',
    title: 'How you make distance disappear',
    body: "Even miles apart, a call with you feels like sitting right next to each other. Whether we're talking for hours or just sharing quiet company on the line, you turn every screen into the closest place to home.",
    imageUrl: '/photos/img_4343.jpg',
    imagePosition: 'object-[50%_52%]',
    imageCaption: 'My favorite face to see on every call.',
  },
  {
    id: 4,
    number: '04',
    category: 'Your Drive',
    title: 'The quiet fierceness behind your ambition',
    body: 'Watching you set your mind to something—and then put in the late nights and thoughtful effort to make it real—inspires me more than you probably ever realize.',
    imageUrl: '/photos/img_5275.jpg',
    imagePosition: 'object-[50%_55%]',
    imageCaption: 'Focused, driven, and quietly unstoppable.',
  },
  {
    id: 5,
    number: '05',
    category: 'Everyday Quirks',
    title: "The way your whole face lights up when you're excited",
    body: "Whether you're telling me about a great meal you just had or something small that made your day, that pure, unfiltered excitement in your voice is honestly my favorite thing to witness.",
    imageUrl: '/photos/img_4440.jpg',
    imagePosition: 'object-[50%_50%]',
    imageCaption: 'Pure expression in every story you tell.',
  },
  {
    id: 6,
    number: '06',
    category: 'Presence',
    title: 'How you really, truly listen',
    body: 'When I’m rambling about my day, you don’t just wait for your turn to speak—you ask the exact follow-up question that makes me feel completely seen and understood.',
    imageUrl: '/photos/img_4344.jpg',
    imagePosition: 'object-[50%_42%]',
    imageCaption: 'Always present, always attentive.',
  },
  {
    id: 7,
    number: '07',
    category: 'Connection',
    title: 'How effortlessly we stay in sync',
    body: "Even without being in the same room every day, we always seem to be on the exact same wavelength. One look on a video call or a single text is all it takes for me to know what you're thinking.",
  },
  {
    id: 8,
    number: '08',
    category: 'Style & Grace',
    title: 'The way you light up a room just by walking in',
    body: 'It’s not only how stunning you look—though you still take my breath away—it’s the warmth and effortless poise you carry into every space you enter.',
    imageUrl: '/photos/img_3353.jpg',
    imagePosition: 'object-[50%_30%]',
    imageCaption: 'Radiant in the sunlight, effortless as always.',
  },
  {
    id: 9,
    number: '09',
    category: 'Comfort',
    title: 'How holding your hand resets my whole day',
    body: 'No matter how loud or chaotic the world gets, the second your fingers lace through mine, everything slows down and feels steady again.',
  },
  {
    id: 10,
    number: '10',
    category: 'Curiosity',
    title: 'Your endless curiosity about the little things',
    body: 'Whether we’re debating a random movie plot twist at midnight or you’re explaining a rabbit hole you fell into that afternoon, your mind is endlessly fascinating to me.',
    imageUrl: '/photos/img_2576.jpg',
    imagePosition: 'object-[50%_45%]',
    imageCaption: 'Always thoughtful, always full of wonder.',
  },
  {
    id: 11,
    number: '11',
    category: 'Resilience',
    title: 'The grace with which you handle hard days',
    body: 'You allow yourself to feel things deeply, yet you never lose your softness or your faith in brighter mornings. Your strength never turns you cold.',
    imageUrl: '/photos/img_4439.jpg',
    imagePosition: 'object-[50%_42%]',
    imageCaption: 'Soft heart, steady spirit.',
  },
  {
    id: 12,
    number: '12',
    category: 'Thoughtfulness',
    title: 'How you remember the tiniest details',
    body: 'Weeks after I mention something random in passing, you still bring it up or find a way to surprise me with it. Loving you means feeling genuinely paid attention to, no matter the miles between us.',
  },
  {
    id: 13,
    number: '13',
    category: 'Milestones',
    title: 'Turning every moment together into a core memory',
    body: 'Whether it’s counting down the days until we see each other again or making every second count when we’re finally in the same place, the in-between hours with you always end up being the memories I treasure most.',
    featured: true,
    imageUrl: '/photos/img_4401.jpg',
    imagePosition: 'object-[30%_85%]',
    imageCaption: 'Halfway through the list—and every moment with you feels golden.',
  },
  {
    id: 14,
    number: '14',
    category: 'Support',
    title: 'Being my calmest place from miles away',
    body: 'You celebrate my wins like they’re your own, and on the days I feel overwhelmed, a single conversation with you steadies me every time. You have a way of grounding me no matter where we are.',
    imageUrl: '/photos/img_3147.jpg',
    imagePosition: 'object-[50%_32%]',
    imageCaption: 'My peace, no matter the distance.',
  },
  {
    id: 15,
    number: '15',
    category: 'Playfulness',
    title: 'Your playful spirit & main-character energy',
    body: 'From dramatic storytelling with full hand gestures to spontaneous poses that always make me smile, life with you is never boring for a second.',
    imageUrl: '/photos/img_4452.jpg',
    imagePosition: 'object-[50%_40%]',
    imageCaption: 'Always bringing warmth and playful energy.',
  },
  {
    id: 16,
    number: '16',
    category: 'Warmth',
    title: 'The way you make every place feel like home',
    body: 'Home stopped being an address for me a long time ago. From early throwback memories to today, wherever you are is where my heart settles.',
    imageUrl: '/photos/img_4879.jpg',
    imagePosition: 'object-[50%_28%]',
    imageCaption: 'From 2021 to now—always my favorite face.',
  },
  {
    id: 17,
    number: '17',
    category: 'Honesty',
    title: 'How real and grounded you are',
    body: 'You don’t pretend, you don’t play games, and you always keep me honest—in the kindest, most loving way possible. I trust you with my whole heart.',
    imageUrl: '/photos/img_3927.jpg',
    imagePosition: 'object-[50%_42%]',
    imageCaption: 'Poised, genuine, and completely yourself.',
  },
  {
    id: 18,
    number: '18',
    category: 'Playfulness',
    title: 'How playful and competitive you get with me',
    body: "That sudden laser focus whenever we're teasing each other or turning anything into a mini challenge—paired with your proud grin when you know you've won—is endlessly entertaining.",
    imageUrl: '/photos/img_2578.jpg',
    imagePosition: 'object-[50%_45%]',
    imageCaption: 'Still laughing at this face.',
  },
  {
    id: 19,
    number: '19',
    category: 'Affection',
    title: 'That unforgettable night two months ago',
    body: 'Being with you in person and sharing the best night we’ve ever had together is a memory I still replay constantly. Every second felt effortless, and it reminded me just how worth it every mile between us truly is.',
  },
  {
    id: 20,
    number: '20',
    category: 'Growth',
    title: 'Who I become when I am loved by you',
    body: 'Being with you makes me want to be more patient, more present, and more courageous. You bring out the absolute best version of me without ever asking me to change.',
  },
  {
    id: 21,
    number: '21',
    category: 'Everyday Quirks',
    title: 'The twenty-seven voice notes & playlists you curate',
    body: 'How you send songs that remind you of us or leave wandering voice notes while walking—each one feels like opening a little gift in the middle of my workday.',
  },
  {
    id: 22,
    number: '22',
    category: 'Beauty',
    title: 'The way your eyes glow when you glance back',
    body: 'Right before you smile, your eyes give everything away. Catching that quiet, warm look over your shoulder is a sight I will never get tired of.',
    imageUrl: '/photos/img_4446.jpg',
    imagePosition: 'object-[50%_42%]',
    imageCaption: 'That look that still steals my breath.',
  },
  {
    id: 23,
    number: '23',
    category: 'Loyalty',
    title: 'How fiercely you show up for the people you love',
    body: 'When someone you care about needs you, distance never stops you from being right there with encouragement, patience, and genuine care. Knowing you’re in my corner means everything to me.',
    imageUrl: '/photos/img_4365.jpg',
    imagePosition: 'object-[50%_35%]',
    imageCaption: 'Warmth, loyalty, and heart.',
  },
  {
    id: 24,
    number: '24',
    category: 'Quiet Moments',
    title: 'Late-night talks when the whole city is asleep',
    body: 'Those 1 a.m. conversations about our wildest dreams, childhood stories, and the life we’re building—where time disappears until we finally fall asleep.',
    imageUrl: '/photos/img_1709.jpg',
    imagePosition: 'object-[50%_30%]',
    imageCaption: 'Evening glow and effortless style.',
  },
  {
    id: 25,
    number: '25',
    category: 'Perspective',
    title: 'How you find magic in small, overlooked moments',
    body: 'A pretty sunset, a stray cat on the sidewalk, the smell of rain—you notice beauty everywhere, and being with you has taught me to slow down and see it too.',
    imageUrl: '/photos/img_2278.jpg',
    imagePosition: 'object-[50%_35%]',
    imageCaption: 'Golden sunlight suits you.',
  },
  {
    id: 26,
    number: '26',
    category: 'Our Future',
    title: 'Everything still waiting for us ahead',
    body: 'As much as I adore every memory behind us, my favorite reason of all is getting to watch you step into 26—and knowing I get to keep discovering new reasons to love you for decades to come.',
    featured: true,
    imageUrl: '/photos/img_4403.jpg',
    imagePosition: 'object-[30%_85%]',
    imageCaption: 'Happy 26th Birthday—here is to all our tomorrows.',
  },
]

export default function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [activeView, setActiveView] = useState('main') // 'main' | 'finale'
  const [selectedReason, setSelectedReason] = useState(null)
  const [heartedIds, setHeartedIds] = useState([1, 13, 26])

  const { audioRef, isPlaying, togglePlay, startWithFadeIn, handleAudioError } =
    useAmbientAudio(SITE_CONFIG.ambientMusicUrl)

  const selectedIndex = useMemo(
    () => (selectedReason ? REASONS.findIndex((r) => r.id === selectedReason.id) : -1),
    [selectedReason],
  )

  const handleBeginReading = () => {
    const el = document.getElementById('reasons-section')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleToggleHeart = (id) => {
    setHeartedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleGoToFinale = () => {
    setSelectedReason(null)
    setActiveView('finale')
  }

  const handleBackToReasons = () => {
    setActiveView('main')
  }

  const handleReplayIntro = () => {
    setSelectedReason(null)
    setActiveView('main')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setShowIntro(true)
  }

  return (
    <div className="paper-grain relative min-h-screen bg-[#F8F4EE] text-[#231A18] overflow-x-hidden">
      {/* Interactive Opening Envelope Intro Gate */}
      <AnimatePresence>
        {showIntro && (
          <EnvelopeIntro
            girlfriendName={SITE_CONFIG.girlfriendName}
            myName={SITE_CONFIG.myName}
            onOpenGift={() => startWithFadeIn(0.3, 2000)}
            onFinished={() => setShowIntro(false)}
          />
        )}
      </AnimatePresence>

      {/* Subtle floating ambient petals & golden particles */}
      <AmbientParticles />

      {/* Floating Ambient Music Toggle (stays mounted across view transitions) */}
      <MusicToggle
        audioRef={audioRef}
        isPlaying={isPlaying}
        onTogglePlay={togglePlay}
        onAudioError={handleAudioError}
      />

      {/* Smooth View Switcher without hard reload (keeps audio playing seamlessly) */}
      <AnimatePresence
        mode="wait"
        onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}
      >
        {activeView === 'main' ? (
          <motion.main
            key="main-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroSection
              girlfriendName={SITE_CONFIG.girlfriendName}
              subtitle={SITE_CONFIG.subtitle}
              editionLabel={SITE_CONFIG.editionLabel}
              heroPhotoUrl={SITE_CONFIG.heroPhotoUrl}
              heroPhotoPosition={SITE_CONFIG.heroPhotoPosition}
              heroPhotoCaption={SITE_CONFIG.heroPhotoCaption}
              onBeginReading={handleBeginReading}
            />

            {/* 2. Interactive "26 Reasons" Grid & Deck */}
            <ReasonsSection
              reasons={REASONS}
              heartedIds={heartedIds}
              onToggleHeart={handleToggleHeart}
              onSelectReason={setSelectedReason}
            />

            {/* 3. Interactive "Open When..." Envelopes */}
            <OpenWhenSection myName={SITE_CONFIG.myName} />

            {/* 4. Call-to-Action Card leading to Dedicated Finale Page */}
            <FinaleTeaser
              girlfriendName={SITE_CONFIG.girlfriendName}
              onContinue={handleGoToFinale}
              onReplayIntro={handleReplayIntro}
            />
          </motion.main>
        ) : (
          <motion.main
            key="finale-view"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <FinaleSection
              girlfriendName={SITE_CONFIG.girlfriendName}
              letterRecipientName={SITE_CONFIG.letterRecipientName}
              myName={SITE_CONFIG.myName}
              closingLetter={SITE_CONFIG.closingLetter}
              onBackToReasons={handleBackToReasons}
              onReplayIntro={handleReplayIntro}
            />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Spotlight Modal for Grid Cards */}
      <ReasonModal
        reason={selectedReason}
        isHearted={selectedReason ? heartedIds.includes(selectedReason.id) : false}
        onToggleHeart={handleToggleHeart}
        onClose={() => setSelectedReason(null)}
        hasPrev={selectedIndex > 0}
        hasNext={selectedIndex >= 0 && selectedIndex < REASONS.length - 1}
        onPrev={() => {
          if (selectedIndex > 0) setSelectedReason(REASONS[selectedIndex - 1])
        }}
        onNext={() => {
          if (selectedIndex < REASONS.length - 1) setSelectedReason(REASONS[selectedIndex + 1])
        }}
      />
    </div>
  )
}
