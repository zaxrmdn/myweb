import { PROFILE } from './data.js';

const titleEl = document.getElementById('pipeline-title');
const descEl = document.getElementById('pipeline-desc');
const trackEl = document.getElementById('pipeline-track');
const bodyEl = document.getElementById('telemetry-content');
const timerEl = document.getElementById('pipeline-timer');
const plainTarget = document.getElementById('standard-content-target');

const SECTIONS = ['profile', 'photo', 'experience', 'stack'];

function highlightSection(activeKey) {
  timerEl.textContent = `view: ${activeKey}`;
  const stages = trackEl.querySelectorAll('.stage');
  stages.forEach((st, idx) => {
    st.classList.remove('running', 'success', 'error');
    const stateLabel = st.querySelector('.st-state');
    const key = SECTIONS[idx];
    if (key === activeKey) {
      st.classList.add('running');
      stateLabel.textContent = 'ACTIVE';
      stateLabel.className = 'st-state';
    } else {
      stateLabel.textContent = 'STANDBY';
      stateLabel.className = 'st-state muted';
    }
  });
}

export function renderPhoto(index = 0) {
  const list = PROFILE.photos;
  const item = list[index % list.length];
  highlightSection('photo');
  titleEl.textContent = `PHOTO — ${item.title}`;
  descEl.textContent = item.caption;

  const switcherHtml = list
    .map(
      (p, i) =>
        `<button type="button" class="cmd-btn" data-photo-idx="${i}">${p.title}</button>`
    )
    .join(' ');

  bodyEl.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:10px;">
      <div style="display:flex; gap:6px; flex-wrap:wrap;">${switcherHtml}</div>
      <div style="border:1px solid var(--line); background:#0e1013; padding:8px; text-align:center;">
        <img
          src="${item.src}"
          alt="${item.caption}"
          style="max-width:100%; max-height:280px; object-fit:cover; display:block; margin:0 auto;"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        />
        <div class="mono muted sm" style="display:none; padding:36px 12px;">
          ${item.fallbackText}
        </div>
      </div>
      <p class="muted sm">${item.caption}</p>
    </div>
  `;

  bodyEl.querySelectorAll('[data-photo-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderPhoto(Number(btn.dataset.photoIdx));
    });
  });
}

export function renderProfile() {
  highlightSection('profile');
  const mainPhoto = PROFILE.photos[0];
  titleEl.textContent = `PROFILE — ${PROFILE.handle}`;
  descEl.textContent = `${PROFILE.role} · ${PROFILE.location}`;

  bodyEl.innerHTML = `
    <div style="display:grid; grid-template-columns:112px 1fr; gap:14px; align-items:start;">
      <div style="border:1px solid var(--line); background:#0e1013; padding:4px; text-align:center;">
        <img
          src="${mainPhoto.src}"
          alt="${PROFILE.handle}"
          style="width:100%; height:112px; object-fit:cover; display:block;"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        />
        <div class="mono muted" style="display:none; font-size:0.7rem; padding:24px 4px;">no img</div>
      </div>
      <div>
        <p class="sm" style="margin-bottom:10px;">${PROFILE.summary}</p>
        <div class="mono sm" style="color:var(--cyan);">
          contact: ${PROFILE.contact.email}
        </div>
      </div>
    </div>
  `;
}

export function renderExperience() {
  highlightSection('experience');
  titleEl.textContent = 'EXPERIENCE — work history';
  descEl.textContent = 'Ringkasan peran operasional dan infrastruktur.';

  bodyEl.innerHTML = PROFILE.experience
    .map(
      (exp) => `
      <div style="margin-bottom:14px; padding-bottom:12px; border-bottom:1px solid var(--line);">
        <div class="mono sm" style="color:var(--green);">${exp.period}</div>
        <div style="font-weight:600; font-size:0.95rem; margin:2px 0;">${exp.title} — <span class="muted">${exp.org}</span></div>
        <ul class="sm" style="padding-left:18px; margin-top:6px;">
          ${exp.notes.map((n) => `<li style="margin-bottom:4px;">${n}</li>`).join('')}
        </ul>
      </div>
    `
    )
    .join('');
}

export function renderStack() {
  highlightSection('stack');
  titleEl.textContent = 'STACK — tools & domains';
  descEl.textContent = 'Teknologi yang biasa dipakai sehari-hari di lingkungan kerja.';

  bodyEl.innerHTML = Object.entries(PROFILE.stack)
    .map(
      ([domain, items]) => `
      <div style="margin-bottom:10px;">
        <div class="mono sm" style="color:var(--cyan); margin-bottom:3px;">${domain}</div>
        <div class="sm">${items.join(' · ')}</div>
      </div>
    `
    )
    .join('');
}

export function renderPlainView() {
  const mainPhoto = PROFILE.photos[0];
  plainTarget.innerHTML = `
    <div style="display:flex; gap:16px; align-items:center; margin-bottom:20px; flex-wrap:wrap;">
      <img
        src="${mainPhoto.src}"
        alt="${PROFILE.handle}"
        style="width:88px; height:88px; object-fit:cover; border:1px solid var(--line);"
        onerror="this.style.display='none';"
      />
      <div>
        <div class="mono" style="color:var(--cyan);">${PROFILE.role} · ${PROFILE.location}</div>
        <p class="sm" style="margin-top:6px; max-width:600px;">${PROFILE.summary}</p>
      </div>
    </div>

    <h2 class="mono" style="font-size:0.95rem; margin-bottom:10px; color:var(--green);">Experience</h2>
    ${PROFILE.experience
      .map(
        (e) => `
        <div style="margin-bottom:14px;">
          <div><strong>${e.title}</strong> — <span class="muted">${e.org} (${e.period})</span></div>
          <ul class="sm" style="padding-left:18px; margin-top:4px;">
            ${e.notes.map((n) => `<li>${n}</li>`).join('')}
          </ul>
        </div>
      `
      )
      .join('')}

    <h2 class="mono" style="font-size:0.95rem; margin:18px 0 10px; color:var(--green);">Stack</h2>
    <div class="sm" style="display:grid; gap:6px;">
      ${Object.entries(PROFILE.stack)
        .map(([k, v]) => `<div><span class="mono" style="color:var(--cyan);">${k}:</span> ${v.join(', ')}</div>`)
        .join('')}
    </div>

    <h2 class="mono" style="font-size:0.95rem; margin:18px 0 8px; color:var(--green);">Contact</h2>
    <div class="mono sm">
      email: ${PROFILE.contact.email}<br/>
      github: ${PROFILE.contact.github}<br/>
      linkedin: ${PROFILE.contact.linkedin}
    </div>
  `;
}

// Tampilkan profil awal saat halaman dibuka
renderProfile();
renderPlainView();