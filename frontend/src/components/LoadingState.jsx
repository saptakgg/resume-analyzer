export default function LoadingState({ fileName }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Animated Icon */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
          <svg className="w-12 h-12 text-indigo-500 animate-float" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9zm3.75 11.625a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
          </svg>
        </div>
        {/* Scanning line animation */}
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent animate-bounce"></div>
        </div>
      </div>

      {/* Text */}
      <h3 className="text-xl font-semibold text-slate-700 mb-2">
        Analyzing Your Resume
      </h3>
      <p className="text-slate-500 mb-6 max-w-md text-center">
        {fileName && <span className="text-indigo-600 font-medium">{fileName}</span>}
      </p>

      {/* Progress Steps */}
      <div className="space-y-3 w-full max-w-xs">
        {[
          { label: 'Extracting content', delay: '0s' },
          { label: 'Analyzing structure', delay: '0.3s' },
          { label: 'Evaluating keywords', delay: '0.6s' },
          { label: 'Generating feedback', delay: '0.9s' }
        ].map((step, i) => (
          <div key={i} className="flex items-center gap-3">
            <div
              className="w-5 h-5 rounded-full border-2 border-indigo-300 border-t-indigo-600 animate-spin"
              style={{ animationDelay: step.delay }}
            ></div>
            <span className="text-sm text-slate-500">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
