import { useState } from 'react'
import ScoreRing from './ScoreRing'
import ScoreCard from './ScoreCard'
import FeedbackList from './FeedbackList'
import StatsGrid from './StatsGrid'
import DownloadButton from './DownloadButton'

export default function AnalysisResults({ analysis, fileName, onReset }) {
  const [activeTab, setActiveTab] = useState('overview')

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-500'
  }

  const getScoreBg = (score) => {
    if (score >= 80) return 'from-emerald-500 to-green-500'
    if (score >= 60) return 'from-yellow-500 to-orange-500'
    return 'from-red-500 to-pink-500'
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Analysis Complete</h2>
          <p className="text-slate-500 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            {fileName}
          </p>
        </div>
        <div className="flex gap-3">
          <DownloadButton analysis={analysis} fileName={fileName} />
          <button
            onClick={onReset}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors text-sm font-medium flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
            </svg>
            Analyze Another
          </button>
        </div>
      </div>

      {/* Score Overview */}
      <div className="glass rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <ScoreRing score={analysis.overallScore} />
          <div className="flex-1 text-center sm:text-left">
            <div className={`text-5xl font-bold ${getScoreColor(analysis.overallScore)} mb-1`}>
              {analysis.overallScore}
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold text-white bg-gradient-to-r ${getScoreBg(analysis.overallScore)}`}>
              {analysis.rating}
            </div>
            <p className="text-slate-500 mt-3 max-w-md">
              {analysis.overallScore >= 80
                ? 'Your resume is well-optimized! Review the details below for final touches.'
                : analysis.overallScore >= 60
                ? 'Good foundation with room for improvement. Check the feedback below.'
                : 'Your resume needs significant improvements. Follow the recommendations below.'}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {['overview', 'feedback', 'details'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <StatsGrid stats={analysis.stats} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(analysis.scores).map(([key, value]) => (
              <ScoreCard key={key} label={key} score={value} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'feedback' && (
        <FeedbackList feedback={analysis.feedback} />
      )}

      {activeTab === 'details' && (
        <div className="space-y-6">
          {/* Found Sections */}
          <div className="glass rounded-xl p-6">
            <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Sections Detected
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.foundSections.map((s) => (
                <span key={s} className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-sm font-medium capitalize">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Detected Skills */}
          {analysis.foundSkills.length > 0 && (
            <div className="glass rounded-xl p-6">
              <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                </svg>
                Skills & Keywords Found
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.foundSkills.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-lg bg-purple-50 text-purple-700 text-sm font-medium capitalize">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Verbs */}
          {analysis.foundActionVerbs.length > 0 && (
            <div className="glass rounded-xl p-6">
              <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
                Action Verbs Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.foundActionVerbs.map((v) => (
                  <span key={v} className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-sm font-medium capitalize">
                    {v}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
