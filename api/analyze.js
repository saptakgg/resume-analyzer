import formidable from 'formidable';
import fs from 'fs';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

export const config = {
  api: {
    bodyParser: false,
  },
};

const parseFile = async (filepath, mimetype) => {
  const buffer = fs.readFileSync(filepath);

  if (mimetype === 'application/pdf') {
    const data = await pdfParse(buffer);
    return data.text;
  }

  if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  throw new Error('Unsupported file format');
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const form = formidable({
      maxFileSize: 5 * 1024 * 1024,
      keepExtensions: true,
    });

    const [fields, files] = await form.parse(req);

    const file = files.resume?.[0] || files.resume;
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const allowed = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowed.includes(file.mimetype)) {
      return res.status(400).json({ error: 'Only PDF and DOCX files are allowed' });
    }

    const text = await parseFile(file.filepath, file.mimetype);
    const analysis = analyzeResume(text);

    res.status(200).json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze resume. Please try again.' });
  }
}

// Include the analyzer function directly in the serverless function
const ACTION_VERBS = [
  'achieved', 'administered', 'analyzed', 'built', 'collaborated', 'consolidated',
  'coordinated', 'created', 'delivered', 'demonstrated', 'designed', 'developed',
  'directed', 'drove', 'eliminated', 'enabled', 'established', 'executed',
  'expanded', 'facilitated', 'generated', 'grew', 'headed', 'implemented',
  'improved', 'increased', 'initiated', 'innovated', 'introduced', 'launched',
  'led', 'managed', 'maximized', 'mentored', 'negotiated', 'optimized',
  'orchestrated', 'originated', 'overhauled', 'pioneered', 'planned', 'produced',
  'programmed', 'proposed', 'reduced', 'refactored', 'reorganized', 'resolved',
  'revamped', 'scaled', 'spearheaded', 'streamlined', 'strengthened', 'supervised',
  'transformed', 'unified', 'utilized'
];

const SECTIONS = [
  'experience', 'education', 'skills', 'summary', 'objective',
  'projects', 'certifications', 'awards', 'publications', 'languages',
  'volunteer', 'interests', 'references'
];

const COMMON_SKILLS = [
  'javascript', 'python', 'java', 'typescript', 'react', 'node', 'sql', 'aws',
  'docker', 'kubernetes', 'git', 'agile', 'scrum', 'html', 'css', 'angular',
  'vue', 'mongodb', 'postgresql', 'redis', 'graphql', 'rest', 'api', 'ci/cd',
  'machine learning', 'data analysis', 'project management', 'communication',
  'leadership', 'problem solving', 'teamwork', 'analytical', 'strategic'
];

function analyzeResume(text) {
  const lowerText = text.toLowerCase();
  const lines = text.split('\n').filter(l => l.trim());
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 5);

  const scores = {};
  const feedback = [];

  // 1. Length Analysis
  const wordCount = words.length;
  if (wordCount < 200) {
    scores.length = 30;
    feedback.push({ category: 'Length', type: 'error', message: 'Resume is too short. Aim for 400-600 words minimum.' });
  } else if (wordCount < 400) {
    scores.length = 60;
    feedback.push({ category: 'Length', type: 'warning', message: 'Resume could be more detailed. Consider expanding key sections.' });
  } else if (wordCount <= 800) {
    scores.length = 100;
    feedback.push({ category: 'Length', type: 'success', message: 'Good resume length - detailed but concise.' });
  } else if (wordCount <= 1200) {
    scores.length = 80;
    feedback.push({ category: 'Length', type: 'warning', message: 'Resume is getting lengthy. Consider trimming less relevant content.' });
  } else {
    scores.length = 50;
    feedback.push({ category: 'Length', type: 'error', message: 'Resume is too long. Keep it to 1-2 pages.' });
  }

  // 2. Section Detection
  const foundSections = [];
  const missingSections = [];
  for (const section of SECTIONS) {
    const regex = new RegExp(`\\b${section}\\b`, 'i');
    if (regex.test(text)) {
      foundSections.push(section);
    }
  }

  const essentialSections = ['experience', 'education', 'skills'];
  for (const s of essentialSections) {
    if (!foundSections.includes(s)) {
      missingSections.push(s);
    }
  }

  if (missingSections.length === 0) {
    scores.sections = 100;
    feedback.push({ category: 'Structure', type: 'success', message: 'All essential sections found (Experience, Education, Skills).' });
  } else {
    scores.sections = Math.max(30, 100 - missingSections.length * 25);
    feedback.push({ category: 'Structure', type: 'error', message: `Missing essential sections: ${missingSections.join(', ')}.` });
  }

  if (foundSections.length >= 5) {
    feedback.push({ category: 'Structure', type: 'success', message: 'Comprehensive section coverage with multiple relevant areas.' });
  }

  // 3. Action Verbs
  const foundActionVerbs = [];
  for (const verb of ACTION_VERBS) {
    if (lowerText.includes(verb)) {
      foundActionVerbs.push(verb);
    }
  }
  const actionVerbScore = Math.min(100, Math.round((foundActionVerbs.length / 8) * 100));
  scores.actionVerbs = actionVerbScore;

  if (foundActionVerbs.length >= 8) {
    feedback.push({ category: 'Impact', type: 'success', message: `Strong use of ${foundActionVerbs.length} action verbs. Great for demonstrating impact.` });
  } else if (foundActionVerbs.length >= 4) {
    feedback.push({ category: 'Impact', type: 'warning', message: `Found ${foundActionVerbs.length} action verbs. Try to use more to strengthen your descriptions.` });
  } else {
    feedback.push({ category: 'Impact', type: 'error', message: `Only ${foundActionVerbs.length} action verbs found. Use more dynamic verbs like: led, implemented, achieved, developed.` });
  }

  // 4. Quantifiable Achievements
  const numberPattern = /\d+[%k$]|[₹$]\d+|\d+\s*(percent|years|months|users|clients|projects|team|people)/gi;
  const quantifiables = text.match(numberPattern) || [];
  const quantScore = Math.min(100, quantifiables.length * 15);
  scores.quantifiables = quantScore;

  if (quantifiables.length >= 5) {
    feedback.push({ category: 'Achievements', type: 'success', message: `Found ${quantifiables.length} quantifiable achievements. Numbers make your impact concrete.` });
  } else if (quantifiables.length >= 2) {
    feedback.push({ category: 'Achievements', type: 'warning', message: 'Some metrics found, but try to quantify more achievements with specific numbers.' });
  } else {
    feedback.push({ category: 'Achievements', type: 'error', message: 'No quantifiable achievements detected. Add numbers, percentages, or metrics to demonstrate impact.' });
  }

  // 5. Skills Relevance
  const foundSkills = [];
  for (const skill of COMMON_SKILLS) {
    if (lowerText.includes(skill)) {
      foundSkills.push(skill);
    }
  }
  const skillsScore = Math.min(100, Math.round((foundSkills.length / 5) * 100));
  scores.skills = skillsScore;

  if (foundSkills.length >= 8) {
    feedback.push({ category: 'Keywords', type: 'success', message: `Strong keyword presence with ${foundSkills.length} relevant skills detected.` });
  } else if (foundSkills.length >= 3) {
    feedback.push({ category: 'Keywords', type: 'warning', message: `Found ${foundSkills.length} skills. Consider adding more industry-relevant keywords.` });
  } else {
    feedback.push({ category: 'Keywords', type: 'error', message: 'Very few relevant keywords found. Research job postings and include matching skills.' });
  }

  // 6. Readability
  const avgWordsPerSentence = words.length / Math.max(sentences.length, 1);
  const avgCharsPerWord = words.reduce((sum, w) => sum + w.length, 0) / words.length;

  if (avgWordsPerSentence <= 20 && avgCharsPerWord <= 6) {
    scores.readability = 100;
    feedback.push({ category: 'Readability', type: 'success', message: 'Excellent readability - clear and concise writing.' });
  } else if (avgWordsPerSentence <= 25) {
    scores.readability = 75;
    feedback.push({ category: 'Readability', type: 'warning', message: 'Some sentences could be shorter. Aim for 15-20 words per sentence.' });
  } else {
    scores.readability = 50;
    feedback.push({ category: 'Readability', type: 'error', message: 'Sentences are too long. Break them into shorter, punchier statements.' });
  }

  // 7. Professionalism
  let professionalismScore = 100;
  const unprofessional = ['awesome', 'cool', 'stuff', 'things', 'basically', 'actually', 'really', 'very', 'just'];
  const foundUnprofessional = unprofessional.filter(w => lowerText.includes(w));
  if (foundUnprofessional.length > 0) {
    professionalismScore -= foundUnprofessional.length * 10;
    feedback.push({ category: 'Professionalism', type: 'warning', message: `Found casual language: "${foundUnprofessional.join('", "')}". Use more professional alternatives.` });
  }

  // Check for first person
  const firstPerson = (lowerText.match(/\b(i |my |me |i'm |i've )/g) || []).length;
  if (firstPerson > 5) {
    professionalismScore -= 15;
    feedback.push({ category: 'Professionalism', type: 'warning', message: 'Resume uses first person frequently. Professional resumes typically use implied first person.' });
  }

  scores.professionalism = Math.max(30, professionalismScore);

  // 8. Contact Info
  const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text);
  const hasPhone = /[\+]?[\d\s\-\(\)]{10,}/.test(text);
  const hasLinkedIn = /linkedin/i.test(text);

  let contactScore = 0;
  if (hasEmail) contactScore += 40;
  if (hasPhone) contactScore += 30;
  if (hasLinkedIn) contactScore += 30;

  scores.contact = contactScore;

  if (contactScore === 100) {
    feedback.push({ category: 'Contact', type: 'success', message: 'Complete contact information with email, phone, and LinkedIn.' });
  } else if (contactScore >= 70) {
    feedback.push({ category: 'Contact', type: 'warning', message: 'Consider adding LinkedIn profile to your contact information.' });
  } else {
    feedback.push({ category: 'Contact', type: 'error', message: 'Missing essential contact information. Include email and phone number.' });
  }

  // Calculate overall score
  const weights = {
    sections: 0.20,
    actionVerbs: 0.15,
    quantifiables: 0.15,
    skills: 0.15,
    readability: 0.10,
    professionalism: 0.10,
    length: 0.05,
    contact: 0.10
  };

  let overallScore = 0;
  for (const [key, weight] of Object.entries(weights)) {
    overallScore += (scores[key] || 0) * weight;
  }
  overallScore = Math.round(overallScore);

  // Get rating
  let rating;
  if (overallScore >= 90) rating = 'Excellent';
  else if (overallScore >= 75) rating = 'Good';
  else if (overallScore >= 60) rating = 'Fair';
  else if (overallScore >= 40) rating = 'Needs Work';
  else rating = 'Poor';

  // Generate summary
  const strengths = feedback.filter(f => f.type === 'success').map(f => f.message);
  const improvements = feedback.filter(f => f.type !== 'success').map(f => f.message);

  return {
    overallScore,
    rating,
    scores,
    feedback,
    strengths,
    improvements,
    stats: {
      wordCount,
      sections: foundSections.length,
      actionVerbs: foundActionVerbs.length,
      quantifiables: quantifiables.length,
      skills: foundSkills.length
    },
    foundSections,
    foundSkills,
    foundActionVerbs: foundActionVerbs.slice(0, 10)
  };
}
