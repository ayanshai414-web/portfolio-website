// ============================================
// CONFIG
// ============================================
const ROLES = [
  "Aspiring Web Developer",
  "BCA Student",
  "Problem Solver",
  "Always Debugging Something"
];

const SKILLS = [
  { name: "HTML",            level: 90 },
  { name: "CSS",             level: 85 },
  { name: "JavaScript",      level: 80 },
  { name: "Java",            level: 65 },
  { name: "C / C++",         level: 65 },
  { name: "Web Development", level: 80 }
];

// ============================================
// NAV: scroll state + mobile menu
// ============================================
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav__links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 12);
}, { passive: true });

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    burger.setAttribute('aria-expanded', false);
  });
});

// ============================================
// HERO: typewriter role cycler
// ============================================
const typedEl = document.getElementById('typed');
let roleIndex = 0;
let charIndex = 0;
let typing = true;

function typeLoop() {
  const current = ROLES[roleIndex];

  if (typing) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      typing = false;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      typing = true;
      roleIndex = (roleIndex + 1) % ROLES.length;
    }
  }
  setTimeout(typeLoop, typing ? 70 : 35);
}
typeLoop();

// ============================================
// SKILLS: terminal "install log" animation
// (runs once the terminal scrolls into view)
// ============================================
const terminalBody = document.getElementById('terminalBody');
let terminalPlayed = false;

function renderSkillLine(skill) {
  const filled = Math.round(skill.level / 5);
  const bar = '█'.repeat(filled) + '░'.repeat(20 - filled);
  const line = document.createElement('div');
  line.className = 'term-line';
  line.innerHTML =
    `<span class="prompt">$</span> install <span class="skill">${skill.name.padEnd(16, ' ')}</span>` +
    `<span class="bar">${bar}</span> ${skill.level}%`;
  return line;
}

function playTerminal() {
  if (terminalPlayed) return;
  terminalPlayed = true;

  const intro = document.createElement('div');
  intro.className = 'term-line';
  intro.innerHTML = `<span class="prompt">$</span> ./skills.sh --list`;
  terminalBody.appendChild(intro);

  SKILLS.forEach((skill, i) => {
    setTimeout(() => {
      terminalBody.appendChild(renderSkillLine(skill));
    }, 300 + i * 220);
  });

  setTimeout(() => {
    const done = document.createElement('div');
    done.className = 'term-line';
    done.innerHTML = `<span class="prompt">$</span> echo "ready to ship 🚀"`;
    terminalBody.appendChild(done);
  }, 300 + SKILLS.length * 220 + 200);
}

// ============================================
// Scroll-triggered animations (IntersectionObserver)
// ============================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    if (entry.target.id === 'terminal') {
      playTerminal();
    }

    entry.target.querySelectorAll?.('.bar__fill').forEach(fill => {
      fill.classList.add('is-visible');
    });

    entry.target.classList.add('is-visible');
  });
}, { threshold: 0.3 });

document.querySelectorAll('#terminal, .languages, .fact-card, .project-card').forEach(el => {
  observer.observe(el);
});

// ============================================
// CONTACT FORM (front-end only — no backend)
// ============================================
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.elements.name.value.trim();

  status.textContent = `$ sending message...`;

  setTimeout(() => {
    status.textContent = `> Thanks ${name || 'there'}! This form is a front-end demo — connect it to a service like Formspree or EmailJS to receive messages for real.`;
    form.reset();
  }, 700);
});

// ============================================
// FOOTER YEAR
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();
