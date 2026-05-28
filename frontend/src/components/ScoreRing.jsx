import { useEffect, useState } from 'react'

export default function ScoreRing({ score }) {
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score)
    }, 100)
    return () => clearTimeout(timer)
  }, [score])

  const radius = 60
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (animatedScore / 100) * circumference

  const getColor = () => {
    if (score >= 80) return { stroke: '#10b981', bg: 'from-emerald-50 to-green-50' }
    if (score >= 60) return { stroke: '#f59e0b', bg: 'from-yellow-50 to-orange-50' }
    return { stroke: '#ef4444', bg: 'from-red-50 to-pink-50' }
  }

  const { stroke, bg } = getColor()

  return (
    <div className={`relative w-40 h-40 rounded-full bg-gradient-to-br ${bg} flex items-center justify-center`}>
      <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
        {/* Background circle */}
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="8"
        />
        {/* Progress circle */}
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="score-ring"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-3xl font-bold text-slate-800">{animatedScore}</div>
          <div className="text-xs text-slate-500">/ 100</div>
        </div>
      </div>
    </div>
  )
}
