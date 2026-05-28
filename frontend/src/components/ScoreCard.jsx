export default function ScoreCard({ label, score }) {
  const getBarColor = () => {
    if (score >= 80) return 'bg-emerald-500'
    if (score >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getTextColor = () => {
    if (score >= 80) return 'text-emerald-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-500'
  }

  const formatLabel = (key) => {
    const labels = {
      sections: 'Structure',
      actionVerbs: 'Action Verbs',
      quantifiables: 'Achievements',
      skills: 'Keywords',
      readability: 'Readability',
      professionalism: 'Professionalism',
      length: 'Length',
      contact: 'Contact Info'
    }
    return labels[key] || key
  }

  const getIcon = (key) => {
    const icons = {
      sections: '📋',
      actionVerbs: '⚡',
      quantifiables: '📊',
      skills: '🎯',
      readability: '👁️',
      professionalism: '👔',
      length: '📏',
      contact: '📧'
    }
    return icons[key] || '📈'
  }

  return (
    <div className="glass rounded-xl p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">{getIcon(label)}</span>
          <span className="text-sm font-medium text-slate-700">{formatLabel(label)}</span>
        </div>
        <span className={`text-lg font-bold ${getTextColor()}`}>{score}</span>
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out ${getBarColor()}`}
          style={{ width: `${score}%` }}
        ></div>
      </div>
    </div>
  )
}
