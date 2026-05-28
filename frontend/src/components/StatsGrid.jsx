export default function StatsGrid({ stats }) {
  const items = [
    { label: 'Words', value: stats.wordCount, icon: '📝' },
    { label: 'Sections', value: stats.sections, icon: '📋' },
    { label: 'Action Verbs', value: stats.actionVerbs, icon: '⚡' },
    { label: 'Metrics', value: stats.quantifiables, icon: '📊' },
    { label: 'Skills Found', value: stats.skills, icon: '🎯' }
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      {items.map((item) => (
        <div key={item.label} className="glass rounded-xl p-4 text-center">
          <div className="text-2xl mb-1">{item.icon}</div>
          <div className="text-2xl font-bold text-slate-800">{item.value}</div>
          <div className="text-xs text-slate-500">{item.label}</div>
        </div>
      ))}
    </div>
  )
}
