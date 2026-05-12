import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import * as THREE from 'three';
import emailjs from '@emailjs/browser';

gsap.registerPlugin(ScrollTrigger);

// --- 1. Smooth Scrolling (Lenis) ---
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// --- Splash Screen Logic ---
const splash = document.getElementById('splash');
if (splash) {
  lenis.stop();
  window.addEventListener('load', () => {
    setTimeout(() => {
      splash.classList.add('hidden');
      document.body.classList.remove('loading');
      lenis.start();
      ScrollTrigger.refresh();
    }, 2000); // Faster splash duration
  });
  
  // Fallback if load event doesn't fire
  setTimeout(() => {
    if (!splash.classList.contains('hidden')) {
      splash.classList.add('hidden');
      document.body.classList.remove('loading');
      lenis.start();
      ScrollTrigger.refresh();
    }
  }, 5000);
}

// --- Vertical Slide Effect for Role ---
const roles = ['GenAI Innovator', 'Computer Engineer', 'Full Stack Developer'];
const roleWindow = document.getElementById('role-window');
let roleIndex = 0;

function slideRole() {
  if (!roleWindow) return;
  
  const currentRole = roleWindow.querySelector('.role-text-item.current');
  roleIndex = (roleIndex + 1) % roles.length;
  
  const nextRole = document.createElement('span');
  nextRole.className = 'role-text-item next';
  nextRole.textContent = roles[roleIndex];
  roleWindow.appendChild(nextRole);
  
  setTimeout(() => {
    if (currentRole) {
      currentRole.classList.remove('current');
      currentRole.classList.add('prev');
    }
    nextRole.classList.remove('next');
    nextRole.classList.add('current');
  }, 50);

  setTimeout(() => {
    if (currentRole && currentRole.parentNode) {
      currentRole.parentNode.removeChild(currentRole);
    }
  }, 600);
}
if (roleWindow) setInterval(slideRole, 3000);

// --- Orbiting Ring Cursor Logic ---
const cursorSystem = document.querySelector('.cursor-system');
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (cursorSystem && cursorDot && cursorRing) {
  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    // Dot follows with snappy lag
    dotX += (mouseX - dotX) * 0.35;
    dotY += (mouseY - dotY) * 0.35;
    cursorDot.style.left = `${dotX}px`;
    cursorDot.style.top = `${dotY}px`;

    // Ring follows with faster lag for responsive feel
    ringX += (mouseX - ringX) * 0.25;
    ringY += (mouseY - ringY) * 0.25;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states
  document.querySelectorAll('a, button, .magnetic-target, [data-magnetic]').forEach(el => {
    el.addEventListener('mouseenter', () => cursorSystem.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursorSystem.classList.remove('hovering'));
  });
}

// --- Academic Data ---
const academicData = [
  { name: 'B.Tech in Computer Science And Design', status: 'In Progress · 2025–2028', institution: 'MET Bhujbal Knowledge City (METBKC), Nashik', score: null, links: [] },
  { name: 'Diploma in Computer Science & Engineering', status: 'Completed 2025', institution: 'R. C. Patel Polytechnic, Shirpur', score: 88.23, links: [] },
  { name: 'Secondary School Certificate', status: 'Completed 2022', institution: 'R.C. Patel Secondary School', score: 92.40, links: [] }
];
const academicContainer = document.getElementById('academic-container');
if (academicContainer) {
  academicData.forEach(edu => {
    const item = document.createElement('div');
    item.className = 'academic-box-wrapper reveal-scale';
    item.innerHTML = `
      <div class="animated-border-card academic-box">
        <div class="about-content academic-box-content">
          <div class="academic-status-badge">${edu.status}</div>
          <h3 class="academic-name">${edu.name}</h3>
          <p class="academic-institution">${edu.institution}</p>
          ${edu.score ? `<div class="academic-score-wrapper"><span class="academic-score-value counter" data-target="${edu.score}">${edu.score}</span>%</div>` : ''}
        </div>
      </div>
    `;
    academicContainer.appendChild(item);
  });
}

// --- Skills Data (Two Rows) ---
const skillsData1 = ['Python', 'Django', 'FastAPI', 'PyTorch', 'LLMs', 'Prompt Engineering'];
const skillsData2 = ['RAG', 'Docker', 'Git', 'LangChain', 'React', 'Three.js'];
const skillsContainer = document.getElementById('skills-container');

if (skillsContainer) {
  const createTrack = (data, isReverse = false) => {
    const track = document.createElement('div');
    track.className = `marquee-track ${isReverse ? 'reverse' : ''}`;
    [...data, ...data, ...data].forEach(skill => {
      const tag = document.createElement('div');
      tag.className = 'marquee-tag';
      tag.innerHTML = `<span class="skill-name">${skill}</span>`;
      track.appendChild(tag);
    });
    return track;
  };

  skillsContainer.appendChild(createTrack(skillsData1));
  skillsContainer.appendChild(createTrack(skillsData2, true));
}

// --- Academic Counters ---
const counters = document.querySelectorAll('.counter');
counters.forEach(c => {
  const target = parseFloat(c.getAttribute('data-target'));
  gsap.to({ val: 0 }, {
    val: target,
    duration: 2,
    scrollTrigger: { trigger: c, start: 'top 90%' },
    onUpdate: function() { c.textContent = this.targets()[0].val.toFixed(1); }
  });
});

// --- Reveal Animations ---
document.querySelectorAll('.reveal-text').forEach(el => {
  gsap.fromTo(el, 
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 95%' } }
  );
});

document.querySelectorAll('.reveal-scale').forEach(el => {
  gsap.fromTo(el, 
    { scale: 0.9, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)', scrollTrigger: { trigger: el, start: 'top 95%' } }
  );
});

// --- Fluid Typography Physics for "Hi, I'm Parth Nerkar" ---
// Split each title word into individual letter spans
const titleWords = document.querySelectorAll('.hero-title .title-word');
titleWords.forEach(word => {
  const text = word.textContent;
  word.textContent = '';
  [...text].forEach(char => {
    const span = document.createElement('span');
    if (char === ' ') {
      span.innerHTML = '&nbsp;';
    } else {
      span.textContent = char;
    }
    span.style.display = 'inline-block';
    span.classList.add('fluid-char');
    word.appendChild(span);
  });
});

// Attach mouse physics to each character after splash clears
setTimeout(() => {
  document.querySelectorAll('.fluid-char').forEach(char => {
    char.addEventListener('mousemove', (e) => {
      const rect = char.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const dist = Math.sqrt(x * x + y * y);
      const force = Math.max(0, 1 - dist / 60);
      gsap.to(char, {
        x: -x * 0.7,
        y: -y * 0.7,
        rotationZ: x * 0.15,
        scale: 1.1 + force * 0.25,
        duration: 0.2,
        ease: 'power2.out'
      });
    });
    char.addEventListener('mouseleave', () => {
      gsap.to(char, {
        x: 0, y: 0, rotationZ: 0, scale: 1,
        duration: 1.8,
        ease: 'elastic.out(1, 0.25)'
      });
    });
  });
}, 3200); // wait for splash to finish

// --- WebGL Background ---
const canvas = document.getElementById('hero-canvas');
if (canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const geometry = new THREE.IcosahedronGeometry(1, 0);
  const material = new THREE.MeshBasicMaterial({ 
    color: document.body.classList.contains('dark') ? 0xffffff : 0x000000, 
    wireframe: true, transparent: true, opacity: 0.05 
  });
  const group = new THREE.Group();
  for(let i=0; i<15; i++) {
    const m = new THREE.Mesh(geometry, material);
    m.position.set((Math.random()-0.5)*20, (Math.random()-0.5)*20, (Math.random()-0.5)*10);
    m.scale.setScalar(Math.random()*2+0.5);
    group.add(m);
  }
  scene.add(group);
  camera.position.z = 10;

  function anim() {
    group.rotation.x += 0.001;
    group.rotation.y += 0.001;
    renderer.render(scene, camera);
    requestAnimationFrame(anim);
  }
  anim();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// --- Theme Toggle ---
const toggle = document.getElementById('theme-toggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

// --- Contact Form (EmailJS) ---
const form = document.getElementById('contact-form');
const successOverlay = document.getElementById('success-overlay');
const closeSuccess = document.getElementById('close-success');

if (form && successOverlay) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.disabled = true;

    emailjs.sendForm('service_wpl6b6i', 'template_00ze476', form, 'LLqCn4Yl4rRElYZpU')
      .then(() => {
        // Show premium success animation
        successOverlay.classList.add('active');
        form.reset();
      })
      .catch((error) => {
        console.error('EmailJS Error:', error);
        alert('Oops! Something went wrong. Please try again later.');
      })
      .finally(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
  });

  closeSuccess.addEventListener('click', () => {
    successOverlay.classList.remove('active');
  });
}
