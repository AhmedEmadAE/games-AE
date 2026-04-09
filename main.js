/* ============================
   Game Arcade - Home Page Script
   Theme Toggle & Particles
   ============================ */

'use strict';

// --- Theme Management ---
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

/** Load saved theme or default to dark */
const initTheme = () => {
    const savedTheme = localStorage.getItem('gameArcadeTheme') || 'dark';
    root.setAttribute('data-theme', savedTheme);
};

/** Toggle between dark and light themes */
const toggleTheme = () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('gameArcadeTheme', next);
};

themeToggle.addEventListener('click', toggleTheme);
initTheme();

// --- Particle Background ---
const particlesContainer = document.getElementById('particles');

/** Create floating background particles */
const createParticles = () => {
    const count = window.innerWidth < 768 ? 12 : 25;

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 120 + 30;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${Math.random() * 15 + 10}s`;
        particle.style.animationDelay = `${Math.random() * 10}s`;

        particlesContainer.appendChild(particle);
    }
};

createParticles();

// --- Smooth Scroll for Hero CTA ---
document.querySelector('.hero-cta')?.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector('#games');
    target?.scrollIntoView({ behavior: 'smooth' });
});

// --- Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 24px';
    } else {
        navbar.style.padding = '16px 24px';
    }
}, { passive: true });
