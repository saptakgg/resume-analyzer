export default function FeedbackList({ feedback }) {
  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return (
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        )
      case 'warning':
        return (
          <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
        )
      case 'error':
        return (
          <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
        )
    }
  }

  const getBg = (type) => {
    switch (type) {
      case 'success': return 'bg-emerald-50/50 border-emerald-100'
      case 'warning': return 'bg-yellow-50/50 border-yellow-100'
      case 'error': return 'bg-red-50/50 border-red-100'
    }
  }

  // Group by category
  const grouped = feedback.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = []
    acc[item.category].push(item)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([category, items]) => (
        <div key={category} className="glass rounded-xl p-6">
          <h3 className="font-semibold text-slate-800 mb-4 text-lg">{category}</h3>
          <div className="space-y-3">
            {items.map((item, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 p-3 rounded-xl border ${getBg(item.type)}`}
              >
                {getIcon(item.type)}
                <p className="text-sm text-slate-700 leading-relaxed">{item.message}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
