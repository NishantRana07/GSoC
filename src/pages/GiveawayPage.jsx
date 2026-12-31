import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  Gift,
  Mail,
  Printer,
  Sparkles,
} from 'lucide-react'

const GOOGLE_FORM_URL = 'https://forms.gle/shTpoELrz55SzZGx6'

export default function GiveawayPage({ onNavigateHome }) {
  const [formOpened, setFormOpened] = useState(false)
  const [returnedFromForm, setReturnedFromForm] = useState(false)
  const [receiptPrinted, setReceiptPrinted] = useState(false)
  const [ticketId, setTicketId] = useState('')

  // Detect when user switches back to this tab after opening the Google Form
  useEffect(() => {
    if (!formOpened || receiptPrinted) return
    const handleFocus = () => {
      setReturnedFromForm(true)
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [formOpened, receiptPrinted])

  const handleOpenForm = () => {
    setFormOpened(true)
    window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer')
  }

  const handlePrintReceipt = () => {
    const code = `EC-XYZ-${Math.floor(1000 + Math.random() * 9000)}`
    setTicketId(code)
    setReceiptPrinted(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-white to-indigo-50/50 text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to GSoC Haven
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            <Gift className="w-3.5 h-3.5 text-amber-600" />
            First 350–400 Only
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 animate-hero-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-200/80 px-4 py-1.5 text-xs font-bold text-indigo-800 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Year-End Giveaway from Elite Coders — Thanks for your support!
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl text-slate-900 leading-[1.05]">
            Free <span className="italic text-indigo-700">.xyz</span> Domain
            ATM
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            We’re giving away a <strong>$15 .xyz domain FREE for 1 year</strong>{' '}
            to the <strong>first 350–400 people</strong>. Fill the form on the
            ATM below and collect your receipt!
          </p>
        </div>

        {/* 3D Perspective ATM Wrapper */}
        <div
          className="mx-auto max-w-2xl animate-hero-2"
          style={{ perspective: '1200px' }}
        >
          {/* 3D ATM Outer Cabinet */}
          <div
            className="relative rounded-[34px] bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 p-4 sm:p-6 border-t-2 border-l-2 border-slate-500/60 shadow-[0_32px_65px_-12px_rgba(15,23,42,0.5),inset_0_-8px_20px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:rotate-x-1"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* 3D Top Bevel / Marquee */}
            <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-600/60 px-4 sm:px-5 py-3 mb-5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.7)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_#34d399]" />
                <span className="font-mono text-xs sm:text-sm font-bold tracking-wider text-white">
                  ELITE CODERS • ATM-2026
                </span>
              </div>
              <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                1 YEAR FREE .XYZ ($15 VALUE)
              </span>
            </div>

            {/* 3D Recessed Screen Bezel */}
            <div className="rounded-3xl bg-slate-950 p-2 shadow-[inset_0_6px_18px_rgba(0,0,0,0.9)] border border-slate-700/70">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b1324] via-[#0f172a] to-[#090d16] p-5 sm:p-7 text-slate-100 border border-indigo-500/20">
                {/* Subtle CRT / Glass Reflection */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-indigo-500/10 blur-2xl" />

                {receiptPrinted ? (
                  <div className="text-center py-4 space-y-3">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h2 className="font-editorial text-3xl text-white">
                      Receipt Dispensed Below!
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Thanks for submitting the form! Our team will verify your
                      entry and{' '}
                      <strong className="text-emerald-300">
                        mail your .xyz domain code within 2 hours
                      </strong>
                      . Make sure to redeem it today itself!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* 3 Simple Steps on Screen */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                        <div className="font-mono text-[10px] font-bold text-indigo-400 mb-1">
                          01 • OPEN FORM
                        </div>
                        <p className="text-xs text-slate-300">
                          Click <strong>Fill Form</strong> below &amp; complete the
                          steps inside.
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                        <div className="font-mono text-[10px] font-bold text-emerald-400 mb-1">
                          02 • COME BACK
                        </div>
                        <p className="text-xs text-slate-300">
                          Return to this ATM &amp; tap{' '}
                          <strong>Get Receipt</strong>.
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                        <div className="font-mono text-[10px] font-bold text-amber-400 mb-1">
                          03 • CHECK MAIL
                        </div>
                        <p className="text-xs text-slate-300">
                          Domain code mailed within <strong>2 hours</strong>{' '}
                          after checking!
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={handleOpenForm}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 active:translate-y-0.5 text-white font-bold text-sm sm:text-base py-3.5 shadow-[0_6px_0_#3730a3,0_12px_24px_rgba(99,102,241,0.35)] transition-all cursor-pointer"
                      >
                        Fill Claim Form
                        <ExternalLink className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={handlePrintReceipt}
                        disabled={!formOpened}
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm py-3.5 transition-all ${
                          formOpened
                            ? 'bg-emerald-500 hover:bg-emerald-400 active:translate-y-0.5 text-slate-950 shadow-[0_6px_0_#047857,0_10px_20px_rgba(16,185,129,0.3)] cursor-pointer'
                            : 'bg-slate-800/80 text-slate-500 border border-slate-700/60 cursor-not-allowed'
                        }`}
                      >
                        <Printer className="w-4 h-4" />
                        {returnedFromForm
                          ? 'Welcome Back! Print My Receipt'
                          : formOpened
                          ? "I've Filled the Form — Print Receipt"
                          : 'Fill the Form Above First to Unlock Receipt'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 3D Decorative Keypad & Card Reader Bar */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              {/* Mini 3D Keypad */}
              <div className="hidden sm:grid grid-cols-4 gap-1.5 rounded-2xl bg-slate-900/90 p-3 border border-slate-700/60 shadow-[inset_0_3px_8px_rgba(0,0,0,0.8)]">
                {['1', '2', '3', 'CLR', '4', '5', '6', 'ENT', '7', '8', '9', '0'].map(
                  (key) => (
                    <div
                      key={key}
                      className={`h-7 rounded-md flex items-center justify-center font-mono text-[10px] font-bold shadow-[0_2px_0_#0f172a] ${
                        key === 'ENT'
                          ? 'bg-emerald-600/80 text-white'
                          : key === 'CLR'
                          ? 'bg-rose-600/70 text-white'
                          : 'bg-slate-700 text-slate-200'
                      }`}
                    >
                      {key}
                    </div>
                  )
                )}
              </div>

              {/* Card Slot / Status */}
              <div className="rounded-2xl bg-slate-900/90 p-3.5 border border-slate-700/60 shadow-[inset_0_3px_8px_rgba(0,0,0,0.8)] flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] text-slate-400 uppercase">
                    Status
                  </div>
                  <div className="font-mono text-xs font-bold text-emerald-400">
                    {receiptPrinted
                      ? 'RECEIPT ISSUED'
                      : formOpened
                      ? 'AWAITING RECEIPT'
                      : 'READY FOR CLAIM'}
                  </div>
                </div>
                <div className="w-16 h-2.5 rounded-full bg-black border border-slate-600 shadow-inner" />
              </div>
            </div>

            {/* 3D Receipt Dispenser Slot */}
            <div className="mt-5 rounded-2xl bg-slate-950 border-2 border-slate-700/80 p-4 shadow-[inset_0_4px_12px_rgba(0,0,0,0.9)]">
              <div className="mx-auto max-w-sm h-3 rounded-full bg-black border border-slate-700 shadow-inner mb-3" />

              {receiptPrinted ? (
                <div className="animate-modal mx-auto max-w-sm rounded-xl bg-[#fffdf7] border-2 border-dashed border-slate-300 p-5 text-slate-900 shadow-[0_14px_30px_rgba(0,0,0,0.35)]">
                  <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-2.5 mb-3">
                    <span className="font-mono text-[11px] font-bold text-slate-700">
                      ELITE CODERS RECEIPT
                    </span>
                    <span className="font-mono text-[11px] font-bold text-indigo-700">
                      #{ticketId}
                    </span>
                  </div>

                  <div className="text-sm font-bold text-slate-900 mb-1.5">
                    Free 1-Year .xyz Domain ($15 Value)
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-700">
                    <div className="flex items-start gap-2">
                      <Mail className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                      <span>
                        Your domain coupon will be{' '}
                        <strong>mailed within 2 hours</strong> after checking your
                        form submission.
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>
                        Limited to the <strong>first 350–400 claims</strong>.
                        Please redeem today itself!
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center font-mono text-[11px] text-slate-500 tracking-wider uppercase">
                  [ RECEIPT SLOT — FILL FORM &amp; CLICK PRINT RECEIPT ]
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
