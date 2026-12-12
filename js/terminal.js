import { PROFILE } from './data.js';
import {
  renderProfile,
  renderPhoto,
  renderExperience,
  renderStack,
  renderPlainView
} from './inspector.js';

const outputEl = document.getElementById('terminal-output');
const formEl = document.getElementById('terminal-form');
const inputEl = document.getElementById('terminal-input');
const quickEl = document.getElementById('quick-commands');
const toggleBtn = document.getElementById('toggle-view-btn');
const consoleWs = document.getElementById('console-workspace');
const plainView = document.getElementById('standard-view');

const COMMANDS = ['help', 'whoami', 'photo', 'exp', 'stack', 'focus', 'contact', 'clear'];
const history = [];
let histIdx = -1;
let isPlain = false;

function printLine(html, cls = '') {
  const div = document.createElement('div');
  div.className = `row ${cls}`.trim();
  div.innerHTML = html;
  outputEl.appendChild(div);
  outputEl.scrollTop = outputEl.scrollHeight;
}

function runCommand(raw) {
  const cmd = raw.trim();
  if (!cmd) return;

  history.push(cmd);
  histIdx = history.length;
  printLine(`<span class="ps1">zakaria@edge-01:~$</span> ${escapeHtml(cmd)}`);

  const [base, arg] = cmd.toLowerCase().split(/\s+/);

  switch (base) {
    case 'help':
      printLine('Available commands:', 'muted');
      printLine('  <span class="hi">whoami</span>   ringkasan profil & peran');
      printLine('  <span class="hi">photo</span>    tampilkan foto profil / setup (opsional: photo 2)');
      printLine('  <span class="hi">exp</span>      riwayat kerja & tanggung jawab');
      printLine('  <span class="hi">stack</span>    daftar tools & domain teknis');
      printLine('  <span class="hi">focus</span>    fokus kerja & praktik operasional');
      printLine('  <span class="hi">contact</span>  email & tautan profil');
      printLine('  <span class="hi">clear</span>    bersihkan layar terminal');
      break;

    case 'whoami':
      printLine(`<span class="ok">${PROFILE.handle}</span> — ${PROFILE.role} (${PROFILE.location})`);
      printLine(PROFILE.summary, 'muted');
      renderProfile();
      break;

    case 'photo': {
      const idx = arg ? Math.max(0, Number(arg) - 1) : 0;
      const target = PROFILE.photos[idx % PROFILE.photos.length];
      printLine(`Menampilkan <span class="hi">${target.title}</span> di panel kanan.`);
      renderPhoto(idx);
      break;
    }

    case 'exp':
    case 'experience':
      PROFILE.experience.forEach((e) => {
        printLine(`<span class="hi">[${e.period}]</span> ${e.title} @ ${e.org}`);
      });
      renderExperience();
      break;

    case 'stack':
      Object.entries(PROFILE.stack).forEach(([k, v]) => {
        printLine(`<span class="hi">${k}:</span> ${v.join(', ')}`);
      });
      renderStack();
      break;

    case 'focus':
      PROFILE.certsAndFocus.forEach((item) => {
        printLine(`- ${item}`);
      });
      break;

    case 'contact':
      printLine(`email:    <span class="hi">${PROFILE.contact.email}</span>`);
      printLine(`github:   ${PROFILE.contact.github}`);
      printLine(`linkedin: ${PROFILE.contact.linkedin}`);
      break;

    case 'clear':
      outputEl.innerHTML = '';
      break;

    default:
      printLine(`command not found: ${escapeHtml(base)}. Type <span class="hi">help</span>.`, 'err');
  }
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = inputEl.value;
  inputEl.value = '';
  runCommand(val);
});

inputEl.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (histIdx > 0) {
      histIdx -= 1;
      inputEl.value = history[histIdx];
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (histIdx < history.length - 1) {
      histIdx += 1;
      inputEl.value = history[histIdx];
    } else {
      histIdx = history.length;
      inputEl.value = '';
    }
  } else if (e.key === 'Tab') {
    e.preventDefault();
    const cur = inputEl.value.trim().toLowerCase();
    if (!cur) return;
    const match = COMMANDS.find((c) => c.startsWith(cur));
    if (match) inputEl.value = match;
  }
});

quickEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-cmd]');
  if (!btn) return;
  runCommand(btn.dataset.cmd);
  inputEl.focus();
});

toggleBtn.addEventListener('click', () => {
  isPlain = !isPlain;
  consoleWs.classList.toggle('hidden', isPlain);
  plainView.classList.toggle('hidden', !isPlain);
  toggleBtn.textContent = isPlain ? '[ interactive-console ]' : '[ plain-text / cv ]';
  if (!isPlain) inputEl.focus();
});

renderPlainView();