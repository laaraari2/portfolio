import './style.css'
import { projects } from './projects';

// Dynamic Projects Rendering
const projectsContainer = document.getElementById('projects-container');
const body = document.body;

// Create Modal DOM
const modalHTML = `
  <div id="video-modal" class="video-modal">
    <div class="modal-content">
      <button class="modal-close">&times;</button>
      <div id="video-wrapper" style="width: 100%; height: 100%;"></div>
    </div>
  </div>
`;
body.insertAdjacentHTML('beforeend', modalHTML);

const modal = document.getElementById('video-modal');
const modalClose = modal?.querySelector('.modal-close');
const videoWrapper = document.getElementById('video-wrapper');

function closeVideoModal() {
  if (modal && videoWrapper) {
    modal.classList.remove('active');
    // Stop video
    videoWrapper.innerHTML = '';
  }
}

if (modalClose) {
  modalClose.addEventListener('click', closeVideoModal);
}

// Close on background click
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeVideoModal();
  });
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeVideoModal();
});

function openVideo(videoSource: string) {
  if (modal && videoWrapper) {
    let embedCode = '';

    // Simple check for YouTube vs raw file
    if (videoSource.includes('youtube') || videoSource.includes('youtu.be')) {
      // Naive embed adjustment
      embedCode = `<iframe width="100%" height="100%" src="${videoSource}" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    } else {
      // Native Video
      embedCode = `
         <video controls autoplay style="width: 100%; height: 100%;">
           <source src="${videoSource}" type="video/mp4">
           Your browser does not support the video tag.
         </video>
       `;
    }

    // Watermark HTML
    const watermarkHTML = `<div class="video-watermark">© LAARAARI MUSTAPHA</div>`;

    videoWrapper.innerHTML = embedCode + watermarkHTML;
    modal.classList.add('active');
  }
}

// Render Projects
if (projectsContainer) {
  projects.forEach((project, index) => {
    const article = document.createElement('article');
    article.className = 'project-card glass-panel animate-in';
    // Stagger animation delay
    article.style.animationDelay = `${index * 0.2}s`;

    // Handle Image vs Placeholder
    let imageHTML = '';
    // Only use CSS placeholder if it doesn't look like a file path (no dot extension)
    if (project.image.includes('placeholder') && !project.image.includes('.')) {
      imageHTML = `<div class="placeholder-img" style="filter: hue-rotate(${project.hueRotation || 0}deg);"></div>`;
    } else {
      imageHTML = `<img src="${project.image}" alt="${project.title}" style="width:100%; height:100%; object-fit:contain;">`;
    }

    // Logic for Video
    let playButtonHTML = '';
    if (project.video) {
      playButtonHTML = `
        <div class="play-overlay">
          <div class="play-icon"></div>
        </div>
      `;
      // Make image clickable
      article.addEventListener('click', (e) => {
        // Only trigger if clicking the image container or play overlay
        if ((e.target as HTMLElement).closest('.project-image')) {
          openVideo(project.video!);
        }
      });
    }

    const tagsHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

    article.innerHTML = `
      <div class="project-image">
        ${imageHTML}
        ${playButtonHTML}
      </div>
      <div class="project-content">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags">
          ${tagsHTML}
        </div>
      </div>
    `;

    projectsContainer.appendChild(article);
  });
}

// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
}

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Only animate once
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-in').forEach(el => {
  observer.observe(el);
});

// UX: Scroll Progress & Active Nav
const progressBar = document.querySelector('.scroll-progress') as HTMLElement;
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  // 1. Progress Bar
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  if (progressBar) progressBar.style.width = scrolled + "%";

  // 2. Active Section Highlight
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    // Offset for sticky header
    if (pageYOffset >= (sectionTop - 150)) {
      current = section.getAttribute('id') || '';
    }
  });

  navItems.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href')?.includes(current)) {
      a.classList.add('active');
    }
  });

  // 3. Back to Top Visibility
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
});

// Contact Form Handler (Mailto)
const contactForm = document.getElementById('contactForm') as HTMLFormElement;
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('name') as HTMLInputElement).value;
    const message = (document.getElementById('message') as HTMLTextAreaElement).value;

    // Create mailto link
    const subject = `Portfolio Contact: ${name}`;
    const body = `Name: ${name}%0D%0AMessage: ${message}`;
    window.location.href = `mailto:contact@example.com?subject=${subject}&body=${body}`;
  });
}

// AI Chat Integration
import { AIHandler } from './ai';
const ai = new AIHandler();

const chatToggle = document.getElementById('chat-toggle');
const chatWindow = document.querySelector('.chat-window');
const chatClose = document.querySelector('.close-chat');
const chatInput = document.getElementById('chat-input') as HTMLInputElement;
const sendBtn = document.getElementById('send-btn');
const messagesContainer = document.getElementById('chat-messages');

function toggleChat() {
  chatWindow?.classList.toggle('hidden');
}

function addMessage(text: string, sender: 'user' | 'bot') {
  if (!messagesContainer) return;
  const div = document.createElement('div');
  div.className = `message ${sender}`;
  div.textContent = text;
  messagesContainer.appendChild(div);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function handleChat() {
  const text = chatInput?.value.trim();
  if (!text) return;

  // Add User Message
  addMessage(text, 'user');
  chatInput.value = '';

  // Simulate typing delay
  const loadingDiv = document.createElement('div');
  loadingDiv.className = 'message bot';
  loadingDiv.textContent = '...';
  messagesContainer?.appendChild(loadingDiv);

  setTimeout(() => {
    loadingDiv.remove();
    const reply = ai.getAnswer(text);
    addMessage(reply, 'bot');
  }, 1000); // 1s delay
}

if (chatToggle) chatToggle.addEventListener('click', toggleChat);
if (chatClose) chatClose.addEventListener('click', toggleChat);
if (sendBtn) sendBtn.addEventListener('click', handleChat);
if (chatInput) {
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChat();
  });
}
