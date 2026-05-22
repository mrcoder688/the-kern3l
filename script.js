/* ═══════════════════════════════════════════
   THE-KERN3L - Interactive Scripts
   ═══════════════════════════════════════════ */

// ─── Matrix Rain ───
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

let width, height;
const cols = [];
const fontSize = 14;
const chars = 'THE-KERN3L01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const colCount = Math.floor(width / fontSize);
    cols.length = 0;
    for (let i = 0; i < colCount; i++) {
        cols[i] = Math.random() * -100;
    }
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#00FF41';
    ctx.font = `${fontSize}px JetBrains Mono`;

    for (let i = 0; i < cols.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = cols[i] * fontSize;
        ctx.fillText(char, x, y);

        if (y > height && Math.random() > 0.975) {
            cols[i] = 0;
        }
        cols[i]++;
    }
}

resizeCanvas();
setInterval(drawMatrix, 50);
window.addEventListener('resize', resizeCanvas);

// ─── Typing Effect ───
const typingText = document.getElementById('typingText');
const phrases = [
    'echo "THE-KERN3L"',
    'whoami',
    'uname -a',
    'cat /proc/version',
    'neofetch',
    'htop',
    'docker ps',
    'kubectl get nodes'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;

function typeEffect() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
        typingText.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = 50;
    } else {
        typingText.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 100;
    }

    if (!isDeleting && charIndex === current.length) {
        typingDelay = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingDelay = 500;
    }

    setTimeout(typeEffect, typingDelay);
}

typeEffect();

// ─── Counter Animation ───
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.count);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    entry.target.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    entry.target.textContent = target;
                }
            };

            updateCounter();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ─── Stack Bars Animation ───
const stackItems = document.querySelectorAll('.stack-item');
const stackObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const level = entry.target.dataset.level;
            const fill = entry.target.querySelector('.stack-fill');
            setTimeout(() => {
                fill.style.width = `${level}%`;
            }, 200);
            stackObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

stackItems.forEach(item => stackObserver.observe(item));

// ─── Scroll Animations ───
const fadeElements = document.querySelectorAll('.about-card, .project-card, .lab-card, .blog-card, .cert-card, .timeline-item');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
    el.classList.add('fade-in');
    fadeObserver.observe(el);
});

// ─── Navbar Scroll Effect ───
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.85)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ─── Active Nav Link ───
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ─── Mobile Menu Toggle ───
const navToggle = document.querySelector('.nav-toggle');
const navLinksContainer = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
});

// ─── Terminal ───
const terminalBody = document.getElementById('terminalBody');
const terminalInput = document.getElementById('terminalInput');

const terminalCommands = {
    help: () => `
Comandos disponibles:
  help      - Mostrar esta ayuda
  whoami    - Información del sistema
  uptime    - Tiempo de actividad
  stack     - Ver stack tecnológico
  projects  - Listar proyectos
  labs      - Estado de laboratorios
  blog      - Últimos artículos
  certs     - Certificaciones
  contact   - Información de contacto
  clear     - Limpiar terminal
  exit      - Cerrar sesión`,

    whoami: () => `
╔══════════════════════════════════════════════╗
║  THE-KERN3L                                  ║
║  SysAdmin | Developer | Security | Mentor    ║
╚══════════════════════════════════════════════╝

Usuario: root
Rol: Arquitecto de Sistemas
Ubicación: /home/the-kern3l
Shell: /bin/bash
Status: Online`,

    uptime: () => {
        const days = Math.floor(Math.random() * 365) + 100;
        return `
System uptime: ${days} days, 14 hours, 32 minutes
Load average: 0.12, 0.08, 0.05
Processes: 247 active
Memory: 45.2GB / 64GB (70%)
Swap: 0GB / 8GB (0%)`;
    },

    stack: () => `
STACK TECNOLÓGICO
═════════════════

Sistemas:
  Linux      ████████████████████░ 95%
  Redes      ███████████████████░░ 90%
  Cloud      ██████████████████░░░ 88%
  Automatiz. ████████████████████░ 92%

Desarrollo:
  Python     ███████████████████░░ 90%
  Node.js    █████████████████░░░░ 85%
  Go         ████████████████░░░░░ 80%
  React/Vue  ████████████████░░░░░ 82%

DevOps:
  Docker     ████████████████████░ 93%
  Kubernetes ██████████████████░░░ 87%
  CI/CD      ████████████████████░ 90%
  IaC        ██████████████████░░░ 85%`,

    projects: () => `
PROYECTOS ACTIVOS
═════════════════

● Agent Hub v2.0    [ACTIVE]   Python, FastAPI, Redis
● APEX Bot          [ACTIVE]   Node.js, Telegraf, Ollama
● Security Toolkit  [ACTIVE]   Python, Go, Docker
● Home Lab          [MAINTAINED] K3s, Proxmox, TrueNAS
● IoT Gateway       [ARCHIVED] ESP32, MQTT, InfluxDB
● Kernel Monitor    [CONCEPT]  C, eBPF, Rust`,

    labs: () => `
ESTADO DE LABORATORIOS
═══════════════════════

🔬 Malware Analysis    [ONLINE]  VMs aisladas activas
🌐 Network Security    [ONLINE]  Pentest lab ready
🤖 AI/ML Pipeline      [ONLINE]  Ollama + GPU loaded
📡 RF & Wireless       [OFFLINE] Hardware en mantenimiento`,

    blog: () => `
ÚLTIMOS ARTÍCULOS
═════════════════

2024-01-15  Hardening Ubuntu: Guía Definitiva
2024-01-08  Kubernetes: Patrones Avanzados
2023-12-20  LLMs Locales: De 0 a Producción
2023-12-10  Zero Trust: Implementación Práctica`,

    certs: () => `
CERTIFICACIONES
═══════════════

🏆 OSCP    Offensive Security Certified Professional  2018
🏆 CKA     Certified Kubernetes Administrator           2020
🏆 AWS SAA AWS Solutions Architect Associate            2021
🏆 LPIC-3  Linux Professional Institute Certification   2019`,

    contact: () => `
CONTACTO
════════

Email:    root@the-kern3l.dev
GitHub:   github.com/the-kern3l
LinkedIn: linkedin.com/in/the-kern3l
Telegram: @the_kern3l

Status: Accepting new challenges`,

    clear: () => 'CLEAR',
    exit: () => `
Cerrando sesión...

╔══════════════════════════════════════════════╗
║  Gracias por visitar THE-KERN3L              ║
║  System shutdown complete                    ║
╚══════════════════════════════════════════════╝

Connection closed.`,
};

function addTerminalLine(command, isInput = false) {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    line.innerHTML = `
        <span class="terminal-prompt">root@the-kern3l:~$</span>
        <span class="terminal-command">${command}</span>
    `;
    terminalBody.appendChild(line);
}

function addTerminalOutput(text) {
    const output = document.createElement('div');
    output.className = 'terminal-output';
    const lines = text.split('\n');
    lines.forEach(line => {
        const p = document.createElement('p');
        p.textContent = line;
        output.appendChild(p);
    });
    terminalBody.appendChild(output);
}

function clearTerminal() {
    terminalBody.innerHTML = '';
}

terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const command = terminalInput.value.trim().toLowerCase();
        if (command) {
            addTerminalLine(command, true);

            if (command === 'clear') {
                clearTerminal();
            } else if (terminalCommands[command]) {
                const output = terminalCommands[command]();
                if (output !== 'CLEAR') {
                    addTerminalOutput(output);
                }
            } else {
                addTerminalOutput(`Command not found: ${command}\nType 'help' for available commands.`);
            }

            terminalInput.value = '';
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }
    }
});

// ─── Contact Form ───
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="btn-icon">✓</span><span>Mensaje enviado</span>';
        btn.style.background = 'var(--accent)';
        btn.style.color = 'var(--bg-primary)';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.color = '';
            contactForm.reset();
        }, 3000);
    });
}

// ─── Smooth Scroll ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navLinksContainer.classList.remove('active');
        }
    });
});

// ─── Easter Egg: Konami Code ───
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => {
            document.body.style.filter = '';
        }, 3000);
    }
});

// ─── Console Easter Egg ───
console.log('%cTHE-KERN3L', 'font-size: 40px; font-weight: bold; color: #00FF41; font-family: monospace;');
console.log('%cSystem initialized. Welcome, root.', 'font-size: 14px; color: #888; font-family: monospace;');
console.log('%cType help() for available commands.', 'font-size: 12px; color: #555; font-family: monospace;');
