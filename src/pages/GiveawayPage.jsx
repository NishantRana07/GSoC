import { useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flame,
  Gift,
  Mail,
  PartyPopper,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trophy,
} from 'lucide-react'

const GOOGLE_FORM_URL = 'https://forms.gle/shTpoELrz55SzZGx6'

function fireGiveawayConfetti() {
  confetti({
    particleCount: 90,
    spread: 75,
    origin: { y: 0.55 },
    colors: ['#fbbf24', '#34d399', '#f472b6', '#38bdf8', '#a78bfa'],
  })
  setTimeout(() => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.65 },
      colors: ['#fbbf24', '#34d399', '#f472b6'],
    })
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.65 },
      colors: ['#fbbf24', '#38bdf8', '#a78bfa'],
    })
  }, 180)
}

export default function GiveawayPage({ onNavigateHome }) {
  const [giftOpened, setGiftOpened] = useState(false)
  const [receiptPrinted, setReceiptPrinted] = useState(false)
  const [ticketId, setTicketId] = useState('')

  // Interactive 3D tilt & drag-to-orbit state
  const [tilt, setTilt] = useState({ rx: 4, ry: -7 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0, rx: 4, ry: -7 })

  const handleUnwrapGift = () => {
    if (giftOpened) return
    fireGiveawayConfetti()
    setGiftOpened(true)
  }

  const handleClaimAndPrint = () => {
    const code = `EC-XYZ-${Math.floor(1000 + Math.random() * 9000)}`
    setTicketId(code)
    setReceiptPrinted(true)
    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#fbbf24', '#34d399', '#ffffff'],
    })
    window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer')
  }

  const handlePointerDown = (e) => {
    if (e.target.closest('button, a')) return
    setIsDragging(true)
    dragStart.current = { x: e.clientX, y: e.clientY, rx: tilt.rx, ry: tilt.ry }
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    const dx = e.clientX - dragStart.current.x
    const dy = e.clientY - dragStart.current.y
    setTilt({
      rx: Math.max(-22, Math.min(22, dragStart.current.rx - dy * 0.15)),
      ry: Math.max(-32, Math.min(32, dragStart.current.ry + dx * 0.18)),
    })
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[#090d1a] text-white select-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Ambient Stage Glow & Subtle Graffiti Watermarks */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-gradient-to-r from-amber-500/15 via-pink-500/10 to-emerald-500/15 blur-[130px]" />
        <div
          style={{ fontFamily: "'Permanent Marker', cursive" }}
          className="hidden lg:block absolute top-28 left-8 -rotate-12 text-5xl text-pink-400/15 tracking-wider"
        >
          2026 OUT!
        </div>
        <div
          style={{ fontFamily: "'Permanent Marker', cursive" }}
          className="hidden lg:block absolute top-36 right-8 rotate-12 text-5xl text-amber-300/15 tracking-wider"
        >
          HELLO 2027
        </div>
        <div
          style={{ fontFamily: "'Permanent Marker', cursive" }}
          className="hidden lg:block absolute bottom-16 left-10 rotate-6 text-4xl text-emerald-300/15"
        >
          FREE .XYZ
        </div>
      </div>

      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#090d1a]/90 backdrop-blur-md border-b border-white/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-amber-300 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to GSoC Haven
          </button>

          <div className="flex items-center gap-2.5">
            {giftOpened && (
              <button
                type="button"
                onClick={() => setTilt({ rx: 4, ry: -7 })}
                title="Reset 3D Angle"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-white/20 transition cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset 3D View
              </button>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-amber-400 text-slate-950 shadow-[0_0_20px_rgba(251,191,36,0.4)]">
              <Flame className="w-3.5 h-3.5 fill-slate-950" />
              FIRST 350–400 ONLY
            </span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        {/* High-Energy Year-End Graffiti Hero */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative text-center max-w-3xl mx-auto mb-10"
        >
          <span
            style={{ fontFamily: "'Permanent Marker', cursive" }}
            className="hidden sm:inline-block absolute -left-2 top-2 -rotate-12 px-3 py-1 rounded-lg bg-pink-500 text-white text-xs tracking-wide shadow-[4px_4px_0_#020617] border-2 border-white/80"
          >
            BYE 2026!
          </span>
          <span
            style={{ fontFamily: "'Permanent Marker', cursive" }}
            className="hidden sm:inline-block absolute -right-2 top-4 rotate-12 px-3 py-1 rounded-lg bg-cyan-400 text-slate-950 text-xs tracking-wide shadow-[4px_4px_0_#020617] border-2 border-white/80"
          >
            2027 DROP!
          </span>

          <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 border border-amber-300/60 px-4 py-1.5 text-xs sm:text-sm font-bold text-amber-300 mb-4 shadow-sm">
            <PartyPopper className="w-4 h-4 text-amber-300" />
            ELITE CODERS YEAR-END BASH • THANKS FOR YOUR SUPPORT!
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl text-white leading-[1.06]">
            Year-End{' '}
            <span
              style={{ fontFamily: "'Permanent Marker', cursive" }}
              className="inline-block -rotate-2 px-2 text-amber-300 drop-shadow-[0_4px_14px_rgba(251,191,36,0.45)]"
            >
              MEGA GIVEAWAY
            </span>
          </h1>

          <div
            style={{ fontFamily: "'Permanent Marker', cursive" }}
            className="mt-2 text-xl sm:text-2xl text-emerald-300 tracking-wide rotate-1"
          >
            ★ FREE $15 .XYZ DOMAINS ★
          </div>

          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl mx-auto leading-relaxed">
            Closing out <strong className="text-white">2026</strong> with a bang!{' '}
            <strong className="text-white">Elite Coders</strong> is dropping{' '}
            <strong className="text-amber-300">
              1-Year FREE .xyz Domain Coupons
            </strong>{' '}
            for the first 350–400 people. Claim yours today!
          </p>

          {/* High-Contrast Info Pills */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/90 border border-emerald-400/70 px-3.5 py-1.5 text-xs font-bold text-emerald-200">
              <Trophy className="w-3.5 h-3.5 text-emerald-300" />
              $15.00 → $0.00 FREE (1 Year)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-950/90 border border-pink-400/70 px-3.5 py-1.5 text-xs font-bold text-pink-200">
              <Sparkles className="w-3.5 h-3.5 text-pink-300" />
              2026 → 2027 Year-End Special
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-950/90 border border-amber-400/70 px-3.5 py-1.5 text-xs font-bold text-amber-200">
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              Mailed in 2 Hours • Redeem Today
            </span>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {!giftOpened ? (
            /* Step 0: Framer-Motion 3D Mystery Gift Box */
            <motion.div
              key="gift-box"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.35, rotate: 6 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="mx-auto max-w-lg py-6 text-center"
            >
              <motion.button
                type="button"
                onClick={handleUnwrapGift}
                whileHover={{ scale: 1.06, rotate: -1.5 }}
                whileTap={{ scale: 0.94 }}
                className="group relative mx-auto flex flex-col items-center justify-center w-64 h-64 sm:w-72 sm:h-72 rounded-[36px] bg-slate-900 border-2 border-amber-400/80 shadow-[0_25px_70px_rgba(251,191,36,0.3)] cursor-pointer"
              >
                <div className="pointer-events-none absolute -inset-3 rounded-[42px] bg-gradient-to-r from-amber-400/25 via-pink-500/25 to-emerald-400/25 blur-xl" />

                <div className="relative z-10 flex flex-col items-center">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                    className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-400 to-orange-500 p-1 shadow-[0_14px_30px_rgba(251,191,36,0.45)]"
                  >
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 bg-rose-600" />
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 bg-rose-600" />
                    <div className="relative z-10 w-full h-full flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-amber-200 flex items-center justify-center shadow-lg">
                        <Gift className="w-6 h-6 text-amber-300" />
                      </div>
                    </div>
                  </motion.div>

                  <div
                    style={{ fontFamily: "'Permanent Marker', cursive" }}
                    className="mt-5 text-lg sm:text-xl text-amber-300 tracking-wide"
                  >
                    TAP TO UNWRAP GIFT!
                  </div>
                  <span className="mt-1 text-xs font-medium text-slate-200">
                    Elite Coders Year-End Surprise Inside
                  </span>
                </div>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="atm-stage"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            >
              {/* Winner Reveal Banner */}
              <div className="mx-auto max-w-2xl mb-6 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 p-[2px] shadow-[0_0_35px_rgba(251,191,36,0.3)]">
                <div className="rounded-[14px] bg-slate-950 px-5 py-4 text-center">
                  <div
                    style={{ fontFamily: "'Permanent Marker', cursive" }}
                    className="text-xl sm:text-2xl text-amber-300 tracking-wide"
                  >
                    🎉 BOOM! YOU WON A $15 .XYZ DOMAIN FROM ELITE CODERS! 🎉
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1">
                    Complete the mandatory form below with{' '}
                    <strong className="text-white">new credentials</strong> to
                    claim your free 1-year domain!
                  </p>
                </div>
              </div>

              {/* 3D Prize-Drop ATM Stage */}
              <div
                className="relative mx-auto max-w-2xl py-4 cursor-grab active:cursor-grabbing"
                style={{ perspective: '1400px' }}
                onPointerDown={handlePointerDown}
              >
                {/* Floating 3D Golden Prize Coin */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="hidden md:flex absolute -right-12 top-12 z-20 w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-500 p-1 shadow-[0_20px_50px_rgba(251,191,36,0.45)]"
                  style={{
                    transform: `rotateX(${tilt.rx * -1.2}deg) rotateY(${tilt.ry * 1.4}deg) translateZ(68px)`,
                  }}
                >
                  <div className="w-full h-full rounded-full bg-slate-950 border-2 border-amber-200 flex flex-col items-center justify-center">
                    <Gift className="w-4 h-4 text-amber-300 mb-0.5" />
                    <span className="font-mono text-sm font-extrabold text-white">
                      .xyz
                    </span>
                    <span className="font-mono text-[9px] font-bold text-emerald-300">
                      $15 FREE
                    </span>
                  </div>
                </motion.div>

                {/* 3D Extruded Cabinet */}
                <div
                  className="relative mx-auto transition-transform duration-150 ease-out"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-3 bottom-3 right-0 w-14 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 border border-amber-400/30 rounded-r-xl"
                    style={{
                      transformOrigin: 'right center',
                      transform: 'rotateY(90deg)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-3 bottom-3 left-0 w-14 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 border border-amber-400/30 rounded-l-xl"
                    style={{
                      transformOrigin: 'left center',
                      transform: 'rotateY(-90deg)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute top-0 left-3 right-3 h-14 bg-gradient-to-r from-slate-700 via-slate-800 to-slate-700 border border-amber-300/40 rounded-t-xl"
                    style={{
                      transformOrigin: 'top center',
                      transform: 'rotateX(90deg)',
                    }}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute -bottom-8 left-8 right-8 h-10 rounded-full bg-amber-500/20 blur-2xl"
                    style={{ transform: 'translateZ(-40px)' }}
                  />

                  {/* Front Prize Machine Faceplate */}
                  <div
                    className="relative rounded-[32px] bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 p-4 sm:p-6 border-2 border-amber-400/60 shadow-[0_30px_70px_rgba(0,0,0,0.75)]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Street-Art Sticker */}
                    <div
                      style={{
                        fontFamily: "'Permanent Marker', cursive",
                        transform: 'translateZ(34px) rotate(-8deg)',
                      }}
                      className="hidden sm:block absolute -left-5 -top-4 z-30 px-3 py-1 rounded-lg bg-amber-300 text-slate-950 text-xs border-2 border-slate-950 shadow-[4px_4px_0_#ec4899]"
                    >
                      100% FREE!
                    </div>

                    {/* Protruding Marquee */}
                    <div
                      className="rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 p-[2px] mb-5 shadow-[0_12px_28px_rgba(251,191,36,0.25)]"
                      style={{ transform: 'translateZ(26px)' }}
                    >
                      <div className="rounded-[14px] bg-slate-950 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                          <span className="font-mono text-xs sm:text-sm font-extrabold tracking-wider text-amber-300">
                            ★ FREE .XYZ PRIZE DROP ★
                          </span>
                        </div>
                        <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-400/50">
                          ELITE CODERS GIFT
                        </span>
                      </div>
                    </div>

                    {/* Recessed High-Contrast Screen */}
                    <div
                      className="rounded-3xl bg-black p-2 shadow-[inset_0_8px_22px_rgba(0,0,0,0.95)] border border-slate-700"
                      style={{ transform: 'translateZ(8px)', transformStyle: 'preserve-3d' }}
                    >
                      <div className="relative overflow-hidden rounded-2xl bg-[#0d1426] p-5 sm:p-7 text-white border border-amber-400/25">
                        {receiptPrinted ? (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-4 space-y-3"
                          >
                            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-400 text-slate-950 shadow-[0_0_25px_rgba(251,191,36,0.45)]">
                              <CheckCircle2 className="w-7 h-7" />
                            </div>
                            <h2 className="font-editorial text-3xl sm:text-4xl text-white">
                              Giveaway Ticket Printed!
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-200 max-w-md mx-auto leading-relaxed">
                              Complete the Google Form that just opened with{' '}
                              <strong className="text-amber-300">
                                new credentials
                              </strong>
                              . Our team will verify and{' '}
                              <strong className="text-emerald-300">
                                mail your $15 .xyz domain code within 2 hours
                              </strong>{' '}
                              — redeem it today itself!
                            </p>
                          </motion.div>
                        ) : (
                          <div className="space-y-5" style={{ transformStyle: 'preserve-3d' }}>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="rounded-xl bg-slate-900 border border-amber-400/40 p-3">
                                <div className="font-mono text-[10px] font-bold text-amber-300 mb-1">
                                  01 • FILL FORM
                                </div>
                                <p className="text-xs text-slate-100">
                                  Mandatory form with{' '}
                                  <strong>new credentials</strong>.
                                </p>
                              </div>
                              <div className="rounded-xl bg-slate-900 border border-emerald-400/40 p-3">
                                <div className="font-mono text-[10px] font-bold text-emerald-300 mb-1">
                                  02 • INSTANT TICKET
                                </div>
                                <p className="text-xs text-slate-100">
                                  Your giveaway receipt prints{' '}
                                  <strong>instantly</strong> below.
                                </p>
                              </div>
                              <div className="rounded-xl bg-slate-900 border border-indigo-400/40 p-3">
                                <div className="font-mono text-[10px] font-bold text-indigo-300 mb-1">
                                  03 • REDEEM TODAY
                                </div>
                                <p className="text-xs text-slate-100">
                                  Code mailed within <strong>2 hours</strong>{' '}
                                  after check!
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start gap-2.5 rounded-xl bg-amber-950/80 border border-amber-400/60 px-3.5 py-2.5 text-xs text-amber-100">
                              <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                              <span>
                                <strong>Mandatory Rule:</strong> Fill the form
                                using <strong>new credentials</strong> so your
                                free 1-year .xyz domain can be approved.
                              </span>
                            </div>

                            <div style={{ transform: 'translateZ(22px)' }}>
                              <motion.button
                                type="button"
                                whileHover={{ scale: 1.015 }}
                                whileTap={{ scale: 0.985 }}
                                onClick={handleClaimAndPrint}
                                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 text-slate-950 font-extrabold text-sm sm:text-base py-4 shadow-[0_7px_0_#b45309,0_16px_32px_rgba(251,191,36,0.35)] transition-all cursor-pointer"
                              >
                                <Sparkles className="w-4 h-4" />
                                CLAIM FREE .XYZ DOMAIN &amp; PRINT RECEIPT
                                <ExternalLink className="w-4 h-4" />
                              </motion.button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Keypad & Slot Bar */}
                    <div
                      className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"
                      style={{ transform: 'translateZ(22px)' }}
                    >
                      <div className="hidden sm:grid grid-cols-4 gap-1.5 rounded-2xl bg-slate-950 p-3 border border-slate-700 shadow-[0_8px_18px_rgba(0,0,0,0.45)]">
                        {['1', '2', '3', 'CLR', '4', '5', '6', 'WIN', '7', '8', '9', '0'].map(
                          (key) => (
                            <div
                              key={key}
                              className={`h-7 rounded-md flex items-center justify-center font-mono text-[10px] font-bold shadow-[0_3px_0_#020617] ${
                                key === 'WIN'
                                  ? 'bg-amber-400 text-slate-950'
                                  : key === 'CLR'
                                  ? 'bg-rose-600 text-white'
                                  : 'bg-slate-700 text-white'
                              }`}
                            >
                              {key}
                            </div>
                          )
                        )}
                      </div>

                      <div className="rounded-2xl bg-slate-950 p-3.5 border border-slate-700 shadow-[0_8px_18px_rgba(0,0,0,0.45)] flex items-center justify-between">
                        <div>
                          <div className="font-mono text-[10px] text-slate-300 uppercase">
                            Giveaway Drop
                          </div>
                          <div className="font-mono text-xs font-bold text-amber-300">
                            {receiptPrinted
                              ? 'TICKET DISPENSED!'
                              : 'SLOTS OPEN (400 MAX)'}
                          </div>
                        </div>
                        <div className="w-16 h-2.5 rounded-full bg-slate-900 border border-amber-400/50" />
                      </div>
                    </div>

                    {/* 3D Ticket Dispenser Slot */}
                    <div
                      className="mt-5 rounded-2xl bg-slate-950 border-2 border-amber-400/50 p-4 shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
                      style={{ transform: 'translateZ(18px)' }}
                    >
                      <div className="mx-auto max-w-sm h-3 rounded-full bg-black border border-slate-700 mb-3" />

                      <AnimatePresence>
                        {receiptPrinted ? (
                          <motion.div
                            initial={{ opacity: 0, y: -24, rotateX: -25 }}
                            animate={{ opacity: 1, y: 0, rotateX: -6 }}
                            transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                            className="mx-auto max-w-sm rounded-xl bg-amber-50 border-2 border-dashed border-amber-500 p-5 text-slate-900 shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
                            style={{ transform: 'translateZ(30px)' }}
                          >
                            <div className="flex items-center justify-between border-b border-dashed border-amber-400 pb-2.5 mb-3">
                              <span className="font-mono text-[11px] font-extrabold text-amber-900">
                                🎉 GIVEAWAY TICKET
                              </span>
                              <span className="font-mono text-[11px] font-bold text-indigo-700">
                                #{ticketId}
                              </span>
                            </div>

                            <div className="text-sm font-extrabold text-slate-900 mb-2">
                              1-Year FREE .xyz Domain ($15 Value)
                            </div>

                            <div className="space-y-1.5 text-xs text-slate-800">
                              <div className="flex items-start gap-2">
                                <ShieldAlert className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                                <span>
                                  <strong>Mandatory:</strong> Submit the opened
                                  form with <strong>new credentials</strong>.
                                </span>
                              </div>
                              <div className="flex items-start gap-2">
                                <Mail className="w-3.5 h-3.5 text-indigo-700 shrink-0 mt-0.5" />
                                <span>
                                  Coupon code will be{' '}
                                  <strong>mailed within 2 hours</strong> after
                                  checking.
                                </span>
                              </div>
                              <div className="flex items-start gap-2">
                                <Clock className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                                <span>
                                  First 350–400 claims only —{' '}
                                  <strong>redeem today itself!</strong>
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        ) : (
                          <div className="text-center font-mono text-[11px] text-amber-200 tracking-wider uppercase">
                            [ PRIZE DISPENSER — CLICK CLAIM ABOVE FOR INSTANT TICKET ]
                          </div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
