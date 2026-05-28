export default function UploadZone({ file, dragActive, error, onDrag, onDrop, onFileSelect, fileInputRef }) {
  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0])
    }
  }

  return (
    <div className="flex flex-col items-center">
      {/* Hero Text */}
      <div className="text-center mb-10">
        <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-4">
          Get Your Resume{' '}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Scored
          </span>
        </h2>
        <p className="text-lg text-slate-500 max-w-xl mx-auto">
          Upload your resume and get instant, actionable feedback on formatting,
          content, keywords, and more.
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`w-full max-w-xl cursor-pointer group relative ${
          dragActive ? 'scale-[1.02]' : ''
        } transition-transform duration-200`}
        onDragEnter={onDrag}
        onDragLeave={onDrag}
        onDragOver={onDrag}
        onDrop={onDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx"
          onChange={handleChange}
          className="hidden"
        />

        <div
          className={`rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-200 ${
            dragActive
              ? 'border-indigo-500 bg-indigo-50'
              : 'border-slate-300 bg-white/60 hover:border-indigo-400 hover:bg-indigo-50/50'
          }`}
        >
          {/* Icon */}
          <div className="mb-6 relative inline-block">
            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto transition-all duration-200 ${
              dragActive
                ? 'bg-indigo-100'
                : 'bg-gradient-to-br from-indigo-100 to-purple-100 group-hover:from-indigo-200 group-hover:to-purple-200'
            }`}>
              <svg className="w-10 h-10 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </div>
            {dragActive && (
              <div className="absolute inset-0 rounded-2xl bg-indigo-400/20 animate-pulse-ring"></div>
            )}
          </div>

          <p className="text-lg font-semibold text-slate-700 mb-2">
            {dragActive ? 'Drop your resume here' : 'Drop your resume here, or browse'}
          </p>
          <p className="text-sm text-slate-400">
            Supports PDF and DOCX • Max 5MB
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-4 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm flex items-center gap-2">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          {error}
        </div>
      )}

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 w-full max-w-2xl">
        {[
          { icon: '⚡', title: 'Instant Analysis', desc: 'Get results in seconds' },
          { icon: '🎯', title: 'Actionable Tips', desc: 'Specific improvement areas' },
          { icon: '🔒', title: 'Private & Secure', desc: 'No data stored' }
        ].map((item) => (
          <div key={item.title} className="glass rounded-xl p-4 text-center">
            <div className="text-2xl mb-2">{item.icon}</div>
            <h3 className="font-semibold text-slate-700 text-sm">{item.title}</h3>
            <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
