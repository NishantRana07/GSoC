import { useState, useEffect } from 'react'
import {
  X,
  ExternalLink,
  GitBranch,
  Star,
  AlertCircle,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Calendar,
  Code2,
} from 'lucide-react'

export default function OrgModal({ org, onClose }) {
  const [liveRepo, setLiveRepo] = useState(null)
  const [liveIssues, setLiveIssues] = useState([])
  const [loadingLive, setLoadingLive] = useState(false)
  const [liveError, setLiveError] = useState('')

  useEffect(() => {
    setLiveRepo(null)
    setLiveIssues([])
    setLiveError('')
  }, [org?.id])

  if (!org) return null

  const fetchLiveGitHub = async () => {
    setLoadingLive(true)
    setLiveError('')
    const cacheKey = `gh_cache_${org.repo}`
    try {
      const cached = sessionStorage.getItem(cacheKey)
      if (cached) {
        const parsed = JSON.parse(cached)
        if (Date.now() - parsed.timestamp < 5 * 60 * 1000) {
          setLiveRepo(parsed.repoData)
          setLiveIssues(parsed.issuesData)
          setLoadingLive(false)
          return
        }
      }

      const [repoRes, issuesRes] = await Promise.all([
        fetch(`https://api.github.com/repos/${org.repo}`),
        fetch(
          `https://api.github.com/repos/${org.repo}/issues?state=open&per_page=6&sort=updated`
        ),
      ])

      if (!repoRes.ok) {
        throw new Error(`GitHub API rate limit or error (${repoRes.status})`)
      }

      const repoData = await repoRes.json()
      setLiveRepo(repoData)

      let filteredIssues = []
      if (issuesRes.ok) {
        const issuesData = await issuesRes.json()
        filteredIssues = issuesData.filter((item) => !item.pull_request).slice(0, 5)
        setLiveIssues(filteredIssues)
      }

      sessionStorage.setItem(
        cacheKey,
        JSON.stringify({
          timestamp: Date.now(),
          repoData,
          issuesData: filteredIssues,
        })
      )
    } catch (err) {
      setLiveError(err.message || 'Could not reach GitHub API')
    } finally {
      setLoadingLive(false)
    }
  }

  const githubUrl = `https://github.com/${org.repo}`
  const goodFirstIssuesUrl = `${githubUrl}/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22`

  return (
    <div
      className="animate-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
              {org.category}
            </span>
            {org.isRepeated && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                Repeated Org • {org.years.length} Years
              </span>
            )}
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                org.activityStatus === 'Very Active'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : org.activityStatus === 'Active'
                  ? 'bg-sky-50 text-sky-700 border-sky-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
            >
              {org.activityStatus} ({org.lastCommitAgo})
            </span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-4xl text-slate-900">
            {org.name}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-1">{org.tagline}</p>

          {/* Repo Quick Stats + Live Sync */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition"
            >
              <GitBranch className="w-3.5 h-3.5" />
              {org.repo}
              <ExternalLink className="w-3 h-3 opacity-75" />
            </a>

            <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full bg-slate-100 text-slate-700">
              <Star className="w-3.5 h-3.5 text-amber-500" />
              {liveRepo
                ? `${(liveRepo.stargazers_count / 1000).toFixed(1)}k stars (live)`
                : `${org.stars} stars`}
            </span>

            <span className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full bg-slate-100 text-slate-700">
              <AlertCircle className="w-3.5 h-3.5 text-indigo-600" />
              {liveRepo ? `${liveRepo.open_issues_count} open (live)` : `${org.openIssuesCount} open issues`}
            </span>

            <button
              onClick={fetchLiveGitHub}
              disabled={loadingLive}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border border-indigo-200 bg-indigo-50/70 text-indigo-700 hover:bg-indigo-100 transition cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingLive ? 'animate-spin' : ''}`} />
              {loadingLive ? 'Fetching GitHub...' : 'Sync Live GitHub Issues'}
            </button>
          </div>

          {liveError && (
            <p className="mt-2 text-xs text-rose-600">
              {liveError} — showing curated starter issues below.
            </p>
          )}
        </div>

        {/* Tech Stack & Years */}
        <div className="mt-6 grid sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              <Code2 className="w-3.5 h-3.5" /> Tech Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {org.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              <Calendar className="w-3.5 h-3.5" /> GSoC Participation History
            </div>
            <div className="flex flex-wrap gap-1.5">
              {org.years.slice(-6).map((yr) => (
                <span
                  key={yr}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
                    yr >= 2024
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600'
                  }`}
                >
                  {yr}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Past GSoC Projects */}
        <div className="mt-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Past GSoC Projects (2024–2026)
          </h3>
          <div className="space-y-2.5">
            {org.pastProjects.map((proj, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-2xl border border-slate-200/80 bg-white hover:border-indigo-200 transition"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 mr-2">
                    GSoC {proj.year}
                  </span>
                  <span className="text-sm font-semibold text-slate-800">{proj.title}</span>
                </div>
                <span className="text-xs font-medium text-slate-500 shrink-0">
                  {proj.tech}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Open Issues */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              {liveIssues.length > 0 ? 'Live Open GitHub Issues' : 'Starter Open Issues to Try'}
            </h3>
            <a
              href={goodFirstIssuesUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
            >
              Browse all good first issues
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="space-y-2.5">
            {liveIssues.length > 0
              ? liveIssues.map((issue) => (
                  <a
                    key={issue.id}
                    href={issue.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3.5 rounded-2xl border border-slate-200 hover:border-slate-400 bg-slate-50/50 transition"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-slate-800">
                        #{issue.number} {issue.title}
                      </p>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {issue.labels.slice(0, 4).map((lbl) => (
                        <span
                          key={lbl.id}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600"
                        >
                          {lbl.name}
                        </span>
                      ))}
                    </div>
                  </a>
                ))
              : org.sampleIssues.map((issue, i) => (
                  <a
                    key={i}
                    href={goodFirstIssuesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3.5 rounded-2xl border border-slate-200 hover:border-slate-400 bg-slate-50/50 transition"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-slate-800">{issue.title}</p>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                        {issue.difficulty}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {issue.labels.map((lbl) => (
                        <span
                          key={lbl}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600"
                        >
                          {lbl}
                        </span>
                      ))}
                    </div>
                  </a>
                ))}
          </div>
        </div>
      </div>
    </div>
  )
}
