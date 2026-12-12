import { PROFILE } from './data.js';

// Render Ringkasan & Kontak
document.getElementById('profile-summary').textContent = PROFILE.summary;

const contactEl = document.getElementById('contact-links');
contactEl.innerHTML = `
  <a href="mailto:${PROFILE.contact.email}">${PROFILE.contact.email}</a>
  <a href="${PROFILE.contact.github}" target="_blank" rel="noreferrer">github</a>
  <a href="${PROFILE.contact.linkedin}" target="_blank" rel="noreferrer">linkedin</a>
`;

// Render Photo Switcher
const imgEl = document.getElementById('active-photo');
const fallbackEl = document.getElementById('photo-fallback');
const captionEl = document.getElementById('photo-caption');
const tabsEl = document.getElementById('photo-tabs');

function selectPhoto(index) {
  const item = PROFILE.photos[index];
  imgEl.style.display = 'block';
  fallbackEl.style.display = 'none';
  imgEl.src = item.src;
  captionEl.textContent = item.caption;

  tabsEl.querySelectorAll('.tab-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });
}

PROFILE.photos.forEach((p, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `tab-btn ${idx === 0 ? 'active' : ''}`;
  btn.textContent = p.label;
  btn.addEventListener('click', () => selectPhoto(idx));
  tabsEl.appendChild(btn);
});

// Render Pengalaman
const expEl = document.getElementById('experience-list');
expEl.innerHTML = PROFILE.experience
  .map(
    (item) => `
    <article class="exp-item">
      <div class="exp-period mono">${item.period}</div>
      <div>
        <div class="exp-role">${item.role} <span class="exp-org">— ${item.org}</span></div>
        <ul class="exp-notes">
          ${item.notes.map((n) => `<li>${n}</li>`).join('')}
        </ul>
      </div>
    </article>
  `
  )
  .join('');

// Render Stack Table
const stackEl = document.getElementById('stack-table');
stackEl.innerHTML = PROFILE.stack
  .map(
    (row) => `
    <tr>
      <td class="spec-key">${row.category}</td>
      <td>${row.items}</td>
    </tr>
  `
  )
  .join('');

// Mini Query Shell
const shellOut = document.getElementById('shell-out');
const shellForm = document.getElementById('shell-form');
const shellIn = document.getElementById('shell-in');

function logShell(text) {
  const line = document.createElement('div');
  line.textContent = text;
  shellOut.appendChild(line);
  shellOut.scrollTop = shellOut.scrollHeight;
}

shellForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const cmd = shellIn.value.trim().toLowerCase();
  shellIn.value = '';
  if (!cmd) return;

  logShell(`$ ${cmd}`);

  if (cmd === 'help') {
    logShell('commands: whoami, photo, exp, stack, contact, clear');
  } else if (cmd === 'whoami') {
    logShell(`${PROFILE.name} — ${PROFILE.role}`);
  } else if (cmd.startsWith('photo')) {
    const idx = cmd.includes('2') ? 1 : 0;
    selectPhoto(idx);
    logShell(`switched figure to ${PROFILE.photos[idx].label}`);
  } else if (cmd === 'exp') {
    PROFILE.experience.forEach((x) => logShell(`[${x.period}] ${x.role} @ ${x.org}`));
  } else if (cmd === 'stack') {
    PROFILE.stack.forEach((s) => logShell(`${s.category}: ${s.items}`));
  } else if (cmd === 'contact') {
    logShell(`email: ${PROFILE.contact.email} | github: ${PROFILE.contact.github}`);
  } else if (cmd === 'clear') {
    shellOut.innerHTML = '';
  } else {
    logShell(`unknown command: ${cmd}`);
  }
});