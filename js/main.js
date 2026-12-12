import { PROFILE } from './data.js';

const ICONS = {
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 7l9 6 9-6"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 19c-4.5 1.4-4.5-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.6a5.1 5.1 0 0 0-1.4-3.6 4.7 4.7 0 0 0-.1-3.5s-1.1-.4-3.7 1.4a12.8 12.8 0 0 0-6.8 0C5.8 3.5 4.7 3.9 4.7 3.9a4.7 4.7 0 0 0-.1 3.5A5.1 5.1 0 0 0 3.2 11c0 5.1 3.1 6.3 6.1 6.6a3.4 3.4 0 0 0-.9 2.6V22"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1.5"/><path d="M8 11v5M8 8v.01M12 16v-3a2 2 0 0 1 4 0v3"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>`
};

// Profil & Foto Tunggal
document.getElementById('profile-summary').textContent = PROFILE.summary;
document.getElementById('profile-photo').src = PROFILE.photo.src;
document.getElementById('photo-caption').textContent = PROFILE.photo.caption;

// Sosmed dengan Ikon
const socialEl = document.getElementById('social-links');
socialEl.innerHTML = PROFILE.socials
  .map((s) => {
    const attrs = s.external ? 'target="_blank" rel="noreferrer"' : '';
    return `<a class="social-link" href="${s.href}" ${attrs}>${ICONS[s.id] || ''}<span>${s.label}</span></a>`;
  })
  .join('');

// Pengalaman
document.getElementById('experience-list').innerHTML = PROFILE.experience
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

// Stack
document.getElementById('stack-table').innerHTML = PROFILE.stack
  .map(
    (row) => `
    <tr>
      <td class="spec-key">${row.category}</td>
      <td>${row.items}</td>
    </tr>
  `
  )
  .join('');

// Blog / Field Notes
const blogListEl = document.getElementById('blog-list');
const blogReaderEl = document.getElementById('blog-reader');

function openPost(index) {
  const post = PROFILE.blog[index];
  if (!post) return;

  blogListEl.querySelectorAll('.blog-entry').forEach((el, i) => {
    el.classList.toggle('active', i === index);
  });

  blogReaderEl.classList.remove('hidden');
  blogReaderEl.innerHTML = `
    <div class="blog-reader-head">
      <div>
        <div class="mono sm muted">${post.date}</div>
        <h3>${post.title}</h3>
      </div>
      <button type="button" class="close-note mono" id="close-post-btn">tutup</button>
    </div>
    ${post.paragraphs.map((p) => `<p>${p}</p>`).join('')}
  `;

  document.getElementById('close-post-btn').addEventListener('click', () => {
    blogReaderEl.classList.add('hidden');
    blogListEl.querySelectorAll('.blog-entry').forEach((el) => el.classList.remove('active'));
  });
}

blogListEl.innerHTML = PROFILE.blog
  .map(
    (post, idx) => `
    <button type="button" class="blog-entry" data-post-idx="${idx}">
      <span class="blog-date mono">${post.date}</span>
      <span class="blog-title">${post.title}</span>
      <span class="blog-open mono">[baca]</span>
    </button>
  `
  )
  .join('');

blogListEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-post-idx]');
  if (!btn) return;
  openPost(Number(btn.dataset.postIdx));
});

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
    logShell('commands: whoami, exp, stack, blog, clear');
  } else if (cmd === 'whoami') {
    logShell(`${PROFILE.name} — ${PROFILE.role}`);
  } else if (cmd === 'exp') {
    PROFILE.experience.forEach((x) => logShell(`[${x.period}] ${x.role} @ ${x.org}`));
  } else if (cmd === 'stack') {
    PROFILE.stack.forEach((s) => logShell(`${s.category}: ${s.items}`));
  } else if (cmd === 'blog') {
    PROFILE.blog.forEach((b, i) => logShell(`[${i + 1}] ${b.date} — ${b.title}`));
    openPost(0);
  } else if (cmd === 'clear') {
    shellOut.innerHTML = '';
  } else {
    logShell(`unknown command: ${cmd}`);
  }
});