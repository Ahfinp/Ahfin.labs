import {
  ACHIEVEMENTS,
  CATEGORY_FILTERS,
  EDUCATIONS,
  EXPERIENCES,
  KEY_METRICS,
  PROFILE,
  TECH_PILLARS,
  type TechPillar,
} from '../data/portfolioData';
import { escapeHtml } from './portfolioLogic';

function renderTechIconSvg(id: TechPillar['id']): string {
  switch (id) {
    case 'networking':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>`;
    case 'coding':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>`;
    case 'design':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`;
    case 'blockchain':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4"/><path d="M17.5 10v4"/><path d="M14 17.5h-4"/><path d="M6.5 14v-4"/></svg>`;
  }
}

export function generateStandalonePortfolioHtml(): string {
  const metricsHtml = KEY_METRICS.map(
    (m) => `
      <div class="metric">
        <div class="metric-value mono">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
      </div>`
  ).join('');

  const educationsHtml = EDUCATIONS.map(
    (edu) => `
      <article class="exp-item">
        <div class="exp-meta">
          <div class="exp-period mono">${escapeHtml(edu.period)}</div>
          <div class="exp-location">Pendidikan · ${escapeHtml(edu.location)}</div>
          ${edu.status ? `<div class="exp-status">${escapeHtml(edu.status)}</div>` : ''}
        </div>
        <div class="exp-body">
          <h3>${escapeHtml(edu.school)}</h3>
          <p class="exp-company muted">${escapeHtml(edu.degree)}</p>
          <p class="exp-desc">${escapeHtml(edu.description)}</p>
          <p class="exp-skills">${edu.skills.map(escapeHtml).join(' · ')}</p>
        </div>
      </article>`
  ).join('');

  const experiencesHtml = EXPERIENCES.map(
    (exp) => `
      <article class="exp-item">
        <div class="exp-meta">
          <div class="exp-period mono">${escapeHtml(exp.period)}</div>
          <div class="exp-location">${escapeHtml(exp.location)}</div>
          ${exp.note ? `<div class="exp-note">${escapeHtml(exp.note)}</div>` : ''}
        </div>
        <div class="exp-body">
          <h3>${escapeHtml(exp.role)}</h3>
          <p class="exp-company">${escapeHtml(exp.company)}</p>
          <ul>
            ${exp.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
          </ul>
        </div>
      </article>`
  ).join('');

  const techHtml = TECH_PILLARS.map(
    (pillar) => `
      <article class="tech-card">
        <div class="tech-icon">${renderTechIconSvg(pillar.id)}</div>
        <div class="tech-sub">${escapeHtml(pillar.subtitle)}</div>
        <h3>${escapeHtml(pillar.title)}</h3>
        <p>${escapeHtml(pillar.description)}</p>
        <div class="tech-skills">${pillar.skills.map(escapeHtml).join(' · ')}</div>
      </article>`
  ).join('');

  const filtersHtml = CATEGORY_FILTERS.map(
    (f, idx) =>
      `<button type="button" class="filter-btn${idx === 0 ? ' active' : ''}" data-filter="${f.id}">${escapeHtml(f.label)}</button>`
  ).join('');

  const achievementsHtml = ACHIEVEMENTS.map(
    (a) => `
      <article class="card" data-category="${a.category}">
        <div class="card-meta">
          <span>${escapeHtml(a.categoryLabel)}</span>
          <span aria-hidden="true">·</span>
          <span class="mono">${escapeHtml(a.year)}</span>
        </div>
        <h3>${escapeHtml(a.title)}</h3>
        <p class="card-issuer">${escapeHtml(a.issuer)}</p>
        <p class="card-summary">${escapeHtml(a.summary)}</p>
        <div class="card-footer">
          <span>${escapeHtml(a.dateLabel)}</span>
          ${a.credentialId ? `<span class="mono">ID: ${escapeHtml(a.credentialId)}</span>` : a.highlight ? `<span>${escapeHtml(a.highlight)}</span>` : ''}
        </div>
      </article>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(PROFILE.name)} — Computer Science &amp; Network Engineer</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #06080d;
      --surface: #0a0e17;
      --card: #0d121d;
      --ink: #f1f5f9;
      --muted: #94a3b8;
      --line: #1e283a;
      --accent: #2563eb;
      --accent-bright: #3b82f6;
      --accent-soft: #60a5fa;
      --mint: #34d399;
      --radius: 14px;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; scroll-padding-top: 84px; }
    body {
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.65;
      -webkit-font-smoothing: antialiased;
    }
    a { color: inherit; text-decoration: none; }
    .mono { font-family: "JetBrains Mono", ui-monospace, monospace; font-variant-numeric: tabular-nums; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }

    /* Sticky Floating Navbar */
    .navbar {
      position: sticky; top: 0; z-index: 50;
      background: rgba(6, 8, 13, 0.9);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--line);
    }
    .nav-inner { height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 32px; }
    .brand { font-family: "Bricolage Grotesque", sans-serif; font-size: 1.15rem; font-weight: 800; letter-spacing: -0.02em; color: #fff; white-space: nowrap; }
    .nav-links { display: flex; align-items: center; gap: 28px; font-size: 0.9rem; color: var(--muted); }
    .nav-links a { white-space: nowrap; padding-bottom: 2px; border-bottom: 1px solid transparent; transition: color 180ms ease, border-color 180ms ease; }
    .nav-links a:hover { color: #fff; border-bottom-color: var(--accent-bright); }
    .btn-primary {
      display: inline-flex; align-items: center; justify-content: center;
      padding: 10px 20px; border-radius: 8px; background: var(--accent); color: #fff;
      font-size: 0.875rem; font-weight: 600; white-space: nowrap; transition: all 180ms ease;
    }
    .btn-primary:hover { background: var(--accent-bright); box-shadow: 0 0 24px -6px rgba(59,130,246,0.75); }
    .btn-secondary {
      display: inline-flex; align-items: center; justify-content: center;
      padding: 10px 20px; border-radius: 8px; border: 1px solid var(--line); background: var(--card);
      color: var(--ink); font-size: 0.875rem; font-weight: 500; white-space: nowrap; transition: border-color 180ms ease;
    }
    .btn-secondary:hover { border-color: rgba(59,130,246,0.6); }

    /* Hero with subtle grid texture */
    .hero {
      position: relative; padding: 56px 0 48px;
      background-image:
        radial-gradient(640px circle at 72% 35%, rgba(37, 99, 235, 0.16), transparent 65%),
        linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px);
      background-size: auto, 48px 48px, 48px 48px;
    }
    .hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
    .kicker { font-size: 0.875rem; color: var(--muted); margin-bottom: 16px; }
    h1, h2 { font-family: "Bricolage Grotesque", sans-serif; }
    h1 { font-size: clamp(2.3rem, 4.4vw, 3.6rem); line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; color: #fff; text-wrap: balance; margin-bottom: 20px; }
    .hero-copy { max-width: 56ch; color: var(--muted); font-size: 1rem; margin-bottom: 14px; }
    .hero-focus { font-size: 0.84rem; color: var(--muted); margin-bottom: 28px; }
    .hero-focus strong { color: var(--accent-soft); }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }

    .widgets { display: grid; gap: 16px; }
    .live-card { background: rgba(13,18,29,0.92); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px; }
    .profile-row { display: flex; align-items: center; gap: 16px; }
    .avatar { width: 72px; height: 72px; border-radius: 12px; border: 1px solid rgba(59,130,246,0.4); background: #121928; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 700; color: var(--accent-soft); flex-shrink: 0; }
    .clock-label { font-size: 0.78rem; color: var(--muted); }
    .clock-time { font-size: 1.65rem; font-weight: 600; color: #fff; letter-spacing: -0.02em; line-height: 1.2; }
    .clock-date { font-size: 0.78rem; color: var(--muted); }
    .countdown-box { margin-top: 16px; background: #070a12; border: 1px solid var(--line); border-radius: 12px; padding: 14px; }
    .countdown-head { display: flex; justify-content: space-between; font-size: 0.78rem; margin-bottom: 10px; font-weight: 600; color: #e2e8f0; }
    .countdown-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; text-align: center; }
    .cd-unit { background: var(--card); border: 1px solid var(--line); border-radius: 8px; padding: 8px 4px; }
    .cd-val { font-size: 1rem; font-weight: 700; color: #fff; }
    .cd-lbl { font-size: 0.68rem; color: var(--muted); }
    .progress-meta { display: flex; justify-content: space-between; font-size: 0.7rem; color: var(--muted); margin-top: 10px; }
    .progress-track { height: 6px; border-radius: 99px; background: var(--line); overflow: hidden; margin-top: 4px; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, #2563eb, #60a5fa); border-radius: 99px; }

    /* Ping Terminal */
    .terminal { background: #070a12; border: 1px solid var(--line); border-radius: var(--radius); color: #e2e8f0; overflow: hidden; box-shadow: 0 18px 40px -24px rgba(37,99,235,0.45); }
    .term-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; padding: 12px 16px; border-bottom: 1px solid var(--line); background: var(--card); font-size: 0.76rem; }
    .term-hosts { display: flex; gap: 6px; }
    .host-btn { border: none; background: transparent; color: #94a3b8; font-family: inherit; font-size: 0.72rem; padding: 4px 8px; border-radius: 6px; cursor: pointer; }
    .host-btn.active { background: var(--accent); color: #fff; }
    .term-body { padding: 12px 16px; font-size: 0.76rem; line-height: 1.55; }
    .term-intro { color: #64748b; margin-bottom: 8px; }
    .term-log { height: 86px; overflow: hidden; display: grid; gap: 4px; align-content: start; }
    .term-ms { color: var(--mint); font-weight: 600; }
    .term-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 16px; border-top: 1px solid var(--line); background: #0b101b; font-size: 0.72rem; color: #94a3b8; }
    .term-ctrl { border: 1px solid var(--line); background: transparent; color: #f8fafc; font-size: 0.72rem; padding: 4px 10px; border-radius: 6px; cursor: pointer; }

    /* Metrics */
    .metrics { margin-top: 48px; padding: 28px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
    .metric-value { font-size: 1.75rem; font-weight: 700; color: #fff; letter-spacing: -0.02em; margin-bottom: 4px; }
    .metric-label { font-size: 0.84rem; color: var(--muted); }

    /* Sections */
    section.block { padding: 80px 0; border-bottom: 1px solid var(--line); }
    section.block.alt { background: var(--surface); }
    .section-head { margin-bottom: 40px; max-width: 62ch; }
    .section-head h2 { font-size: clamp(1.85rem, 3.2vw, 2.4rem); font-weight: 700; color: #fff; letter-spacing: -0.025em; margin-bottom: 10px; }
    .section-head p { color: var(--muted); font-size: 0.98rem; }

    /* Experience & Education */
    .exp-list { display: grid; }
    .exp-item { display: grid; grid-template-columns: 260px 1fr; gap: 32px; padding: 32px 0; border-top: 1px solid var(--line); }
    .exp-period { font-size: 0.88rem; font-weight: 600; color: #fff; }
    .exp-location, .exp-note { font-size: 0.82rem; color: var(--muted); margin-top: 4px; }
    .exp-status { font-size: 0.78rem; font-weight: 600; color: var(--accent-soft); margin-top: 6px; }
    .exp-body h3 { font-size: 1.2rem; font-weight: 600; color: #fff; margin-bottom: 4px; }
    .exp-company { font-size: 0.9rem; color: var(--accent-soft); font-weight: 500; margin-bottom: 12px; }
    .exp-company.muted { color: var(--muted); }
    .exp-desc { font-size: 0.92rem; color: var(--muted); max-width: 62ch; margin-bottom: 8px; }
    .exp-skills { font-size: 0.8rem; font-weight: 500; color: #cbd5e1; }
    .exp-body ul { padding-left: 18px; display: grid; gap: 8px; color: #cbd5e1; font-size: 0.92rem; }

    /* Filters & Achievement Cards */
    .filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 28px; }
    .filter-btn { padding: 8px 16px; border: 1px solid var(--line); background: var(--card); color: var(--muted); border-radius: 8px; font-size: 0.85rem; font-weight: 500; cursor: pointer; transition: all 160ms ease; }
    .filter-btn:hover { color: #fff; border-color: rgba(59,130,246,0.5); }
    .filter-btn.active { background: var(--accent); border-color: var(--accent); color: #fff; }
    .cards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    .card {
      background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 24px;
      display: flex; flex-direction: column;
      transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 220ms cubic-bezier(0.16, 1, 0.3, 1), border-color 220ms ease;
    }
    .card:hover { transform: translateY(-5px) scale(1.018); box-shadow: 0 24px 54px -20px rgba(37,99,235,0.35); border-color: rgba(59,130,246,0.65); }
    .card.hidden { display: none; }
    .card-meta { font-size: 0.78rem; color: var(--muted); display: flex; gap: 8px; margin-bottom: 10px; }
    .card h3 { font-size: 1.05rem; font-weight: 600; color: #fff; letter-spacing: -0.015em; margin-bottom: 4px; }
    .card-issuer { font-size: 0.84rem; color: var(--accent-soft); font-weight: 500; margin-bottom: 10px; }
    .card-summary { font-size: 0.88rem; color: var(--muted); margin-bottom: 16px; flex: 1; }
    .card-footer { padding-top: 12px; border-top: 1px solid var(--line); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; font-size: 0.76rem; color: var(--muted); }

    /* Tech Grid */
    .tech-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
    .tech-card { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 24px; transition: transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease; }
    .tech-card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px -18px rgba(37,99,235,0.28); border-color: rgba(59,130,246,0.5); }
    .tech-icon { width: 44px; height: 44px; border-radius: 10px; background: rgba(37,99,235,0.16); border: 1px solid rgba(59,130,246,0.3); color: var(--accent-soft); display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
    .tech-sub { font-size: 0.76rem; color: var(--muted); margin-bottom: 4px; }
    .tech-card h3 { font-size: 1rem; font-weight: 600; color: #fff; margin-bottom: 8px; }
    .tech-card p { font-size: 0.85rem; color: var(--muted); margin-bottom: 14px; }
    .tech-skills { font-size: 0.74rem; color: #cbd5e1; border-top: 1px solid var(--line); padding-top: 12px; }

    /* Contact & Footer */
    .contact-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 48px; align-items: start; }
    .contact-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid var(--line); font-size: 0.92rem; }
    .contact-row span { color: var(--muted); }
    footer { padding: 28px 0; font-size: 0.82rem; color: var(--muted); background: var(--bg); }
    .footer-inner { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }

    @media (max-width: 980px) {
      .hero-grid, .contact-grid { grid-template-columns: 1fr; }
      .cards-grid, .tech-grid { grid-template-columns: repeat(2, 1fr); }
      .metrics { grid-template-columns: repeat(2, 1fr); }
      .exp-item { grid-template-columns: 1fr; gap: 10px; }
    }
    @media (max-width: 640px) {
      .nav-links { display: none; }
      .cards-grid, .tech-grid, .metrics { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header class="navbar">
    <div class="container nav-inner">
      <a href="#tentang" class="brand">${escapeHtml(PROFILE.name)}</a>
      <nav class="nav-links" aria-label="Navigasi utama">
        <a href="#tentang">Tentang</a>
        <a href="#pengalaman">Pengalaman</a>
        <a href="#prestasi">Prestasi</a>
        <a href="#teknologi">Teknologi</a>
      </nav>
      <a href="#kontak" class="btn-primary">Hubungi</a>
    </div>
  </header>

  <main>
    <section id="tentang" class="hero">
      <div class="container">
        <div class="hero-grid">
          <div>
            <p class="kicker">${escapeHtml(PROFILE.campusLabel)} · ${escapeHtml(PROFILE.location)}</p>
            <h1>${escapeHtml(PROFILE.headline)}</h1>
            <p class="hero-copy">${escapeHtml(PROFILE.summary)}</p>
            <p class="hero-focus">Fokus sekarang: <strong>C++ · OOP · Jaringan · Web</strong></p>
            <div class="hero-actions">
              <a href="#pengalaman" class="btn-primary">Lihat Perjalanan</a>
              <a href="${escapeHtml(PROFILE.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">Profil LinkedIn</a>
            </div>
          </div>

          <div class="widgets">
            <div class="live-card">
              <div class="profile-row">
                <div class="avatar" aria-hidden="true">A</div>
                <div>
                  <div class="clock-label">Waktu BINUS · Jakarta (WIB)</div>
                  <div class="clock-time mono" id="binusClock">--:--:--</div>
                  <div class="clock-date" id="binusDate">Memuat tanggal...</div>
                </div>
              </div>
              <div class="countdown-box">
                <div class="countdown-head">
                  <span>Hitung Mundur Lulus BINUS</span>
                  <span class="mono" style="color: var(--muted);">Sep 2030</span>
                </div>
                <div class="countdown-grid">
                  <div class="cd-unit"><div class="cd-val mono" id="cdDays">-</div><div class="cd-lbl">Hari</div></div>
                  <div class="cd-unit"><div class="cd-val mono" id="cdHours">--</div><div class="cd-lbl">Jam</div></div>
                  <div class="cd-unit"><div class="cd-val mono" id="cdMins">--</div><div class="cd-lbl">Menit</div></div>
                  <div class="cd-unit"><div class="cd-val mono" id="cdSecs">--</div><div class="cd-lbl">Detik</div></div>
                </div>
                <div class="progress-meta">
                  <span>Sep 2026 – Sep 2030</span>
                  <span class="mono" id="cdPct">0.0%</span>
                </div>
                <div class="progress-track"><div class="progress-fill" id="cdBar" style="width: 4%;"></div></div>
              </div>
            </div>

            <div class="terminal">
              <div class="term-head">
                <span class="mono" id="termCmd">ping 8.8.8.8</span>
                <div class="term-hosts">
                  <button type="button" class="host-btn active" data-host="8.8.8.8">8.8.8.8</button>
                  <button type="button" class="host-btn" data-host="1.1.1.1">1.1.1.1</button>
                  <button type="button" class="host-btn" data-host="binus.ac.id">binus.ac.id</button>
                </div>
              </div>
              <div class="term-body mono">
                <div class="term-intro" id="termIntro">PING 8.8.8.8 (8.8.8.8): 64 bytes data · Simulasi interaktif</div>
                <div class="term-log" id="termLog"></div>
              </div>
              <div class="term-foot mono">
                <span id="termStats">avg 0.0ms · sent 0</span>
                <button type="button" class="term-ctrl" id="termToggle">Jeda</button>
              </div>
            </div>
          </div>
        </div>

        <div class="metrics">
          ${metricsHtml}
        </div>
      </div>
    </section>

    <section id="pengalaman" class="block alt">
      <div class="container">
        <div class="section-head">
          <h2>Pengalaman &amp; Pendidikan</h2>
          <p>Perjalanan kuliah di BINUS University bersama rekam jejak praktik kerja di industri ISP dan operasional IT event besar.</p>
        </div>
        <div class="exp-list">
          ${educationsHtml}
          ${experiencesHtml}
        </div>
      </div>
    </section>

    <section id="prestasi" class="block">
      <div class="container">
        <div class="section-head">
          <h2>Prestasi &amp; Sertifikasi</h2>
          <p>Sertifikasi kompetensi nasional BNSP, MikroTik MTCNA, Cisco, kemampuan bahasa Inggris, serta pencapaian kompetisi dan organisasi.</p>
        </div>
        <div class="filters" role="group" aria-label="Filter kategori prestasi">
          ${filtersHtml}
        </div>
        <div class="cards-grid" id="cardsGrid">
          ${achievementsHtml}
        </div>
      </div>
    </section>

    <section id="teknologi" class="block alt">
      <div class="container">
        <div class="section-head">
          <h2>Fokus &amp; Eksplorasi Teknologi</h2>
          <p>Kombinasi keahlian inti jaringan komputer, C++/OOP perkuliahan, desain minimalis, dan keamanan blockchain.</p>
        </div>
        <div class="tech-grid">
          ${techHtml}
        </div>
      </div>
    </section>

    <section id="kontak" class="block">
      <div class="container">
        <div class="contact-grid">
          <div>
            <h2 style="font-size: clamp(1.75rem, 3vw, 2.25rem); letter-spacing: -0.025em; margin-bottom: 12px;">Mari Terhubung</h2>
            <p style="color: var(--muted); max-width: 46ch; margin-bottom: 24px;">Terbuka untuk diskusi teknologi, kolaborasi proyek, maupun peluang IT Support dan jaringan di Jakarta.</p>
            <a href="mailto:${escapeHtml(PROFILE.email)}" class="btn-primary">Kirim Email</a>
          </div>
          <div>
            <div class="contact-row"><span>Email</span><a href="mailto:${escapeHtml(PROFILE.email)}" class="mono">${escapeHtml(PROFILE.email)}</a></div>
            <div class="contact-row"><span>WhatsApp / Telepon</span><a href="${escapeHtml(PROFILE.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="mono">${escapeHtml(PROFILE.phoneDisplay)}</a></div>
            <div class="contact-row"><span>LinkedIn</span><a href="${escapeHtml(PROFILE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">ahfin-bong</a></div>
            <div class="contact-row"><span>Lokasi</span><strong>${escapeHtml(PROFILE.location)}</strong></div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container footer-inner">
      <span>&copy; 2026 ${escapeHtml(PROFILE.name)}. Hak cipta dilindungi.</span>
      <span>BINUS University · ${escapeHtml(PROFILE.location)}</span>
    </div>
  </footer>

  <script>
    // Filter prestasi
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('#cardsGrid .card');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          card.classList.toggle('hidden', filter !== 'semua' && cat !== filter);
        });
      });
    });

    // Jam WIB BINUS & hitung mundur wisuda Sep 2030
    const startMs = new Date('${PROFILE.binusStartIso}').getTime();
    const targetMs = new Date('${PROFILE.binusGraduateIso}').getTime();
    function pad2(n) { return String(n).padStart(2, '0'); }
    function updateClock() {
      const now = new Date();
      document.getElementById('binusClock').textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).format(now);
      document.getElementById('binusDate').textContent = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
      }).format(now);
      const rem = Math.max(0, targetMs - now.getTime());
      const s = Math.floor(rem / 1000);
      document.getElementById('cdDays').textContent = String(Math.floor(s / 86400));
      document.getElementById('cdHours').textContent = pad2(Math.floor((s % 86400) / 3600));
      document.getElementById('cdMins').textContent = pad2(Math.floor((s % 3600) / 60));
      document.getElementById('cdSecs').textContent = pad2(s % 60);
      const pct = Math.min(100, Math.max(0, ((now.getTime() - startMs) / (targetMs - startMs)) * 100));
      document.getElementById('cdPct').textContent = pct.toFixed(1) + '%';
      document.getElementById('cdBar').style.width = Math.max(2, pct) + '%';
    }
    updateClock();
    setInterval(updateClock, 1000);

    // Simulasi interaktif ping 8.8.8.8
    let pingHost = '8.8.8.8';
    let pingRunning = true;
    let pingSeq = 0;
    let pingTimes = [];
    const termLog = document.getElementById('termLog');
    const termStats = document.getElementById('termStats');
    const termToggle = document.getElementById('termToggle');
    function pushPing() {
      pingSeq += 1;
      const base = pingHost === '1.1.1.1' ? 9.4 : pingHost.includes('binus') ? 18.6 : 14.2;
      const ttl = pingHost === '8.8.8.8' ? 117 : pingHost === '1.1.1.1' ? 58 : 54;
      const ms = Math.max(4.1, base + Math.sin(pingSeq * 0.7) * 1.4 + (Math.random() - 0.5) * 5.2);
      pingTimes.push(ms);
      if (pingTimes.length > 24) pingTimes.shift();
      const row = document.createElement('div');
      row.innerHTML = '64B from <span style="color:#93c5fd">' + pingHost + '</span>: icmp_seq=' + pingSeq + ' ttl=' + ttl + ' time=<span class="term-ms">' + ms.toFixed(1) + ' ms</span>';
      termLog.appendChild(row);
      while (termLog.children.length > 4) termLog.removeChild(termLog.firstChild);
      const avg = pingTimes.reduce((a, b) => a + b, 0) / pingTimes.length;
      termStats.textContent = 'avg ' + avg.toFixed(1) + 'ms · sent ' + pingTimes.length;
    }
    pushPing(); pushPing(); pushPing();
    setInterval(() => { if (pingRunning) pushPing(); }, 1100);
    termToggle.addEventListener('click', () => {
      pingRunning = !pingRunning;
      termToggle.textContent = pingRunning ? 'Jeda' : 'Mulai';
    });
    document.querySelectorAll('.host-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.host-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        pingHost = btn.getAttribute('data-host');
        pingSeq = 0; pingTimes = []; termLog.innerHTML = '';
        document.getElementById('termCmd').textContent = 'ping ' + pingHost;
        document.getElementById('termIntro').textContent = 'PING ' + pingHost + ' (' + pingHost + '): 64 bytes data · Simulasi interaktif';
        pushPing();
      });
    });
  </script>
</body>
</html>`;
}
