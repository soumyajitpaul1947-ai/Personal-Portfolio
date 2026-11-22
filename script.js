const skills = [
  { name: 'UI / UX Design', level: 'Expert', percent: 90, description: 'Designing user-centered interfaces, prototypes, and experience flows.' },
  { name: 'Responsive Web', level: 'Advanced', percent: 72, description: 'Mobile-first layouts, accessible components, and modern HTML/CSS patterns.' },
  { name: 'JavaScript / TypeScript', level: 'Advanced', percent: 58, description: 'Building interactive logic, animations, and maintainable frontend architecture.' },
  { name: 'React / Vue', level: 'Proficient', percent: 44, description: 'Component-driven applications with polished state handling and reusable design systems.' },
];

const certificates = [
  {
    title: 'Machine Learning with Python',
    issuer: 'Devtown',
    date: '2026',
    description: 'Successfully completed the "Machine Learning with Python" course by Devtown.',
    proofImage:
      'Certificates/ML Mastery.jpg',
  },
  {
    title: 'Prompt Engineering',
    issuer: 'Infosys',
    date: '2025',
    description: 'Certificate for successfully completing the “Prompt Engineering for Developers” course from Infosys Springboard.',
    proofImage:
      'Certificates/Prompt Engineering.jpg',
  },
  {
    title: 'Vibe Coding 101',
    issuer: 'Replit',
    date: '2025',
    description: 'Completed "Vibe Coding 101 with Replit" by Replit.',
    proofImage:
      'Certificates/Vibe coding 101.png',
  },
  {
    title: 'Introduction to Cloud Computing',
    issuer: 'Infosys',
    date: '2025',
    description: 'Successfully completed the "Introduction to Cloud Computing" course by Infosys.',
    proofImage:
      'Certificates/Introduction to Cloud Computing.jpg',
  },
  {
    title: 'Data Analytics using Excel',
    issuer: 'Upgrad',
    date: '2025',
    description: 'successfully completed the Data Analysis using Excel course from upGrad.',
    proofImage:
      'Certificates/Data Analysis for Excel.jpg',
  },
  {
    title: 'Python Fundamentals',
    issuer: 'Infosys',
    date: '2025',
    description: 'I have successfully completed the Python Fundamentals course from Infosys Springboard.',
    proofImage:
      'Certificates/Python Fundamentals.jpg',
  },
  {
    title: 'Presentation Creation',
    issuer: 'Coursera',
    date: '2025',
    description: 'Successfully upskilled in the "Presentation Creation" course by Coursera.',
    proofImage:
      'Certificates/Presentation Creation.jpg',
  },
  {
    title: 'SQL for Analytics',
    issuer: 'Devtown',
    date: '2025',
    description: 'Verified certificate for completing a full Bootcamp SQL FOR ANALYST: QUERY YOUR WAY TO INSIGHTS program.',
    proofImage: 
      'Certificates/SQL for Analyst.jpg',
  }
];

const projects = [
  {
    title: 'Weather Dashboard',
    category: 'Dashboard',
    summary: 'A dashboard interface for tracking weather conditions, forecasts, and related information.',
    details:
      'Built using a modern front-end stack with responsive components, and live weather data visualizations.',
    tags: ['Design System', 'Responsive', 'Data Driven'],
  },
  {
    title: 'Acadence',
    category: 'Web App',
    summary: 'A modern web application for Planning academic schedules, for a steady and calm semester.',
    details:
      'Designed and developed a web application to help students plan their academic schedules and syllabus along with their time management efficiently.',
    tags: ['Interaction', 'Ai', 'Academic Planning'],
  },
  {
    title: 'Photography Portfolio',
    category: 'Dashboard',
    summary: 'A visually rich portfolio showcasing photography work, galleries.',
    details:
      'Implemented searchable photography galleries with responsive design with professional aesthetics.',
    tags: ['UX Research', 'Front-End', 'Accessibility'],
  },
  {
    title: 'Portfolio Showcase',
    category: 'Dashboard',
    summary: 'A dynamic portfolio site highlighting featured work, Skills, certificates, and Projects.',
    details:
      'Created a modular portfolio platform with project filters, interactive cards, Fun games,and a strong self identity.',
    tags: ['Personal', 'UI Design', 'Performance'],
  },
];

const categories = ['All', ...new Set(projects.map((project) => project.category))];

const skillsGrid = document.getElementById('skillsGrid');
const certificatesGrid = document.getElementById('certificatesGrid');
const projectFilters = document.getElementById('projectFilters');
const projectsGrid = document.getElementById('projectsGrid');
const projectModal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const certificateGameProgress = document.getElementById('certificateGameProgress');
const certificateContent = document.getElementById('certificateContent');
const certificateSection = document.getElementById('certificates');
const projectGameStatus = document.getElementById('projectGameStatus');
const projectContent = document.getElementById('projectContent');
const projectSection = document.getElementById('projects');
const puzzleButtons = document.querySelectorAll('.puzzle-btn');
const certificateCodeInput = document.getElementById('certificateCodeInput');
const certificateCodeBtn = document.getElementById('certificateCodeBtn');
const customCursor = document.getElementById('customCursor');
const socialDoors = document.querySelectorAll('.social-door');
const contactRevealBtn = document.getElementById('contactRevealBtn');
const contactSecretText = document.getElementById('contactSecretText');
const certificateModalOverlay = document.getElementById('certificateModalOverlay');
const certificateModalImage = document.getElementById('certificateModalImage');
const certificateModalTitle = document.getElementById('certificateModalTitle');
const certificateModalClose = document.getElementById('certificateModalClose');
const contactForm = document.getElementById('contactForm');
const contactFormStatus = document.getElementById('contactFormStatus');

function buildSkills() {
  skillsGrid.innerHTML = skills
    .map(
      (skill) => `
      <article class="skill-card" tabindex="0">
        <div>
          <h3>${skill.name}</h3>
          <p class="skill-teaser">${skill.level} expertise · ${skill.percent}% mastery</p>
          <p class="skill-detail">${skill.description}</p>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" data-percent="${skill.percent}"></div>
        </div>
      </article>
    `
    )
    .join('');
}

function buildCertificates() {
  certificatesGrid.innerHTML = certificates
    .map(
      (certificate) => `
      <article class="certificate-card">
        <span>Certificate</span>
        <h3>${certificate.title}</h3>
        <p>${certificate.description}</p>
        <div class="skill-meta">
          <span>${certificate.issuer}</span>
          <span>${certificate.date}</span>
        </div>
        ${certificate.proofImage ? `<button class="button button-secondary certificate-proof" type="button" data-proof-image="${certificate.proofImage}" data-title="${certificate.title}">View proof</button>` : ''}
      </article>
    `
    )
    .join('');
}

function buildFilters() {
  projectFilters.innerHTML = categories
    .map(
      (category, index) => `
      <button type="button" class="filter-button${index === 0 ? ' active' : ''}" data-category="${category}">
        ${category}
      </button>
    `
    )
    .join('');

  projectFilters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-button');
    if (!button) return;
    const category = button.dataset.category;
    setActiveFilter(button);
    renderProjects(category);
  });
}

function setActiveFilter(button) {
  const buttons = projectFilters.querySelectorAll('.filter-button');
  buttons.forEach((btn) => btn.classList.remove('active'));
  button.classList.add('active');
}

function renderProjects(category = 'All') {
  const filtered = category === 'All' ? projects : projects.filter((project) => project.category === category);
  projectsGrid.innerHTML = filtered
    .map(
      (project, index) => `
      <article class="project-card">
        <div>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="project-meta">
            <span class="project-chip">${project.category}</span>
            ${project.tags.slice(0, 2).map((tag) => `<span class="project-chip">${tag}</span>`).join('')}
          </div>
        </div>
        <button class="button button-secondary" type="button" data-index="${index}">View details</button>
      </article>
    `
    )
    .join('');

  projectsGrid.querySelectorAll('button[data-index]').forEach((button) => {
    button.addEventListener('click', () => {
      openProjectModal(filtered[button.dataset.index]);
    });
  });
}

function openProjectModal(project) {
  modalContent.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.details}</p>
    <div class="modal-details">
      <div>
        <strong>Category</strong>
        <p>${project.category}</p>
      </div>
      <div>
        <strong>Highlights</strong>
        <p>${project.tags.join(', ')}</p>
      </div>
    </div>
    <div class="modal-tags">
      ${project.tags.map((tag) => `<span class="modal-tag">${tag}</span>`).join('')}
    </div>
  `;
  projectModal.classList.add('active');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeProjectModal() {
  projectModal.classList.remove('active');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function setupModalEvents() {
  closeModal.addEventListener('click', closeProjectModal);
  projectModal.addEventListener('click', (event) => {
    if (event.target === projectModal) {
      closeProjectModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectModal.classList.contains('active')) {
      closeProjectModal();
    }
  });
}

function setupNavigationToggle() {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen.toString());
  });
  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupCustomCursor() {
  if (!customCursor) return;

  let mouseX = -100;
  let mouseY = -100;
  let rafScheduled = false;

  window.addEventListener(
    'mousemove',
    (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (customCursor.style.opacity !== '1') {
        customCursor.style.opacity = '1';
      }

      if (!rafScheduled) {
        rafScheduled = true;
        window.requestAnimationFrame(() => {
          customCursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
          rafScheduled = false;
        });
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    customCursor.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    customCursor.style.opacity = '1';
  });

  document.addEventListener('mouseover', (event) => {
    const target = event.target.closest('button, a, .social-door, .filter-button, .project-card button, [role="button"]');
    if (target) {
      customCursor.classList.add('cursor-active');
    }
  });

  document.addEventListener('mouseout', (event) => {
    const target = event.target.closest('button, a, .social-door, .filter-button, .project-card button, [role="button"]');
    if (target) {
      customCursor.classList.remove('cursor-active');
    }
  });
}

function setupScrollSphere() {
  const sphere = document.querySelector('.scroll-sphere');
  if (!sphere) return;

  let ticking = false;
  const updateSphere = () => {
    const scrollProgress = window.scrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const sphereY = scrollProgress * Math.min(window.innerHeight * 1.7, 1100) - window.innerHeight * 0.35;
    sphere.style.setProperty('--sphere-y', `${sphereY}px`);
    sphere.style.setProperty('--sphere-rotation', `${scrollProgress * 180}deg`);
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateSphere);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('pointermove', (event) => {
    const offset = (event.clientX / window.innerWidth - 0.5) * 26;
    sphere.style.setProperty('--sphere-x', `${offset}px`);
  }, { passive: true });
  updateSphere();
}

function setupGlitchHeadings() {
  document.querySelectorAll('h1, .section-heading h2, .contact-grid h2').forEach((heading) => {
    heading.classList.add('glitch-heading');
  });
}

function setupContactForm() {
  if (!contactForm || !contactFormStatus) return;

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      contactFormStatus.textContent = 'Please complete all fields before sending.';
      contactFormStatus.className = 'contact-form-status is-error';
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    contactFormStatus.textContent = 'Opening your email app with the message ready to send...';
    contactFormStatus.className = 'contact-form-status is-success';
    window.location.href = `mailto:soumyajitpaul1947@gmail.com?subject=${subject}&body=${body}`;
  });
}

function setupSocialDoors() {
  socialDoors.forEach((door) => {
    door.addEventListener('click', () => {
      const link = door.dataset.link;
      door.classList.add('active');
      door.setAttribute('aria-pressed', 'true');
      setTimeout(() => {
        window.open(link, '_blank', 'noopener');
      }, 280);
    });

    door.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        door.click();
      }
    });
  });
}

function setupCertificateCarousel() {
  // 3D tilt effects removed to ensure a stable layout and prevent vibrating on hover
}

function setupCertificateProofPopups() {
  if (!certificateModalOverlay || !certificateModalImage || !certificateModalTitle || !certificateModalClose) return;

  const openCertificatePopup = (title, imageUrl) => {
    certificateModalTitle.textContent = title || 'Certificate preview';
    certificateModalImage.src = imageUrl;
    certificateModalImage.alt = `${title} proof`;
    certificateModalOverlay.classList.add('active');
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  };

  const closeCertificatePopup = () => {
    certificateModalOverlay.classList.remove('active');
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    certificateModalImage.src = '';
  };

  certificatesGrid.addEventListener('click', (event) => {
    const button = event.target.closest('.certificate-proof');
    if (!button) return;
    const imageUrl = button.dataset.proofImage;
    const title = button.dataset.title;
    if (!imageUrl) return;
    openCertificatePopup(title, imageUrl);
  });

  certificateModalOverlay.addEventListener('click', (event) => {
    if (event.target === certificateModalOverlay) {
      closeCertificatePopup();
    }
  });

  certificateModalClose.addEventListener('click', closeCertificatePopup);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && certificateModalOverlay.classList.contains('active')) {
      closeCertificatePopup();
    }
  });
}

function setupContactUnlock() {
  if (!contactRevealBtn || !contactSecretText) return;
  contactRevealBtn.addEventListener('click', () => {
    contactSecretText.textContent = 'Email unlocked: soumyajit@example.com';
    contactRevealBtn.textContent = 'Contact revealed';
    contactRevealBtn.disabled = true;
  });
}

function animateSectionReveal(element) {
  element.classList.add('visible');
}

function setupSectionGames() {
  let certificateHits = 0;
  const certificateGoal = 2;

  const unlockCertificateSection = () => {
    certificateSection.classList.add('unlocked');
    certificateContent.classList.remove('locked');
    certificateCodeInput.disabled = true;
    certificateCodeBtn.disabled = true;
    certificateCodeInput.classList.add('is-success');
    certificateGameProgress.textContent = 'Unlocked! Certificates are ready.';
    animateSectionReveal(certificateContent);
    certificateCodeBtn?.closest('.section-unlock-overlay')?.classList.add('fade-out');
  };

  const validateCertificateCode = () => {
    if (!certificateCodeInput) return;
    const inputValue = certificateCodeInput.value.trim().replace(/\s+/g, '').toLowerCase();
    const accepted = [
      'console.log(\'cert\')',
      'console.log("cert")',
      'console.log(cert)',
      'console.logcert',
      'cert',
    ].map((value) => value.replace(/\s+/g, '').toLowerCase());

    if (accepted.includes(inputValue)) {
      unlockCertificateSection();
    } else {
      certificateGameProgress.textContent = 'Try again — use console.log and the word cert.';
      certificateCodeInput.classList.add('is-error');
    }
  };

  if (certificateCodeBtn) {
    certificateCodeBtn.addEventListener('click', validateCertificateCode);
  }

  if (certificateCodeInput) {
    certificateCodeInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        validateCertificateCode();
      }
    });
  }

  puzzleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const isCorrect = button.dataset.answer === 'launch';
      if (isCorrect) {
        button.classList.add('is-correct');
        projectGameStatus.textContent = 'Correct! Projects are unlocked.';
        projectSection.classList.add('unlocked');
        projectContent.classList.remove('locked');
        animateSectionReveal(projectContent);
        button.closest('.section-unlock-overlay')?.classList.add('fade-out');
      } else {
        projectGameStatus.textContent = 'Try again — think of a word that means “to begin.”';
      }
    });
  });
}

function animateProgressBars() {
  const progressBars = document.querySelectorAll('.progress-fill');
  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const percent = element.dataset.percent || '0';
          element.style.width = `${percent}%`;
          observerInstance.unobserve(element);
        }
      });
    },
    { threshold: 0.2 }
  );
  progressBars.forEach((bar) => observer.observe(bar));
}

function setupNativeAIChatbot() {
  const launcher = document.getElementById('aiChatLauncher');
  const chatWindow = document.getElementById('aiChatWindow');
  const messagesContainer = document.getElementById('aiChatMessages');
  const form = document.getElementById('aiChatForm');
  const input = document.getElementById('aiChatInput');
  const sendBtn = document.getElementById('aiChatSendBtn');
  const closeBtn = document.getElementById('aiChatCloseBtn');
  const clearBtn = document.getElementById('aiChatClearBtn');
  const suggestions = document.getElementById('aiChatSuggestions');
  const contactCard = document.getElementById('openChatbotCard');

  if (!launcher || !chatWindow || !form || !input || !messagesContainer) return;

  let conversationHistory = [];
  let isSending = false;

  // Safe formatting for assistant replies (bold, links, lists, paragraphs)
  function formatMarkdown(text) {
    if (!text) return '';
    let escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Bold: **text**
    escaped = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Markdown Links: [label](url)
    escaped = escaped.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );

    // Bulleted lists and paragraphs
    const lines = escaped.split('\n');
    let inList = false;
    const formatted = [];

    for (let line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith('• ') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        if (!inList) {
          formatted.push('<ul>');
          inList = true;
        }
        formatted.push(`<li>${trimmed.substring(2)}</li>`);
      } else {
        if (inList) {
          formatted.push('</ul>');
          inList = false;
        }
        if (trimmed) {
          formatted.push(`<p>${line}</p>`);
        }
      }
    }
    if (inList) formatted.push('</ul>');

    return formatted.join('');
  }

  function appendMessage(text, sender = 'bot') {
    const msgEl = document.createElement('div');
    msgEl.className = `chat-msg chat-msg-${sender}`;
    if (sender === 'user') {
      msgEl.textContent = text;
    } else {
      msgEl.innerHTML = formatMarkdown(text);
    }
    messagesContainer.appendChild(msgEl);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return msgEl;
  }

  function showTypingIndicator() {
    const typingEl = document.createElement('div');
    typingEl.className = 'chat-msg chat-msg-bot chat-typing';
    typingEl.id = 'chatTypingIndicator';
    typingEl.innerHTML = '<span></span><span></span><span></span>';
    messagesContainer.appendChild(typingEl);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function removeTypingIndicator() {
    const el = document.getElementById('chatTypingIndicator');
    if (el) el.remove();
  }

  function initWelcomeMessage() {
    messagesContainer.innerHTML = '';
    conversationHistory = [];
    appendMessage(
      `Hello! 👋 I'm **Soumyajit's AI Assistant**.\n\nI have complete knowledge of his machine learning work, Python projects, academic background at EIILM-Kolkata, and how to get in touch for collaborations or freelance opportunities.\n\nWhat would you like to know?`,
      'bot'
    );
  }

  function openChat() {
    launcher.classList.add('active');
    chatWindow.classList.add('active');
    chatWindow.setAttribute('aria-hidden', 'false');
    if (messagesContainer.children.length === 0) {
      initWelcomeMessage();
    }
    setTimeout(() => input.focus(), 120);
  }

  function closeChat() {
    launcher.classList.remove('active');
    chatWindow.classList.remove('active');
    chatWindow.setAttribute('aria-hidden', 'true');
  }

  function toggleChat() {
    if (chatWindow.classList.contains('active')) {
      closeChat();
    } else {
      openChat();
    }
  }

  launcher.addEventListener('click', toggleChat);
  if (closeBtn) closeBtn.addEventListener('click', closeChat);
  if (clearBtn) clearBtn.addEventListener('click', initWelcomeMessage);

  if (contactCard) {
    contactCard.addEventListener('click', openChat);
    contactCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openChat();
      }
    });
  }

  // Handle message sending to local /api/chat
  async function sendMessage(userText) {
    const text = (userText || input.value || '').trim();
    if (!text || isSending) return;

    input.value = '';
    appendMessage(text, 'user');
    isSending = true;
    input.disabled = true;
    if (sendBtn) sendBtn.disabled = true;

    showTypingIndicator();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: conversationHistory
        })
      });

      removeTypingIndicator();

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      const botReply =
        data.reply ||
        "I couldn't process that question right now. Feel free to email Soumyajit directly at soumyajitpaul1947@gmail.com!";

      appendMessage(botReply, 'bot');
      conversationHistory.push({ role: 'user', content: text });
      conversationHistory.push({ role: 'assistant', content: botReply });
    } catch (err) {
      console.warn('Chat error:', err);
      removeTypingIndicator();
      appendMessage(
        "I'm currently unable to reach the local server. Make sure `node server.js` is running!\n\nYou can also contact Soumyajit directly at soumyajitpaul1947@gmail.com.",
        'bot'
      );
    } finally {
      isSending = false;
      input.disabled = false;
      if (sendBtn) sendBtn.disabled = false;
      input.focus();
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage();
  });

  // Suggestion chips
  if (suggestions) {
    suggestions.addEventListener('click', (e) => {
      const chip = e.target.closest('.ai-chip');
      if (chip && chip.dataset.query) {
        sendMessage(chip.dataset.query);
      }
    });
  }
}

function init() {
  buildSkills();
  buildCertificates();
  buildFilters();
  renderProjects();
  setupModalEvents();
  setupNavigationToggle();
  setupSectionGames();
  setupCertificateProofPopups();
  setupCustomCursor();
  setupScrollSphere();
  setupGlitchHeadings();
  setupContactForm();
  setupSocialDoors();
  setupCertificateCarousel();
  setupContactUnlock();
  animateProgressBars();
  setupNativeAIChatbot();
}

init();
