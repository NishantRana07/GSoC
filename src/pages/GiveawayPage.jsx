import { useRef, useState } from 'react'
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

const CONFETTI_PIECES = [
  { left: '6%', top: '12%', color: 'bg-amber-400', rot: '18deg', delay: '0s' },
  { left: '14%', top: '26%', color: 'bg-emerald-400', rot: '-24deg', delay: '0.4s' },
  { left: '22%', top: '8%', color: 'bg-pink-400', rot: '35deg', delay: '0.9s' },
  { left: '78%', top: '10%', color: 'bg-amber-300', rot: '-18deg', delay: '0.2s' },
  { left: '86%', top: '22%', color: 'bg-cyan-400', rot: '28deg', delay: '0.7s' },
  { left: '92%', top: '14%', color: 'bg-violet-400', rot: '-32deg', delay: '1.1s' },
  { left: '10%', top: '62%', color: 'bg-indigo-400', rot: '22deg', delay: '0.5s' },
  { left: '89%', top: '58%', color: 'bg-emerald-400', rot: '-15deg', delay: '0.8s' },
]

export default function GiveawayPage({ onNavigateHome }) {
  const [giftOpened, setGiftOpened] = useState(false)
  const [bursting, setBursting] = useState(false)
  const [receiptPrinted, setReceiptPrinted] = useState(false)
  const [ticketId, setTicketId] = useState('')

  // Interactive 3D tilt & drag-to-orbit state
  const [tilt, setTilt] = useState({ rx: 4, ry: -7 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0, rx: 4, ry: -7 })

  const handleUnwrapGift = () => {
    if (bursting || giftOpened) return
    setBursting(true)
    setTimeout(() => {
      setGiftOpened(true)
      setBursting(false)
    }, 550)
  }

  const handleClaimAndPrint = () => {
    const code = `EC-XYZ-${Math.floor(1000 + Math.random() * 9000)}`
    setTicketId(code)
    setReceiptPrinted(true)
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
      className="min-h-screen overflow-x-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950 via-[#0b0f1f] to-slate-950 text-slate-100 select-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Festive Giveaway Stage Glow + Spray Splatter + Floating Confetti */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/15 to-emerald-500/20 blur-[120px]" />
        {/* Spray-paint street art background blobs */}
        <div className="absolute top-28 -left-20 w-72 h-72 rounded-full bg-pink-500/15 blur-[90px]" />
        <div className="absolute top-40 -right-16 w-72 h-72 rounded-full bg-cyan-400/15 blur-[90px]" />

        {/* Subtle Graffiti Tag Watermarks */}
        <div
          style={{ fontFamily: "'Permanent Marker', cursive" }}
          className="hidden lg:block absolute top-24 left-6 -rotate-12 text-5xl text-pink-500/10 tracking-wider"
        >
          2026 OUT!
        </div>
        <div
          style={{ fontFamily: "'Permanent Marker', cursive" }}
          className="hidden lg:block absolute top-32 right-8 rotate-12 text-5xl text-amber-400/10 tracking-wider"
        >
          HELLO 2027
        </div>
        <div
          style={{ fontFamily: "'Permanent Marker', cursive" }}
          className="hidden lg:block absolute bottom-16 left-10 rotate-6 text-4xl text-emerald-400/10"
        >
          FREE .XYZ
        </div>

        {CONFETTI_PIECES.map((c, idx) => (
          <span
            key={idx}
            style={{
              left: c.left,
              top: c.top,
              '--rot': c.rot,
              animationDelay: c.delay,
            }}
            className={`arc-card absolute w-3 h-5 rounded-sm opacity-75 ${c.color}`}
          />
        ))}
      </div>

      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to GSoC Haven
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setTilt({ rx: 4, ry: -7 })}
              title="Reset 3D Angle"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10 transition cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset 3D View
            </button>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow-[0_0_20px_rgba(251,191,36,0.45)]">
              <Flame className="w-3.5 h-3.5 fill-slate-950" />
              FIRST 350–400 ONLY
            </span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        {/* High-Energy Year-End Graffiti Giveaway Hero */}
        <div className="relative text-center max-w-3xl mx-auto mb-10 animate-hero-1">
          {/* Slanted Graffiti Stickers */}
          <span
            style={{ fontFamily: "'Permanent Marker', cursive" }}
            className="hidden sm:inline-block absolute -left-2 top-2 -rotate-12 px-3 py-1 rounded-lg bg-pink-500 text-white text-xs tracking-wide shadow-[4px_4px_0_#0f172a] border-2 border-slate-950"
          >
            BYE 2026!
          </span>
          <span
            style={{ fontFamily: "'Permanent Marker', cursive" }}
            className="hidden sm:inline-block absolute -right-2 top-4 rotate-12 px-3 py-1 rounded-lg bg-cyan-400 text-slate-950 text-xs tracking-wide shadow-[4px_4px_0_#0f172a] border-2 border-slate-950"
          >
            2027 DROP!
          </span>

          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-emerald-500/20 border border-amber-300/40 px-4 py-1.5 text-xs sm:text-sm font-bold text-amber-200 mb-4 shadow-sm">
            <PartyPopper className="w-4 h-4 text-amber-300" />
            ELITE CODERS YEAR-END BASH • THANKS FOR YOUR SUPPORT!
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl text-white leading-[1.05]">
            Year-End{' '}
            <span
              style={{ fontFamily: "'Permanent Marker', cursive" }}
              className="inline-block -rotate-2 px-2 bg-gradient-to-r from-amber-300 via-pink-400 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(251,191,36,0.35)]"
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

          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Closing out <strong>2026</strong> with a bang! <strong>Elite Coders</strong>{' '}
            is dropping{' '}
            <strong className="text-amber-300">
              1-Year FREE .xyz Domain Coupons
            </strong>{' '}
            for the first 350–400 people. Claim yours before midnight!
          </p>

          {/* Prize & Urgency Strip */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 px-3.5 py-1.5 text-xs font-bold text-emerald-300">
              <Trophy className="w-3.5 h-3.5" />
              $15.00 → $0.00 FREE (1 Year)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/15 border border-pink-400/40 px-3.5 py-1.5 text-xs font-bold text-pink-200">
              <Sparkles className="w-3.5 h-3.5" />
              2026 → 2027 Year-End Special
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 px-3.5 py-1.5 text-xs font-bold text-amber-200">
              <Clock className="w-3.5 h-3.5" />
              Mailed in 2 Hours • Redeem Today
            </span>
          </div>
        </div>

        {/* Step 0: Interactive 3D Mystery Gift Box -> Burst Reveal */}
        {!giftOpened ? (
          <div className="mx-auto max-w-lg py-6 text-center animate-hero-2">
            <button
              type="button"
              onClick={handleUnwrapGift}
              className={`group relative mx-auto flex flex-col items-center justify-center w-64 h-64 sm:w-72 sm:h-72 rounded-[36px] bg-gradient-to-br from-indigo-900/80 via-slate-900 to-slate-950 border-2 border-amber-400/50 shadow-[0_25px_70px_rgba(251,191,36,0.28)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer ${
                bursting ? 'scale-125 opacity-0' : ''
              }`}
            >
              {/* Burst Glow Ring */}
              <div className="pointer-events-none absolute -inset-3 rounded-[42px] bg-gradient-to-r from-amber-400/30 via-pink-500/30 to-emerald-400/30 blur-xl group-hover:blur-2xl transition-all" />

              {/* 3D Gift Lid + Ribbon */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-400 to-orange-500 p-1 shadow-[0_14px_30px_rgba(251,191,36,0.45)] group-hover:-rotate-3 transition-transform">
                  {/* Vertical Ribbon */}
                  <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 bg-rose-500 shadow-xs" />
                  {/* Horizontal Ribbon */}
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 bg-rose-500 shadow-xs" />
                  {/* Center Gift Icon */}
                  <div className="relative z-10 w-full h-full flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-slate-950/90 border-2 border-amber-200 flex items-center justify-center shadow-lg">
                      <Gift className="w-6 h-6 text-amber-300 animate-bounce" />
                    </div>
                  </div>
                </div>

                <div
                  style={{ fontFamily: "'Permanent Marker', cursive" }}
                  className="mt-5 text-lg sm:text-xl text-amber-300 tracking-wide"
                >
                  TAP TO UNWRAP GIFT!
                </div>
                <span className="mt-1 text-xs text-slate-300">
                  Elite Coders Year-End Surprise Inside
                </span>
              </div>
            </button>
          </div>
        ) : (
          <>
            {/* Winner Reveal Banner */}
            <div className="animate-modal mx-auto max-w-2xl mb-6 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 p-[2px] shadow-[0_0_35px_rgba(251,191,36,0.35)]">
              <div className="rounded-[14px] bg-slate-950/95 px-5 py-4 text-center">
                <div
                  style={{ fontFamily: "'Permanent Marker', cursive" }}
                  className="text-xl sm:text-2xl text-amber-300 tracking-wide"
                >
                  🎉 BOOM! YOU WON A $15 .XYZ DOMAIN FROM ELITE CODERS! 🎉
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Complete the mandatory form below with{' '}
                  <strong className="text-white">new credentials</strong> to
                  claim your free 1-year domain!
                </p>
              </div>
            </div>

            {/* 3D Prize-Drop ATM Stage */}
            <div
              className="animate-modal relative mx-auto max-w-2xl py-4 cursor-grab active:cursor-grabbing"
              style={{ perspective: '1400px' }}
              onPointerDown={handlePointerDown}
            >
          {/* Floating 3D Golden Prize Coin */}
          <div
            className="hidden md:flex absolute -right-12 top-12 z-20 w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 via-yellow-400 to-orange-500 p-1 shadow-[0_20px_50px_rgba(251,191,36,0.5)] animate-bounce"
            style={{
              animationDuration: '3s',
              transform: `rotateX(${tilt.rx * -1.2}deg) rotateY(${tilt.ry * 1.4}deg) translateZ(68px)`,
            }}
          >
            <div className="w-full h-full rounded-full bg-slate-950/90 border-2 border-amber-200 flex flex-col items-center justify-center">
              <Gift className="w-4 h-4 text-amber-300 mb-0.5" />
              <span className="font-mono text-sm font-extrabold text-white">
                .xyz
              </span>
              <span className="font-mono text-[9px] font-bold text-emerald-300">
                $15 FREE
              </span>
            </div>
          </div>

          {/* 3D Extruded Cabinet */}
          <div
            className="relative mx-auto transition-transform duration-150 ease-out"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            {/* Right 3D Side Wall */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-3 bottom-3 right-0 w-14 bg-gradient-to-b from-indigo-900 via-slate-900 to-slate-950 border border-amber-400/30 rounded-r-xl"
              style={{
                transformOrigin: 'right center',
                transform: 'rotateY(90deg)',
              }}
            />

            {/* Left 3D Side Wall */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-3 bottom-3 left-0 w-14 bg-gradient-to-b from-indigo-800 via-slate-800 to-slate-950 border border-amber-400/30 rounded-l-xl"
              style={{
                transformOrigin: 'left center',
                transform: 'rotateY(-90deg)',
              }}
            />

            {/* Top 3D Roof */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-0 left-3 right-3 h-14 bg-gradient-to-r from-amber-500/40 via-indigo-700 to-emerald-500/40 border border-amber-300/40 rounded-t-xl"
              style={{
                transformOrigin: 'top center',
                transform: 'rotateX(90deg)',
              }}
            />

            {/* Floor Shadow */}
            <div
              aria-hidden="true"
              className="absolute -bottom-8 left-8 right-8 h-10 rounded-full bg-amber-500/20 blur-2xl"
              style={{ transform: 'translateZ(-40px)' }}
            />

            {/* Front Prize Machine Faceplate */}
            <div
              className="relative rounded-[32px] bg-gradient-to-b from-indigo-900/90 via-slate-800 to-slate-900 p-4 sm:p-6 border-2 border-amber-400/50 shadow-[0_30px_70px_rgba(0,0,0,0.7),0_0_40px_rgba(251,191,36,0.18)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Street-Art Sticker Slapped on ATM Corner */}
              <div
                style={{
                  fontFamily: "'Permanent Marker', cursive",
                  transform: 'translateZ(34px) rotate(-8deg)',
                }}
                className="hidden sm:block absolute -left-5 -top-4 z-30 px-3 py-1 rounded-lg bg-amber-300 text-slate-950 text-xs border-2 border-slate-950 shadow-[4px_4px_0_#ec4899]"
              >
                100% FREE!
              </div>
              {/* Protruding Arcade Giveaway Marquee */}
              <div
                className="rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 p-[2px] mb-5 shadow-[0_12px_28px_rgba(251,191,36,0.3)]"
                style={{ transform: 'translateZ(26px)' }}
              >
                <div className="rounded-[14px] bg-slate-950 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                    <span className="font-mono text-xs sm:text-sm font-extrabold tracking-wider text-amber-300">
                      ★ FREE .XYZ PRIZE DROP ★
                    </span>
                  </div>
                  <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                    ELITE CODERS GIFT
                  </span>
                </div>
              </div>

              {/* Recessed Screen */}
              <div
                className="rounded-3xl bg-slate-950 p-2 shadow-[inset_0_8px_22px_rgba(0,0,0,0.95)] border border-indigo-400/30"
                style={{ transform: 'translateZ(8px)', transformStyle: 'preserve-3d' }}
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#121633] via-[#0f172a] to-[#08101e] p-5 sm:p-7 text-slate-100 border border-amber-400/20">
                  {receiptPrinted ? (
                    <div className="text-center py-4 space-y-3">
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-400 text-slate-950 shadow-[0_0_25px_rgba(251,191,36,0.5)]">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h2 className="font-editorial text-3xl sm:text-4xl text-white">
                        Giveaway Ticket Printed!
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                        Complete the Google Form that just opened with{' '}
                        <strong className="text-amber-300">new credentials</strong>
                        . Our team will verify and{' '}
                        <strong className="text-emerald-300">
                          mail your $15 .xyz domain code within 2 hours
                        </strong>{' '}
                        — redeem it today itself!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-5" style={{ transformStyle: 'preserve-3d' }}>
                      {/* 3 Steps */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-xl bg-amber-400/10 border border-amber-400/25 p-3">
                          <div className="font-mono text-[10px] font-bold text-amber-300 mb-1">
                            01 • FILL FORM
                          </div>
                          <p className="text-xs text-slate-200">
                            Mandatory form with{' '}
                            <strong>new credentials</strong>.
                          </p>
                        </div>
                        <div className="rounded-xl bg-emerald-400/10 border border-emerald-400/25 p-3">
                          <div className="font-mono text-[10px] font-bold text-emerald-300 mb-1">
                            02 • INSTANT TICKET
                          </div>
                          <p className="text-xs text-slate-200">
                            Your giveaway receipt prints{' '}
                            <strong>instantly</strong> below.
                          </p>
                        </div>
                        <div className="rounded-xl bg-indigo-400/10 border border-indigo-400/25 p-3">
                          <div className="font-mono text-[10px] font-bold text-indigo-300 mb-1">
                            03 • REDEEM TODAY
                          </div>
                          <p className="text-xs text-slate-200">
                            Code mailed within <strong>2 hours</strong> after
                            check!
                          </p>
                        </div>
                      </div>

                      {/* Mandatory Notice */}
                      <div className="flex items-start gap-2.5 rounded-xl bg-amber-500/15 border border-amber-400/40 px-3.5 py-2.5 text-xs text-amber-100">
                        <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                        <span>
                          <strong>Mandatory Rule:</strong> Fill the form using{' '}
                          <strong>new credentials</strong> so your free 1-year
                          .xyz domain can be approved.
                        </span>
                      </div>

                      {/* Big Prize Claim Button */}
                      <div style={{ transform: 'translateZ(22px)' }}>
                        <button
                          type="button"
                          onClick={handleClaimAndPrint}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 hover:brightness-105 active:translate-y-1 text-slate-950 font-extrabold text-sm sm:text-base py-4 shadow-[0_7px_0_#b45309,0_16px_32px_rgba(251,191,36,0.4)] active:shadow-[0_2px_0_#b45309] transition-all cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4" />
                          CLAIM FREE .XYZ DOMAIN &amp; PRINT RECEIPT
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 3D Keypad & Slot Bar */}
              <div
                className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center"
                style={{ transform: 'translateZ(22px)' }}
              >
                <div className="hidden sm:grid grid-cols-4 gap-1.5 rounded-2xl bg-slate-900/95 p-3 border border-amber-400/25 shadow-[0_8px_18px_rgba(0,0,0,0.45),inset_0_2px_6px_rgba(0,0,0,0.8)]">
                  {['1', '2', '3', 'CLR', '4', '5', '6', 'WIN', '7', '8', '9', '0'].map(
                    (key) => (
                      <div
                        key={key}
                        className={`h-7 rounded-md flex items-center justify-center font-mono text-[10px] font-bold shadow-[0_3px_0_#020617] ${
                          key === 'WIN'
                            ? 'bg-amber-400 text-slate-950'
                            : key === 'CLR'
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-700 text-slate-100'
                        }`}
                      >
                        {key}
                      </div>
                    )
                  )}
                </div>

                <div className="rounded-2xl bg-slate-900/95 p-3.5 border border-amber-400/25 shadow-[0_8px_18px_rgba(0,0,0,0.45),inset_0_2px_6px_rgba(0,0,0,0.8)] flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] text-slate-400 uppercase">
                      Giveaway Drop
                    </div>
                    <div className="font-mono text-xs font-bold text-amber-300">
                      {receiptPrinted ? 'TICKET DISPENSED!' : 'SLOTS OPEN (400 MAX)'}
                    </div>
                  </div>
                  <div className="w-16 h-2.5 rounded-full bg-black border border-amber-400/40 shadow-inner" />
                </div>
              </div>

              {/* 3D Ticket Dispenser Slot */}
              <div
                className="mt-5 rounded-2xl bg-slate-950 border-2 border-amber-400/40 p-4 shadow-[0_12px_24px_rgba(0,0,0,0.5),inset_0_4px_12px_rgba(0,0,0,0.9)]"
                style={{ transform: 'translateZ(18px)' }}
              >
                <div className="mx-auto max-w-sm h-3 rounded-full bg-black border border-slate-700 shadow-inner mb-3" />

                {receiptPrinted ? (
                  <div
                    className="animate-modal mx-auto max-w-sm rounded-xl bg-gradient-to-b from-amber-50 to-white border-2 border-dashed border-amber-400 p-5 text-slate-900 shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
                    style={{ transform: 'translateZ(30px) rotateX(-6deg)' }}
                  >
                    <div className="flex items-center justify-between border-b border-dashed border-amber-300 pb-2.5 mb-3">
                      <span className="font-mono text-[11px] font-extrabold text-amber-800">
                        🎉 GIVEAWAY TICKET
                      </span>
                      <span className="font-mono text-[11px] font-bold text-indigo-700">
                        #{ticketId}
                      </span>
                    </div>

                    <div className="text-sm font-extrabold text-slate-900 mb-2">
                      1-Year FREE .xyz Domain ($15 Value)
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700">
                      <div className="flex items-start gap-2">
                        <ShieldAlert className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                        <span>
                          <strong>Mandatory:</strong> Submit the opened form
                          with <strong>new credentials</strong>.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Mail className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <span>
                          Coupon code will be{' '}
                          <strong>mailed within 2 hours</strong> after checking.
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          First 350–400 claims only —{' '}
                          <strong>redeem today itself!</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center font-mono text-[11px] text-amber-300/70 tracking-wider uppercase">
                    [ PRIZE DISPENSER — CLICK CLAIM ABOVE FOR INSTANT TICKET ]
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
          </>
        )}
      </main>
    </div>
  )
}
