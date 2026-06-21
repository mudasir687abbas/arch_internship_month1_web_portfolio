
// ── NAV SCROLL ──────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});


// ── HAMBURGER ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});


// ── FADE-IN OBSERVER ────────────────────────────────────
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
    if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
    }
    });
}, { threshold: 0.12 });
fadeEls.forEach(el => observer.observe(el));


// ── SKILL BARS ──────────────────────────────────────────
const bars = document.querySelectorAll('.bar-fill');
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
    if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        barObserver.unobserve(e.target);
    }
    });
}, { threshold: 0.5 });
bars.forEach(b => barObserver.observe(b));


// ── ACTIVE NAV LINK ─────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l => {
    l.style.color = l.getAttribute('href') === '#' + current
        ? 'var(--text)' : '';
    });
});


// ── CONTACT FORM ────────────────────────────────────────
function sendMessage() {
    const name    = document.getElementById('fname').value.trim();
    const email   = document.getElementById('femail').value.trim();
    const subject = document.getElementById('fsubject').value.trim();
    const msg     = document.getElementById('fmessage').value.trim();
    if (!name || !email || !subject || !msg) {
    alert('Please fill in all fields before sending.');
    return;
    }
    const toast = document.getElementById('toast');
    toast.style.display = 'block';
    ['fname','femail','fsubject','fmessage'].forEach(id => document.getElementById(id).value = '');
    setTimeout(() => toast.style.display = 'none', 5000);
}


// ── SCROLL TO TOP ───────────────────────────────────────
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// ── TYPING EFFECT (hero) ─────────────────────────────────
const roles = ['Frontend Dev.', 'React Engineer.'];
let ri = 0, ci = 0, deleting = false;
const typingEl = document.querySelector('h1 .line:last-child');
function type() {
    const word = roles[ri];
    if (!deleting) {
    typingEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
    typingEl.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(type, deleting ? 60 : 110);
}
type();
