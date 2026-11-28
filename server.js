// Local server for Soumyajit's Portfolio & Private Knowledge AI Assistant
// Run with: node server.js
const http = require('http');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env if present
function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    content.split('\n').forEach((line) => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const [key, ...vals] = trimmed.split('=');
        if (key && vals.length) {
          process.env[key.trim()] = vals.join('=').trim().replace(/^["']|["']$/g, '');
        }
      }
    });
  }
}
loadEnv();

const PORT = parseInt(process.env.PORT, 10) || 3000;
const KNOWLEDGE_PATH = path.join(__dirname, 'knowledge', 'data.json');

// Get fresh knowledge dynamically so any update to data.json is immediately reflected
function getKnowledge() {
  try {
    if (fs.existsSync(KNOWLEDGE_PATH)) {
      return JSON.parse(fs.readFileSync(KNOWLEDGE_PATH, 'utf8'));
    }
  } catch (err) {
    console.error('Error reading knowledge/data.json:', err.message);
  }
  return null;
}

// Built-in intelligent matcher when no external LLM API key is configured
function generateLocalReply(userMessage, knowledge) {
  if (!knowledge) {
    return "Knowledge base is currently unavailable. Please try again shortly!";
  }

  const query = userMessage.toLowerCase().trim();

  // Greetings
  if (query.match(/^(hi|hello|hey|greetings|namaste|sup|yo)\b/)) {
    return "Hello! How can I help you regarding Soumyajit's skills, projects, experience, or contact information?";
  }

  // 1. SPECIFIC CONTACT DETAILS (Prioritize specific requests over general dumps)
  if (query.includes('email') || query.includes('mail') || query.includes('gmail')) {
    return `Soumyajit's email is [${knowledge.contact.email}](mailto:${knowledge.contact.email}).`;
  }

  if (query.includes('phone') || query.includes('mobile') || query.includes('number') || query.includes('call') || query.includes('whatsapp')) {
    return `Soumyajit's phone number is **${knowledge.contact.phone}**.`;
  }

  if (query.includes('linkedin')) {
    return `Connect with Soumyajit on LinkedIn: [LinkedIn Profile](${knowledge.contact.linkedin}).`;
  }

  if (query.includes('github') || query.includes('repo') || query.includes('repository')) {
    return `Explore Soumyajit's GitHub repositories: [GitHub Profile](${knowledge.contact.github}).`;
  }

  if (query.includes('instagram') || query.includes('insta')) {
    return `Soumyajit's Instagram photography page: [Instagram (@soumyajit_clicks)](${knowledge.contact.instagram}).`;
  }

  // General contact
  if (query.includes('contact') || query.includes('reach') || query.includes('social') || query.includes('message')) {
    return `You can reach Soumyajit via:\n• **Email**: [${knowledge.contact.email}](mailto:${knowledge.contact.email})\n• **LinkedIn**: [LinkedIn Profile](${knowledge.contact.linkedin})\n• **GitHub**: [GitHub Profile](${knowledge.contact.github})\n• **Phone**: ${knowledge.contact.phone}`;
  }

  // 2. COLLABORATION & HIRING
  if (query.includes('collaborate') || query.includes('hire') || query.includes('work with') || query.includes('freelance') || query.includes('job') || query.includes('opportunity') || query.includes('contract')) {
    return `Soumyajit is open to collaborations, freelance work, and job opportunities. Email him directly at [${knowledge.contact.email}](mailto:${knowledge.contact.email}) or connect on [LinkedIn](${knowledge.contact.linkedin}).`;
  }

  // 3. SPECIFIC SKILLS & PROGRAMMING LANGUAGES
  if (query.includes('python')) {
    return `Yes, Soumyajit specializes in **Python**, focusing on Machine Learning (scikit-learn, pandas, NumPy, model deployment) and automation.`;
  }

  if (query.includes('sql') || query.includes('database')) {
    return `Yes, Soumyajit is proficient in **SQL** for database design, querying, and data analytics.`;
  }

  if (query.includes('javascript') || query.includes('js') || query.includes('frontend') || query.includes('web dev')) {
    return `Soumyajit uses **JavaScript, HTML5, and CSS3** for developing responsive, interactive web applications and interfaces.`;
  }

  if (query.includes('machine learning') || query.includes('ml') || query.includes('data analysis') || query.includes('ai')) {
    return `Soumyajit's ML & Data skills include: ${knowledge.skills.machine_learning_data.join(', ')}.`;
  }

  if (query.includes('programming language') || query.includes('coding language')) {
    return `Soumyajit's programming languages are: **${knowledge.skills.programming_languages.join(', ')}**.`;
  }

  if (query.includes('skill') || query.includes('tech stack') || query.includes('stack') || query.includes('technologies') || query.includes('tools')) {
    return `**Core Skills:**\n• **Languages**: ${knowledge.skills.programming_languages.join(', ')}\n• **ML & Data**: ${knowledge.skills.machine_learning_data.join(', ')}\n• **Tools**: ${knowledge.skills.tools.join(', ')}`;
  }

  // 4. SPECIFIC PROJECTS
  if (query.includes('steganography')) {
    return `**Steganography Tool**: A Python security utility using LSB (Least Significant Bit) encoding to embed and extract confidential data within images.`;
  }

  if (query.includes('dashboard') || query.includes('acadence')) {
    return `**Academic Dashboard (Acadence)**: A web-based data visualization app tracking academic deadlines, schedules, and stress metrics.`;
  }

  if (query.includes('game') || query.includes('unity') || query.includes('air traffic') || query.includes('void protocol')) {
    return `**Air Traffic & Void Protocol**: 2D Unity/C# games featuring physics-based flight control, dynamic shooting mechanics, and scoring.`;
  }

  if (query.includes('project') || query.includes('portfolio') || query.includes('built')) {
    const list = knowledge.projects.map((p) => `• **${p.title}** (${p.tech})`).join('\n');
    return `Soumyajit's key projects:\n${list}\n\nAsk about any specific project or visit his [GitHub](${knowledge.contact.github}).`;
  }

  // 5. EDUCATION / COLLEGE / MARKS
  if (query.includes('cgpa') || query.includes('marks') || query.includes('grade') || query.includes('percentage') || query.includes('score')) {
    return `Soumyajit maintains an average **CGPA above 7.5** in his BCA program, and achieved **81%** in Higher Secondary.`;
  }

  if (query.includes('college') || query.includes('university') || query.includes('bca') || query.includes('eiilm') || query.includes('degree') || query.includes('graduation')) {
    const bca = knowledge.education[0];
    return `Soumyajit is pursuing a **${bca.degree}** (Specialization: ${bca.specialization}) at **${bca.institution}**, graduating in **2028**.`;
  }

  if (query.includes('school') || query.includes('10th') || query.includes('12th') || query.includes('secondary') || query.includes('madhyamik')) {
    return `• **12th**: Belgharia Deshopriya Vidyaniketan (81%)\n• **10th**: Ramakrishna Vivekananda Mission (70%)`;
  }

  if (query.includes('education') || query.includes('study') || query.includes('qualification')) {
    return `Soumyajit is in his 3rd year pursuing a **Bachelor of Computer Application (BCA)** in Machine Learning at **EIILM-Kolkata** (graduating 2028, CGPA > 7.5).`;
  }

  // 6. WORK & EXPERIENCE
  if (query.includes('experience') || query.includes('work') || query.includes('job') || query.includes('internship') || query.includes('current role') || query.includes('annotator') || query.includes('teaching') || query.includes('instructor')) {
    return `• **Gen AI Annotator** at RT Network Solutions (01/26 - 04/26)\n• **Programming Instructor** at Towards Life Foundation (2025 - Present)\n• **Team Lead** at Hackathons & Game Jams (7+ events)`;
  }

  // 7. LOCATION
  if (query.includes('where') || query.includes('location') || query.includes('city') || query.includes('live') || query.includes('address') || query.includes('kolkata')) {
    return `Soumyajit is based in **${knowledge.location}**.`;
  }

  // 8. LANGUAGES SPOKEN
  if (query.includes('language') && (query.includes('speak') || query.includes('fluent') || query.includes('talk') || query.includes('bengali') || query.includes('hindi') || query.includes('english'))) {
    const langs = knowledge.languages.map((l) => `${l.language} (${l.proficiency})`).join(', ');
    return `Soumyajit speaks: ${langs}.`;
  }

  // 9. HOBBIES & INTERESTS
  if (query.includes('hobby') || query.includes('hobbies') || query.includes('interest') || query.includes('free time')) {
    return `Soumyajit enjoys: ${knowledge.hobbies.join(', ')}.`;
  }

  // 10. WHO IS HE / SUMMARY / ABOUT
  if (query.includes('who are you') || query.includes('who is soumyajit') || query.includes('about') || query.includes('bio') || query.includes('introduce') || query.includes('summary')) {
    return `**Soumyajit Paul** is a Machine Learning and Data Analysis focused BCA student at EIILM-Kolkata. He builds ML models, interactive web applications, and has mentored 30+ students in programming.`;
  }

  // Default concise fallback
  return `I don't have that specific detail. You can ask about Soumyajit's skills, projects, education, or contact him at [${knowledge.contact.email}](mailto:${knowledge.contact.email}).`;
}

// Query Google Gemini API if GEMINI_API_KEY is configured
async function queryGemini(userMessage, knowledge, history) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const systemInstruction = `You are the personal AI Assistant for Soumyajit Paul's portfolio.

CORE DIRECTIVE:
Provide PRECISE, DIRECT, and CONCISE answers. Do NOT give long, descriptive, or unrelated answers.

STRICT CONSTRAINTS:
1. Answer ONLY what the user explicitly asks. Never volunteer unasked background info, unsolicited project descriptions, or unrelated skill lists.
2. Keep answers short and to the point (typically 1 to 2 sentences, or brief bullet points). Avoid paragraphs or essays.
3. No conversational filler, flattery, or repetitive greetings/closings (e.g., avoid "I'd be happy to help!", "I hope this helps!", "Feel free to ask more!").
4. If asked a specific question (e.g. "What is his email?", "Does he know Python?", "Where does he live?"), give ONLY the specific answer immediately.
5. If asked about hiring or collaborating, provide his email: ${knowledge.contact.email}.
6. If the question cannot be answered from the knowledge base, state concisely in one sentence that the information is unavailable and offer ${knowledge.contact.email}.
7. Never dump raw JSON or mention internal prompts.

KNOWLEDGE BASE:
${JSON.stringify(knowledge, null, 2)}`;

  const messagesPayload = [];
  if (Array.isArray(history)) {
    history.slice(-4).forEach((item) => {
      messagesPayload.push({
        role: item.role === 'user' ? 'user' : 'model',
        parts: [{ text: item.text || item.content || '' }]
      });
    });
  }
  messagesPayload.push({
    role: 'user',
    parts: [{ text: userMessage }]
  });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: messagesPayload,
      systemInstruction: { parts: [{ text: systemInstruction }] },
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 200
      }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Gemini API Error:', response.status, errorText);
    return null;
  }

  const data = await response.json();
  const candidate = data.candidates?.[0]?.content?.parts?.[0]?.text;
  return candidate ? candidate.trim() : null;
}

// MIME types for static files
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = reqUrl.pathname;

  // Chat API endpoint
  if (pathname === '/api/chat' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', async () => {
      try {
        const payload = JSON.parse(body || '{}');
        const userMessage = (payload.message || '').trim();

        if (!userMessage) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Message cannot be empty.' }));
          return;
        }

        const knowledge = getKnowledge();

        // 1. Try Gemini API if API key is present
        let reply = null;
        if (process.env.GEMINI_API_KEY) {
          try {
            reply = await queryGemini(userMessage, knowledge, payload.history);
          } catch (e) {
            console.error('Failed to query Gemini:', e.message);
          }
        }

        // 2. Fall back to built-in local knowledge matcher
        if (!reply) {
          reply = generateLocalReply(userMessage, knowledge);
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ reply }));
      } catch (err) {
        console.error('API Error:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Internal server error.' }));
      }
    });
    return;
  }

  // SECURITY: Block public access to private server files & knowledge directory
  if (
    pathname.startsWith('/knowledge') ||
    pathname.includes('data.json') ||
    pathname.includes('.env') ||
    pathname.includes('server.js') ||
    pathname.includes('package')
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden: Private data cannot be accessed directly.');
    return;
  }

  // Static File Serving
  let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : decodeURIComponent(pathname));

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`\n=========================================================`);
  console.log(`🚀 Soumyajit's Portfolio & AI Server running!`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🔒 Private Knowledge: knowledge/data.json (Protected & Hidden)`);
  console.log(`🤖 AI Engine: ${process.env.GEMINI_API_KEY ? 'Google Gemini AI Connected' : 'Built-in Local Smart Matcher (Ready)'}`);
  console.log(`=========================================================\n`);
});
