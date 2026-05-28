import { useState, useRef } from 'react'
import Header from './components/Header'
import UploadZone from './components/UploadZone'
import AnalysisResults from './components/AnalysisResults'
import LoadingState from './components/LoadingState'
import Footer from './components/Footer'

function App() {
  const [file, setFile] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  const handleFile = (selectedFile) => {
    setError(null)
    const allowed = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]
    if (!allowed.includes(selectedFile.type)) {
      setError('Please upload a PDF or DOCX file.')
      return
    }
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size must be under 5MB.')
      return
    }
    setFile(selectedFile)
    analyzeFile(selectedFile)
  }

  const analyzeFile = async (fileToAnalyze) => {
    setLoading(true)
    setAnalysis(null)
    setError(null)

    const formData = new FormData()
    formData.append('resume', fileToAnalyze)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        throw new Error('Analysis failed. Please try again.')
      }

      const data = await response.json()
      setAnalysis(data)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleReset = () => {
    setFile(null)
    setAnalysis(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {!analysis && !loading && (
          <UploadZone
            file={file}
            dragActive={dragActive}
            error={error}
            onDrag={handleDrag}
            onDrop={handleDrop}
            onFileSelect={handleFile}
            fileInputRef={fileInputRef}
          />
        )}

        {loading && <LoadingState fileName={file?.name} />}

        {analysis && !loading && (
          <AnalysisResults
            analysis={analysis}
            fileName={file?.name}
            onReset={handleReset}
          />
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App
