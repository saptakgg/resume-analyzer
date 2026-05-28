# ResumeIQ - AI Resume Analyzer

A modern, full-stack resume analysis application that provides instant, actionable feedback on your resume.

## Features

- **Upload & Analyze** - Drop a PDF or DOCX file for instant analysis
- **Overall Score** - 0-100 rating with visual progress ring
- **8 Category Scores** - Structure, Action Verbs, Achievements, Keywords, Readability, Professionalism, Length, Contact
- **Detailed Feedback** - Grouped by category with success/warning/error indicators
- **Stats Dashboard** - Word count, sections, verbs, metrics, skills detected
- **Download Report** - Export analysis as a text file
- **Mobile Responsive** - Works on all devices
- **Secure** - Files processed in-memory, never stored

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Vercel Serverless Functions |
| PDF Parsing | pdf-parse |
| DOCX Parsing | mammoth |

## Quick Start

### Option 1: Local Development

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/resume-analyzer.git
cd resume-analyzer

# Install dependencies
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..

# Start development servers
npm run dev
```

Open http://localhost:5173

### Option 2: Deploy to Vercel

1. Push to GitHub
2. Import in Vercel
3. Deploy (auto-configured)

See [DEPLOY.md](./DEPLOY.md) for detailed instructions.

## Project Structure

```
resume-analyzer/
├── api/
│   └── analyze.js          # Vercel serverless function
├── backend/
│   ├── server.js           # Express server (local dev)
│   ├── parser.js           # File parsing
│   ├── analyzer.js         # Resume analysis engine
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── UploadZone.jsx
│   │   │   ├── LoadingState.jsx
│   │   │   ├── AnalysisResults.jsx
│   │   │   ├── ScoreRing.jsx
│   │   │   ├── ScoreCard.jsx
│   │   │   ├── FeedbackList.jsx
│   │   │   ├── StatsGrid.jsx
│   │   │   ├── DownloadButton.jsx
│   │   │   └── Footer.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── vercel.json
├── package.json
├── DEPLOY.md
└── README.md
```

## Analysis Criteria

The analyzer evaluates resumes on:

1. **Structure** - Essential sections (Experience, Education, Skills)
2. **Action Verbs** - Dynamic verbs demonstrating impact
3. **Achievements** - Quantifiable metrics and numbers
4. **Keywords** - Industry-relevant skills and terms
5. **Readability** - Sentence length and clarity
6. **Professionalism** - Tone and language quality
7. **Length** - Appropriate word count
8. **Contact Info** - Email, phone, LinkedIn presence

## API Endpoint

```
POST /api/analyze
Content-Type: multipart/form-data

Body: resume (file)
Response: JSON analysis object
```

## License

MIT
