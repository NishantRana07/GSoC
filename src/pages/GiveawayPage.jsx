import { useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  Gift,
  Globe,
  Loader2,
  Sparkles,
  Ticket,
  AlertCircle,
} from 'lucide-react'

// Set VITE_GIVEAWAY_WEBHOOK_URL in your Vercel/Cloudflare env vars to your Google Apps Script Web App URL.
const APPS_SCRIPT_URL = import.meta.env.VITE_GIVEAWAY_WEBHOOK_URL || ''

const TASKS = [
  {
    id: 'star_repo',
    title: 'Star the GSoC Haven GitHub Repo',
    desc: 'Support the open-source project on GitHub.',
    href: 'https://github.com/NishantRana07/GSoC',
    cta: 'Star Repo',
  },
  {
    id: 'join_whatsapp',
    title: 'Join the Elite Coders WhatsApp Community',
    desc: 'Updates & domain code release alerts drop here.',
    href: 'https://chat.whatsapp.com/Jg7kZQ69BiJDJmTVKo8GSO',
    cta: 'Join Group',
  },
  {
    id: 'check_ecwoc',
    title: 'Explore ECWoC (Winter of Code)',
    desc: 'Check out beginner open-source mentorship.',
    href: 'https://winterofcode.xyz',
    cta: 'Visit Site',
  },
]

export default function GiveawayPage({ onNavigateHome }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [github, setGithub] = useState('')
  const [desiredDomain, setDesiredDomain] = useState('')
  const [completedTasks, setCompletedTasks] = useState({
    star_repo: false,
    join_whatsapp: false,
    check_ecwoc: false,
  })
  const [submitting, setSubmitting] = useState(false)
  const [dispensed, setDispensed] = useState(false)
  const [ticketId, setTicketId] = useState('')
  const [error, setError] = useState('')

  const allTasksDone = Object.values(completedTasks).every(Boolean)

  const toggleTask = (id) => {
    setCompletedTasks((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!allTasksDone) {
      setError('Please complete and check off all 3 quick tasks first.')
      return
    }

    const cleanDomain = desiredDomain
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\.xyz$/, '')

    if (!cleanDomain) {
      setError('Please enter your desired .xyz domain name.')
      return
    }

    setSubmitting(true)
    const generatedTicket = `EC-XYZ-${Math.floor(1000 + Math.random() * 9000)}`

    const payload = {
      ticketId: generatedTicket,
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      github: github.trim(),
      desiredDomain: `${cleanDomain}.xyz`,
      tasksCompleted: 'All 3 verified',
      submittedAt: new Date().toISOString(),
    }

    try {
      if (APPS_SCRIPT_URL) {
        // Google Apps Script Web Apps accept FormData / URLSearchParams cleanly with no-cors
        const formBody = new URLSearchParams(payload)
        await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          body: formBody,
        })
      }
      setTicketId(generatedTicket)
      setDispensed(true)
    } catch {
      setError('Network error submitting claim. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-indigo-50/40 text-slate-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-100">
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
        {/* Hero Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 animate-hero-1">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-200/80 px-4 py-1.5 text-xs font-bold text-indigo-800 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Year-End Giveaway from Elite Coders — Thanks for your support!
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl text-slate-900 leading-[1.05]">
            Claim Your Free <span className="italic text-indigo-700">.xyz</span>{' '}
            Domain
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Free <strong>1-year .xyz domain coupon</strong> for the{' '}
            <strong>first 350–400 people</strong>. Complete the 3 steps on the
            machine below—your code arrives within <strong>2 hours</strong> to
            redeem today itself!
          </p>
        </div>

        {/* 2D ATM / Vending Machine Frame */}
        <div className="relative mx-auto max-w-3xl rounded-[36px] bg-[#1a1f24] p-4 sm:p-6 shadow-[0_28px_70px_rgba(15,23,42,0.22)] border-4 border-slate-800 animate-hero-2">
          {/* Machine Top Marquee */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900/90 border border-slate-700/80 px-4 sm:px-5 py-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]" />
              <span className="font-mono text-xs sm:text-sm font-bold tracking-wider text-white uppercase">
                ELITE CODERS • .XYZ DISPENSER
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                1 YR FREE
              </span>
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/30">
                LIMIT: 400
              </span>
            </div>
          </div>

          {/* Machine Inner Digital Screen */}
          <div className="rounded-3xl bg-slate-950 border-2 border-slate-800 p-4 sm:p-7 text-slate-100">
            {/* Step-by-Step ATM Display Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
              <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5">
                <div className="font-mono text-[11px] font-bold text-indigo-400 mb-1">
                  STEP 01 • TASKS
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  Complete the 3 quick community tasks below &amp; tick them off.
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5">
                <div className="font-mono text-[11px] font-bold text-emerald-400 mb-1">
                  STEP 02 • CLAIM
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  Enter your details &amp; desired <code className="text-emerald-300">.xyz</code> domain.
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5">
                <div className="font-mono text-[11px] font-bold text-amber-400 mb-1">
                  STEP 03 • REDEEM
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  Get your coupon code within <strong>2 hours</strong> &amp; redeem today!
                </div>
              </div>
            </div>

            {dispensed ? (
              /* Dispensed Confirmation Screen */
              <div className="py-6 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl text-white">
                  Claim Request Logged!
                </h2>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Your request for{' '}
                  <strong className="text-emerald-300">
                    {desiredDomain.trim().replace(/\.xyz$/i, '')}.xyz
                  </strong>{' '}
                  is in the release queue. You will receive your free 1-year{' '}
                  <strong>.xyz</strong> domain code within{' '}
                  <strong className="text-amber-300">2 hours</strong>—please{' '}
                  <strong>redeem it today itself</strong>!
                </p>
              </div>
            ) : (
              /* Claim Form inside ATM Screen */
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Task Checklist */}
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    1. Complete &amp; Check All 3 Tasks
                  </div>
                  <div className="space-y-2.5">
                    {TASKS.map((task) => {
                      const checked = completedTasks[task.id]
                      return (
                        <div
                          key={task.id}
                          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                            checked
                              ? 'bg-emerald-950/35 border-emerald-500/40'
                              : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <label className="flex items-start gap-3 cursor-pointer flex-1">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleTask(task.id)}
                              className="mt-1 w-4 h-4 accent-emerald-500 rounded cursor-pointer shrink-0"
                            />
                            <div>
                              <div className="text-sm font-semibold text-white">
                                {task.title}
                              </div>
                              <div className="text-xs text-slate-400">
                                {task.desc}
                              </div>
                            </div>
                          </label>

                          <a
                            href={task.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition shrink-0 self-start sm:self-center"
                          >
                            {task.cta}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* User Details */}
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    2. Enter Your Claim Details
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email (for coupon delivery)"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="WhatsApp Number (with country code)"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="text"
                      required
                      value={github}
                      onChange={(e) => setGithub(e.target.value)}
                      placeholder="GitHub Username (e.g. NishantRana07)"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Desired Domain */}
                  <div className="mt-3.5 relative">
                    <Globe className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={desiredDomain}
                      onChange={(e) => setDesiredDomain(e.target.value)}
                      placeholder="Desired domain name (e.g. yourname)"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700/80 pl-11 pr-16 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-bold text-emerald-400">
                      .xyz
                    </span>
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 rounded-xl bg-rose-950/50 border border-rose-500/40 px-4 py-2.5 text-xs text-rose-200">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-slate-950 font-bold text-sm sm:text-base py-3.5 shadow-[0_0_24px_rgba(16,185,129,0.35)] transition-all cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      DISPENSING CLAIM TICKET...
                    </>
                  ) : (
                    <>
                      <Ticket className="w-4 h-4" />
                      DISPENSE MY .XYZ DOMAIN CLAIM
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Bottom 2D Vending / ATM Dispenser Slot */}
          <div className="mt-5 rounded-2xl bg-slate-900 border-2 border-slate-800 p-4">
            <div className="mx-auto max-w-md h-3 rounded-full bg-black border border-slate-700 shadow-inner mb-3" />

            {dispensed ? (
              <div className="animate-modal mx-auto max-w-md rounded-2xl bg-amber-50 border-2 border-dashed border-amber-400 p-4 text-slate-900 shadow-lg">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-amber-800 mb-1">
                  <span>ELITE CODERS • CLAIM TICKET</span>
                  <span>{ticketId}</span>
                </div>
                <div className="text-sm font-bold text-slate-900">
                  Free 1-Year .xyz Domain Coupon Queued
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>
                    Code will be released within <strong>2 hours</strong>. Redeem
                    today itself!
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center font-mono text-[11px] text-slate-500 tracking-wider uppercase">
                [ DISPENSER SLOT — COMPLETE FORM TO RECEIVE CLAIM TICKET ]
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
