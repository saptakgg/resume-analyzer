export default function Header() {
  return (
    <header className="glass sticky top-0 z-50 border-b border-white/20">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              ResumeIQ
            </h1>
            <p className="text-xs text-slate-500">AI-Powered Resume Analysis</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          Secure & Private
        </div>
      </div>
    </header>
  )
}
