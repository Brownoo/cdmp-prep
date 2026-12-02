import './styles.css';
import { KA } from './data/areas.js';
import { NOTES } from './data/notes.js';
import { QRAW } from './data/questions.js';
import { hash, allocate, tier } from './lib/core.js';

(function () {
  const $app = document.getElementById('app');
  const KAM = Object.fromEntries(KA.map(a => [a.k, a]));
  const L = 'ABCDE';

  // Question bank: correct answer is option 0 in source; options are shuffled at display time.
  const QB = [];
  Object.entries(QRAW).forEach(([k, list]) => list.forEach(([q, o, e, ref]) => QB.push({ id: k + '_' + hash(q), k, q, o, e, ref })));
  const QI = Object.fromEntries(QB.map(q => [q.id, q]));
  const CARDS = [];
  Object.entries(NOTES).forEach(([k, n]) => n.concepts.forEach(([f, b]) => CARDS.push({ id: k + '_' + hash(f), k, f, b })));
  const CI = Object.fromEntries(CARDS.map(c => [c.id, c]));

  // ---------- storage ----------
  const KEY = 'cdmp-prep-v1';
  const blank = () => ({ ans: {}, exams: [], cards: {}, read: {}, active: null });
  let S = blank();
  try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw) S = Object.assign(blank(), raw); } catch { /* storage unavailable */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage unavailable */ } }

  // ---------- utils ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const refTag = q => q.ref ? ` <span class="ref">DMBOK2 Ch ${esc(q.ref)}</span>` : '';
  const pct = (c, t) => t ? Math.round(c / t * 100) : 0;
  const perm = n => shuffle([...Array(n).keys()]);
  const fmtTime = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  const fmtDate = t => new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  const DAY = 86400000;
  function barCls(p, t) { if (!t) return ''; return p >= 70 ? 'good' : p < 60 ? 'bad' : ''; }

  function record(id, ok) {
    const r = S.ans[id] || { c: 0, w: 0 };
    if (ok) r.c++; else r.w++;
    r.last = ok ? 1 : 0; r.t = Date.now();
    S.ans[id] = r;
  }
  function kaStats() {
    const st = {};
    KA.forEach(a => st[a.k] = { c: 0, t: 0, seen: 0, total: 0, wrongNow: 0 });
    QB.forEach(q => {
      const s = st[q.k]; s.total++;
      const r = S.ans[q.id];
      if (r) { s.seen++; s.c += r.c; s.t += r.c + r.w; if (r.last === 0) s.wrongNow++; }
    });
    return st;
  }
  function projected(st) {
    let ws = 0, acc = 0, cov = 0;
    KA.forEach(a => { const s = st[a.k]; if (s.t) { ws += a.w; acc += a.w * s.c / s.t; } if (s.t >= 3) cov += a.w; });
    return { score: ws ? Math.round(acc / ws) : null, coverage: cov };
  }
  function dueCards() { const now = Date.now(); return CARDS.filter(c => { const r = S.cards[c.id]; return r && r.due <= now; }); }

  // ---------- router ----------
  let P = null;   // practice session
  let F = null;   // flashcard session
  let timerId = null;
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  function route() {
    stopTimer();
    const parts = (location.hash.slice(1) || '/').split('/').filter(Boolean);
    const [a, b, c] = parts;
    document.querySelectorAll('#links a').forEach(l => l.classList.toggle('on', l.dataset.r === (a || '')));
    window.scrollTo(0, 0);
    if (!a) return viewDash();
    if (a === 'study') return b && KAM[b] ? viewStudyKA(b) : viewStudy();
    if (a === 'practice') return P ? viewPractice() : viewPracticeSetup(b);
    if (a === 'exam') return b === 'result' ? viewResult(+c) : (S.active ? viewExam() : viewExamSetup());
    if (a === 'cards') return F ? viewCards() : viewCardsHome();
    if (a === 'review') return viewMistakes();
    if (a === 'guide') return viewGuide();
    viewDash();
  }
  window.addEventListener('hashchange', route);
  const go = h => { if (location.hash === h) route(); else location.hash = h; };
  const render = html => { $app.innerHTML = html; };

  // ---------- dashboard ----------
  function viewDash() {
    const st = kaStats();
    const pr = projected(st);
    const t = tier(pr.score);
    const answered = Object.values(S.ans).reduce((n, r) => n + r.c + r.w, 0);
    const seen = Object.keys(S.ans).filter(id => QI[id]).length;
    const due = dueCards().length;
    const last = S.exams[S.exams.length - 1];
    const best = S.exams.length ? Math.max(...S.exams.filter(e => e.n >= 50).map(e => e.pct), 0) : null;
    const weak = KA.map(a => ({ a, s: st[a.k] })).filter(x => x.s.t >= 3).sort((x, y) => (x.s.c / x.s.t) - (y.s.c / y.s.t)).slice(0, 3);
    const marks = [60, 70, 80].map(m => `<div class="mark" style="left:${m}%"><span>${m}</span></div>`).join('');

    render(`
      ${S.active ? `<div class="card banner"><div><strong>Mock exam in progress.</strong> <span class="muted">${fmtTime((S.active.ends - Date.now()) / 1000)} remaining · ${S.active.resp.filter(r => r >= 0).length}/${S.active.qs.length} answered</span></div><a class="btn primary sm" href="#/exam">Resume exam</a></div>` : ''}
      <section class="hero">
        <div class="hero-text">
          <p class="eyebrow">DAMA CDMP · Data Management Fundamentals</p>
          <h1>Prepare for the CDMP exam, one knowledge area at a time.</h1>
          <p class="lead">${QB.length} practice questions across all 14 DMBOK2 knowledge areas, weighted like the real exam. Timed 100-question mock exams, targeted practice, study notes and spaced-repetition flashcards.</p>
          <div class="actions">
            <a class="btn primary" href="#/exam">Start mock exam</a>
            <a class="btn" href="#/practice">Practice questions</a>
            <a class="btn" href="#/cards">Flashcards ${due ? `<span class="pill">${due} due</span>` : ''}</a>
          </div>
        </div>
        <div class="card score">
          <div class="label">Projected exam score</div>
          <div class="big">${pr.score == null ? '—' : pr.score + '%'}</div>
          <div class="tier">${t.name}</div>
          <div class="scale"><div class="fill" style="width:${pr.score || 0}%"></div>${marks}</div>
          <div class="small muted">Weighted by exam blueprint · ${pr.coverage}% of exam weight covered with 3+ answers</div>
        </div>
      </section>

      <section class="grid g4">
        <div class="card stat"><div class="v">${answered}</div><div class="k">Answers given</div></div>
        <div class="card stat"><div class="v">${seen}<span class="muted small"> / ${QB.length}</span></div><div class="k">Questions seen</div></div>
        <div class="card stat"><div class="v">${S.exams.length}</div><div class="k">Mock exams taken</div></div>
        <div class="card stat"><div class="v">${best ? best + '%' : '—'}</div><div class="k">Best mock (50+ Q)</div></div>
      </section>

      ${weak.length ? `<section>
        <div class="section-head"><h2>Focus next</h2><span class="muted small">Your three weakest areas</span></div>
        <div class="grid g3">${weak.map(({ a, s }) => `
          <div class="card">
            <div class="small muted">Chapter ${a.ch} · ${a.w}% of exam</div>
            <h3 style="margin:6px 0 10px">${esc(a.name)}</h3>
            <div class="bar ${barCls(pct(s.c, s.t), s.t)}"><span style="width:${pct(s.c, s.t)}%"></span></div>
            <div class="small muted" style="margin:8px 0 14px">${pct(s.c, s.t)}% accuracy over ${s.t} answers</div>
            <div class="actions"><a class="btn sm primary" href="#/practice/${a.k}">Practice</a><a class="btn sm" href="#/study/${a.k}">Review notes</a></div>
          </div>`).join('')}
        </div></section>` : ''}

      <section>
        <div class="section-head"><h2>Knowledge areas</h2><span class="muted small">Exam weighting per DMBOK2 blueprint</span></div>
        <div class="card table-card"><table class="table">
          <thead><tr><th>Area</th><th class="num">Weight</th><th style="width:28%">Accuracy</th><th class="num hide-sm">Seen</th><th></th></tr></thead>
          <tbody>${KA.map(a => { const s = st[a.k], p = pct(s.c, s.t); return `
            <tr>
              <td><span class="ch">${String(a.ch).padStart(2, '0')}</span><a href="#/study/${a.k}" class="kaname" style="text-decoration:none">${esc(a.name)}</a></td>
              <td class="num">${a.w}%</td>
              <td><div style="display:flex;align-items:center;gap:10px"><div class="bar ${barCls(p, s.t)}" style="flex:1"><span style="width:${s.t ? p : 0}%"></span></div><span class="small mono" style="width:36px;text-align:right">${s.t ? p + '%' : '—'}</span></div></td>
              <td class="num hide-sm muted">${s.seen}/${s.total}</td>
              <td class="num"><a class="btn sm ghost" href="#/practice/${a.k}">Practice</a></td>
            </tr>`; }).join('')}
          </tbody></table></div>
      </section>

      <section>
        <div class="section-head"><h2>Recent mock exams</h2>${S.exams.length ? '<a class="btn sm ghost" href="#/exam">New exam</a>' : ''}</div>
        ${S.exams.length ? `<div class="card table-card"><table class="table"><thead><tr><th>Date</th><th>Format</th><th class="num">Score</th><th class="num hide-sm">Time</th><th></th></tr></thead><tbody>
          ${S.exams.map((e, i) => ({ e, i })).reverse().slice(0, 8).map(({ e, i }) => `<tr><td>${fmtDate(e.date)}</td><td>${esc(e.label)}</td><td class="num"><strong>${e.pct}%</strong></td><td class="num hide-sm muted">${fmtTime(e.dur)}</td><td class="num"><a class="btn sm ghost" href="#/exam/result/${i}">Review</a></td></tr>`).join('')}
        </tbody></table></div>` : `<div class="card empty">No mock exams yet. A full 100-question simulation is the best way to benchmark readiness.<div style="margin-top:16px"><a class="btn primary" href="#/exam">Take your first mock exam</a></div></div>`}
      </section>
      ${last ? '' : ''}
    `);
  }

  // ---------- study ----------
  function viewStudy() {
    const st = kaStats();
    render(`
      <div class="section-head"><div><p class="eyebrow">DMBOK2 study notes</p><h1>Study</h1></div><span class="muted small">${Object.keys(S.read).length} of ${KA.length} areas marked as read</span></div>
      <p class="lead" style="margin-bottom:28px">Concise notes per knowledge area: definition, goals, key concepts, frameworks and exam traps. Prioritize the four 11% areas — Governance, Modeling, Metadata and Quality — they make up 44% of the exam.</p>
      <div class="grid g3">${KA.map(a => { const s = st[a.k]; return `
        <a class="card ka-card" href="#/study/${a.k}">
          <div class="top-row"><span>Chapter ${a.ch}</span><span>${a.w}% of exam</span></div>
          <h3>${esc(a.name)}</h3>
          <div class="small muted">${NOTES[a.k].concepts.length} concepts · ${s.total} questions ${S.read[a.k] ? '· <span class="done">Read</span>' : ''}</div>
        </a>`; }).join('')}
      </div>`);
  }

  function viewStudyKA(k) {
    const a = KAM[k], n = NOTES[k], s = kaStats()[k];
    const i = KA.indexOf(a), prev = KA[i - 1], next = KA[i + 1];
    render(`
      <p class="small"><a href="#/study" class="muted">← All knowledge areas</a></p>
      <div class="side-layout">
        <article class="notes">
          <p class="eyebrow">Chapter ${a.ch} · ${a.w}% of exam</p>
          <h1>${esc(a.name)}</h1>
          <div class="defn">${esc(n.summary)}</div>
          <h2>Goals</h2>
          <ul>${n.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul>
          <h2>Key concepts</h2>
          <dl class="card terms" style="padding:4px 22px">${n.concepts.map(([t, d]) => `<div class="term"><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
          <h2>Frameworks & models</h2>
          <ul>${n.frameworks.map(g => `<li>${esc(g)}</li>`).join('')}</ul>
          <h2>Exam tips</h2>
          <ul>${n.tips.map(g => `<li>${esc(g)}</li>`).join('')}</ul>
          <div class="qfoot">
            ${prev ? `<a class="btn ghost" href="#/study/${prev.k}">← ${esc(prev.name)}</a>` : '<span></span>'}
            ${next ? `<a class="btn ghost" href="#/study/${next.k}">${esc(next.name)} →</a>` : ''}
          </div>
        </article>
        <aside class="card sticky">
          <div class="small muted">Your accuracy</div>
          <div style="font-size:28px;font-weight:600;margin:2px 0 8px">${s.t ? pct(s.c, s.t) + '%' : '—'}</div>
          <div class="bar ${barCls(pct(s.c, s.t), s.t)}"><span style="width:${pct(s.c, s.t)}%"></span></div>
          <div class="small muted" style="margin:8px 0 18px">${s.seen}/${s.total} questions seen</div>
          <div class="grid" style="gap:8px">
            <a class="btn primary" href="#/practice/${k}" style="justify-content:center">Practice this area</a>
            <button class="btn" data-act="cards-ka" data-k="${k}" style="justify-content:center">Flashcards (${n.concepts.length})</button>
            <button class="btn ${S.read[k] ? 'on' : ''}" data-act="mark-read" data-k="${k}" style="justify-content:center">${S.read[k] ? '✓ Marked as read' : 'Mark as read'}</button>
          </div>
        </aside>
      </div>`);
  }

  // ---------- practice ----------
  let pSel = null, pCount = 20, pMode = 'smart';
  function viewPracticeSetup(pre) {
    if (pre && KAM[pre]) pSel = new Set([pre]);
    if (!pSel) pSel = new Set(KA.map(a => a.k));
    const st = kaStats();
    const wrongCount = QB.filter(q => S.ans[q.id] && S.ans[q.id].last === 0).length;
    render(`
      <p class="eyebrow">Untimed · instant feedback</p>
      <h1>Practice</h1>
      <p class="lead" style="margin-bottom:28px">Answer questions with explanations after each one. Use this to learn; use the mock exam to measure.</p>
      <div class="card">
        <div class="field">
          <label>Knowledge areas</label>
          <div class="actions" style="margin-bottom:10px">
            <button class="btn sm" data-act="p-all">All</button>
            <button class="btn sm" data-act="p-none">None</button>
            <button class="btn sm" data-act="p-weak">Weak areas only</button>
            <button class="btn sm" data-act="p-heavy">11% areas</button>
          </div>
          <div class="ka-pick">${KA.map(a => `<label><input type="checkbox" data-act="p-toggle" data-k="${a.k}" ${pSel.has(a.k) ? 'checked' : ''}> ${esc(a.name)} <span class="w">${st[a.k].total} Q</span></label>`).join('')}</div>
        </div>
        <div class="field">
          <label>Number of questions</label>
          <div class="choices">${[10, 20, 40, 0].map(n => `<button class="chip ${pCount === n ? 'on' : ''}" data-act="p-count" data-n="${n}">${n || 'All'}</button>`).join('')}</div>
        </div>
        <div class="field">
          <label>Question selection</label>
          <div class="choices">
            <button class="chip ${pMode === 'smart' ? 'on' : ''}" data-act="p-mode" data-m="smart">Smart (unseen & missed first)</button>
            <button class="chip ${pMode === 'random' ? 'on' : ''}" data-act="p-mode" data-m="random">Random</button>
            <button class="chip ${pMode === 'wrong' ? 'on' : ''}" data-act="p-mode" data-m="wrong">Only missed (${wrongCount})</button>
          </div>
        </div>
        <button class="btn primary" data-act="p-start">Start practice</button>
      </div>`);
  }
  function startPractice(ids) {
    if (!ids.length) { alert('No questions match this selection.'); return; }
    P = { qs: ids, ord: ids.map(id => perm(QI[id].o.length)), i: 0, picked: null, res: [] };
    go('#/practice');
  }
  function buildPractice() {
    let pool = QB.filter(q => pSel.has(q.k));
    if (pMode === 'wrong') pool = pool.filter(q => S.ans[q.id] && S.ans[q.id].last === 0);
    let ids;
    if (pMode === 'smart') {
      const score = q => { const r = S.ans[q.id]; if (!r) return 0; if (r.last === 0) return 1; return 2 + r.c - r.w; };
      ids = shuffle(pool).sort((a, b) => score(a) - score(b)).map(q => q.id);
    } else ids = shuffle(pool).map(q => q.id);
    if (pCount) ids = ids.slice(0, pCount);
    startPractice(shuffle(ids));
  }
  function viewPractice() {
    if (P.i >= P.qs.length) return viewPracticeDone();
    const q = QI[P.qs[P.i]], ord = P.ord[P.i], a = KAM[q.k];
    const done = P.picked != null;
    const correct = done && P.picked === 0;
    render(`
      <div class="qwrap">
        <div class="qhead"><span>Question ${P.i + 1} of ${P.qs.length} · ${esc(a.name)}</span><span>${P.res.filter(Boolean).length} correct · <button class="btn sm ghost" data-act="p-quit">End session</button></span></div>
        <div class="progress"><span style="width:${P.i / P.qs.length * 100}%"></span></div>
        <div class="qtext">${esc(q.q)}</div>
        <div class="opts">${ord.map((oi, pos) => {
          let cls = '';
          if (done) { if (oi === 0) cls = 'right'; else if (oi === P.picked) cls = 'wrong'; }
          return `<button class="opt ${cls}" data-act="p-pick" data-o="${oi}" ${done ? 'disabled' : ''}><span class="l">${L[pos]}</span><span>${esc(q.o[oi])}</span></button>`;
        }).join('')}</div>
        ${done ? `<div class="explain"><strong>${correct ? 'Correct.' : 'Incorrect — the answer is ' + L[ord.indexOf(0)] + '.'}</strong> ${esc(q.e)}${refTag(q)}</div>
        <div class="qfoot"><a class="btn ghost sm" href="#/study/${q.k}">Review ${esc(a.name)} notes</a><button class="btn primary" data-act="p-next">${P.i + 1 < P.qs.length ? 'Next question' : 'See results'} →</button></div>`
        : `<div class="qfoot"><span class="small muted hide-sm">Keys: <span class="kbd">1</span>–<span class="kbd">5</span> or <span class="kbd">A</span>–<span class="kbd">E</span> to answer, <span class="kbd">Enter</span> for next</span></div>`}
      </div>`);
  }
  function viewPracticeDone() {
    const c = P.res.filter(Boolean).length, n = P.res.length;
    const byKa = {};
    P.qs.slice(0, n).forEach((id, i) => { const k = QI[id].k; byKa[k] = byKa[k] || [0, 0]; byKa[k][1]++; if (P.res[i]) byKa[k][0]++; });
    const missed = P.qs.slice(0, n).filter((id, i) => !P.res[i]);
    render(`
      <div class="qwrap">
        <p class="eyebrow">Practice complete</p>
        <div class="result-big">${pct(c, n)}%</div>
        <p class="muted" style="margin-top:8px">${c} of ${n} correct</p>
        <div class="card table-card" style="margin:24px 0"><table class="table"><tbody>
          ${Object.entries(byKa).map(([k, [cc, t]]) => `<tr><td>${esc(KAM[k].name)}</td><td class="num">${cc}/${t}</td><td style="width:30%"><div class="bar ${barCls(pct(cc, t), t)}"><span style="width:${pct(cc, t)}%"></span></div></td></tr>`).join('')}
        </tbody></table></div>
        <div class="actions">
          ${missed.length ? `<button class="btn primary" data-act="p-retry">Retry ${missed.length} missed</button>` : ''}
          <button class="btn" data-act="p-new">New session</button>
          <a class="btn ghost" href="#/">Dashboard</a>
        </div>
      </div>`);
    P._missed = missed;
  }

  // ---------- exam ----------
  const FORMATS = [
    { id: 'full', label: 'Full exam', n: 100, min: 90, desc: '100 questions · 90 minutes · standard timing' },
    { id: 'esl', label: 'Full exam (ESL)', n: 100, min: 110, desc: '100 questions · 110 minutes · English as a second language timing' },
    { id: 'half', label: 'Half exam', n: 50, min: 45, desc: '50 questions · 45 minutes · same pace' },
    { id: 'sprint', label: 'Sprint', n: 25, min: 23, desc: '25 questions · 23 minutes · quick check' }
  ];
  let eFmt = 'full';
  function viewExamSetup() {
    render(`
      <p class="eyebrow">Timed simulation</p>
      <h1>Mock exam</h1>
      <p class="lead" style="margin-bottom:28px">Questions are drawn in proportion to the official knowledge-area weighting. No feedback until you submit — just like the real exam.</p>
      <div class="side-layout">
        <div class="card">
          <div class="field"><label>Format</label>
            <div class="grid" style="gap:8px">${FORMATS.map(f => `
              <label class="card" style="padding:14px 16px;cursor:pointer;display:flex;gap:12px;align-items:center;${eFmt === f.id ? 'border-color:var(--ink)' : ''}">
                <input type="radio" name="fmt" data-act="e-fmt" data-f="${f.id}" ${eFmt === f.id ? 'checked' : ''} style="accent-color:var(--ink)">
                <span><strong>${f.label}</strong><br><span class="small muted">${f.desc}</span></span>
              </label>`).join('')}
            </div>
          </div>
          <button class="btn primary" data-act="e-start">Begin exam</button>
        </div>
        <aside class="card">
          <h3>Exam conditions</h3>
          <ul class="small" style="padding-left:18px;color:var(--ink-2)">
            <li>One question at a time; move freely between questions.</li>
            <li>Flag questions to revisit before submitting.</li>
            <li>Timer keeps running if you leave the page; your exam is saved.</li>
            <li>Unanswered questions count as wrong — always guess.</li>
            <li>The exam auto-submits when time runs out.</li>
          </ul>
          <p class="small muted" style="margin:0">Pass marks: 60% Associate · 70% Practitioner · 80% Master.</p>
        </aside>
      </div>`);
  }
  function pickExamQuestions(n) {
    const counts = allocate(n, KA);
    const chosen = new Set();
    counts.forEach(c => {
      const pool = shuffle(QB.filter(q => q.k === c.k));
      // Prefer questions not seen recently
      pool.sort((a, b) => ((S.ans[a.id] || {}).t || 0) - ((S.ans[b.id] || {}).t || 0));
      pool.slice(0, c.n).forEach(q => chosen.add(q.id));
    });
    if (chosen.size < n) shuffle(QB).forEach(q => { if (chosen.size < n) chosen.add(q.id); });
    return shuffle([...chosen]);
  }
  function startExam() {
    const f = FORMATS.find(x => x.id === eFmt);
    const qs = pickExamQuestions(f.n);
    S.active = { label: f.label, qs, ord: qs.map(id => perm(QI[id].o.length)), resp: qs.map(() => -1), flag: qs.map(() => false), cur: 0, start: Date.now(), ends: Date.now() + f.min * 60000, view: 'q' };
    save();
    go('#/exam');
  }
  function examTick() {
    const E = S.active; if (!E) return stopTimer();
    const left = (E.ends - Date.now()) / 1000;
    const el = document.getElementById('timer');
    if (el) { el.textContent = fmtTime(left); el.classList.toggle('low', left < 300); }
    if (left <= 0) submitExam(true);
  }
  function viewExam() {
    stopTimer();
    const E = S.active;
    if (Date.now() >= E.ends) return submitExam(true);
    const answered = E.resp.filter(r => r >= 0).length;
    const flagged = E.flag.filter(Boolean).length;
    const bar = `
      <div class="card exambar">
        <div><strong>${esc(E.label)}</strong> <span class="muted small">· ${answered}/${E.qs.length} answered${flagged ? ` · <span class="flagged">${flagged} flagged</span>` : ''}</span></div>
        <div id="timer" class="timer">${fmtTime((E.ends - Date.now()) / 1000)}</div>
        <div class="actions">
          ${E.view === 'q' ? `<button class="btn sm" data-act="e-review">Review all</button>` : `<button class="btn sm" data-act="e-back">Back to question</button>`}
          <button class="btn sm primary" data-act="e-submit">Submit</button>
        </div>
      </div>`;
    if (E.view === 'review') {
      render(`<div class="qwrap">${bar}
        <div class="card">
          <h2>Review your answers</h2>
          <p class="small muted">Select a number to return to that question.</p>
          ${palette(E)}
          <div class="legend"><span><i class="ans"></i>Answered</span><span><i></i>Unanswered (${E.qs.length - answered})</span><span><i class="flag"></i>Flagged (${flagged})</span></div>
          <div class="actions" style="margin-top:20px">
            ${flagged ? `<button class="btn sm" data-act="e-jump-flag">Go to first flagged</button>` : ''}
            ${answered < E.qs.length ? `<button class="btn sm" data-act="e-jump-empty">Go to first unanswered</button>` : ''}
          </div>
        </div></div>`);
    } else {
      const i = E.cur, q = QI[E.qs[i]], ord = E.ord[i];
      render(`<div class="qwrap">${bar}
        <div class="progress"><span style="width:${answered / E.qs.length * 100}%"></span></div>
        <div class="qhead"><span>Question ${i + 1} of ${E.qs.length}</span>
          <button class="btn sm ${E.flag[i] ? 'on' : ''}" data-act="e-flag">${E.flag[i] ? '⚑ Flagged' : '⚐ Flag for review'}</button></div>
        <div class="qtext">${esc(q.q)}</div>
        <div class="opts">${ord.map((oi, pos) => `<button class="opt ${E.resp[i] === oi ? 'sel' : ''}" data-act="e-pick" data-o="${oi}"><span class="l">${L[pos]}</span><span>${esc(q.o[oi])}</span></button>`).join('')}</div>
        <div class="qfoot">
          <button class="btn" data-act="e-prev" ${i === 0 ? 'disabled' : ''}>← Previous</button>
          <span class="small muted hide-sm" style="align-self:center"><span class="kbd">←</span> <span class="kbd">→</span> navigate · <span class="kbd">F</span> flag</span>
          ${i + 1 < E.qs.length ? `<button class="btn primary" data-act="e-next">Next →</button>` : `<button class="btn primary" data-act="e-review">Review & submit</button>`}
        </div>
        <details style="margin-top:28px"><summary class="small muted" style="cursor:pointer">Question navigator</summary><div style="margin-top:12px">${palette(E)}</div></details>
      </div>`);
    }
    timerId = setInterval(examTick, 1000);
  }
  function palette(E) {
    return `<div class="palette">${E.qs.map((_, j) => `<button data-act="e-goto" data-i="${j}" class="${E.resp[j] >= 0 ? 'ans' : ''} ${E.flag[j] ? 'flag' : ''} ${j === E.cur ? 'cur' : ''}">${j + 1}</button>`).join('')}</div>`;
  }
  function submitExam(auto) {
    const E = S.active; if (!E) return;
    stopTimer();
    let c = 0; const by = {};
    E.qs.forEach((id, i) => {
      const q = QI[id]; if (!q) return;
      const ok = E.resp[i] === 0;
      if (ok) c++;
      by[q.k] = by[q.k] || [0, 0]; by[q.k][1]++; if (ok) by[q.k][0]++;
      if (E.resp[i] >= 0) record(id, ok); else record(id, false);
    });
    const dur = Math.min((Date.now() - E.start) / 1000, (E.ends - E.start) / 1000);
    S.exams.push({ date: Date.now(), label: E.label, n: E.qs.length, c, pct: pct(c, E.qs.length), dur, by, items: E.qs.map((id, i) => [id, E.resp[i], E.ord[i], E.flag[i] ? 1 : 0]), auto: !!auto });
    if (S.exams.length > 40) S.exams.shift();
    S.active = null;
    save();
    go('#/exam/result/' + (S.exams.length - 1));
  }
  let rFilter = 'wrong';
  function viewResult(idx) {
    const R = S.exams[idx];
    if (!R) return go('#/exam');
    const t = tier(R.pct);
    const items = R.items.filter(it => QI[it[0]]);
    const shown = items.filter(it => rFilter === 'all' || (rFilter === 'wrong' ? it[1] !== 0 : it[3]));
    render(`
      <p class="small"><a href="#/" class="muted">← Dashboard</a></p>
      <div class="hero" style="margin-bottom:32px">
        <div>
          <p class="eyebrow">${esc(R.label)} · ${fmtDate(R.date)}${R.auto ? ' · auto-submitted at time limit' : ''}</p>
          <div class="result-big">${R.pct}%</div>
          <p style="margin-top:10px"><span class="tag ${t.cls}">${t.name}</span></p>
          <p class="muted">${R.c} of ${R.n} correct · time used ${fmtTime(R.dur)}</p>
          <div class="actions"><a class="btn primary" href="#/exam">Take another exam</a><a class="btn" href="#/practice">Practice weak areas</a></div>
        </div>
        <div class="card">
          <div class="small muted" style="margin-bottom:10px">Score by knowledge area</div>
          ${KA.filter(a => R.by[a.k]).map(a => { const [cc, tt] = R.by[a.k], p = pct(cc, tt); return `
            <div style="display:grid;grid-template-columns:1fr 70px 44px;gap:10px;align-items:center;margin:7px 0;font-size:13px">
              <span>${esc(a.name)}</span><div class="bar ${barCls(p, tt)}"><span style="width:${p}%"></span></div><span class="mono muted" style="text-align:right">${cc}/${tt}</span>
            </div>`; }).join('')}
        </div>
      </div>
      <section>
        <div class="section-head"><h2>Answer review</h2>
          <div class="choices">
            <button class="chip ${rFilter === 'wrong' ? 'on' : ''}" data-act="r-filter" data-f="wrong" data-i="${idx}">Incorrect (${items.filter(it => it[1] !== 0).length})</button>
            <button class="chip ${rFilter === 'flag' ? 'on' : ''}" data-act="r-filter" data-f="flag" data-i="${idx}">Flagged (${items.filter(it => it[3]).length})</button>
            <button class="chip ${rFilter === 'all' ? 'on' : ''}" data-act="r-filter" data-f="all" data-i="${idx}">All (${items.length})</button>
          </div></div>
        <div class="card" style="padding:4px 22px">${shown.length ? shown.map(it => reviewItem(it, items.indexOf(it) + 1)).join('') : '<div class="empty">Nothing to show here.</div>'}</div>
      </section>`);
  }
  function reviewItem([id, resp, ord], num) {
    const q = QI[id]; ord = ord || q.o.map((_, i) => i);
    const ok = resp === 0;
    return `<div class="review-item">
      <div class="small muted">${num ? 'Q' + num + ' · ' : ''}${esc(KAM[q.k].name)}</div>
      <div class="q">${esc(q.q)}</div>
      ${resp >= 0 && !ok ? `<div class="a no">Your answer: ${L[ord.indexOf(resp)]}. ${esc(q.o[resp])}</div>` : ''}
      ${resp === -1 ? `<div class="a no">Not answered</div>` : ''}
      <div class="a ok">${ok ? 'Your answer (correct)' : 'Correct answer'}: ${L[ord.indexOf(0)]}. ${esc(q.o[0])}</div>
      <div class="small muted" style="margin-top:6px">${esc(q.e)}${refTag(q)}</div>
    </div>`;
  }

  // ---------- flashcards ----------
  const INTERVALS = [0, 1, 3, 7, 14, 30]; // days per Leitner box
  let fKa = 'all';
  function viewCardsHome() {
    const pool = CARDS.filter(c => fKa === 'all' || c.k === fKa);
    const now = Date.now();
    const due = pool.filter(c => S.cards[c.id] && S.cards[c.id].due <= now).length;
    const fresh = pool.filter(c => !S.cards[c.id]).length;
    const boxes = [1, 2, 3, 4, 5].map(b => pool.filter(c => S.cards[c.id] && S.cards[c.id].box === b).length);
    render(`
      <p class="eyebrow">Spaced repetition</p>
      <h1>Flashcards</h1>
      <p class="lead" style="margin-bottom:28px">${CARDS.length} key DMBOK2 terms. Cards you know move to higher boxes and come back less often; cards you miss return tomorrow.</p>
      <div class="card">
        <div class="field"><label>Deck</label>
          <select data-act="f-ka" style="font:inherit;padding:9px 12px;border-radius:8px;border:1px solid var(--line-2);background:var(--surface);color:var(--ink);max-width:100%">
            <option value="all">All knowledge areas (${CARDS.length})</option>
            ${KA.map(a => `<option value="${a.k}" ${fKa === a.k ? 'selected' : ''}>${esc(a.name)} (${NOTES[a.k].concepts.length})</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Progress</label>
          <div class="boxes">${boxes.map((n, i) => `<div><b>${n}</b><span>Box ${i + 1}</span></div>`).join('')}<div><b>${fresh}</b><span>New</span></div></div>
        </div>
        <div class="actions">
          <button class="btn primary" data-act="f-start" ${due + fresh ? '' : 'disabled'}>Study ${due} due + ${Math.min(fresh, 20)} new</button>
          <button class="btn" data-act="f-all">Review entire deck</button>
        </div>
      </div>`);
  }
  function startCards(all) {
    const pool = CARDS.filter(c => fKa === 'all' || c.k === fKa);
    const now = Date.now();
    let q;
    if (all) q = shuffle(pool);
    else q = shuffle(pool.filter(c => S.cards[c.id] && S.cards[c.id].due <= now)).concat(shuffle(pool.filter(c => !S.cards[c.id])).slice(0, 20));
    if (!q.length) return;
    F = { q: q.map(c => c.id), i: 0, flip: false, seen: 0 };
    go('#/cards');
  }
  function viewCards() {
    if (F.i >= F.q.length) {
      const n = F.seen; F = null;
      render(`<div class="qwrap"><div class="card empty"><h2 style="color:var(--ink)">Session complete</h2><p>You reviewed ${n} cards.</p><div class="actions" style="justify-content:center"><a class="btn primary" href="#/cards">Back to decks</a><a class="btn" href="#/practice">Practice questions</a></div></div></div>`);
      return;
    }
    const c = CI[F.q[F.i]];
    render(`
      <div class="qwrap">
        <div class="qhead"><span>Card ${F.i + 1} of ${F.q.length} · ${esc(KAM[c.k].name)}</span><button class="btn sm ghost" data-act="f-quit">End session</button></div>
        <div class="progress"><span style="width:${F.i / F.q.length * 100}%"></span></div>
        <div class="card flash" data-act="f-flip">
          <div class="front">${esc(c.f)}</div>
          ${F.flip ? `<div class="back">${esc(c.b)}</div>` : `<div class="hint">Click or press <span class="kbd">Space</span> to reveal</div>`}
        </div>
        ${F.flip ? `<div class="grade">
          <button class="btn" data-act="f-grade" data-g="0">Again<small>tomorrow · key 1</small></button>
          <button class="btn" data-act="f-grade" data-g="1">Good<small>next box · key 2</small></button>
          <button class="btn" data-act="f-grade" data-g="2">Easy<small>skip a box · key 3</small></button>
        </div>` : ''}
      </div>`);
  }
  function gradeCard(g) {
    const id = F.q[F.i];
    const r = S.cards[id] || { box: 0 };
    r.box = g === 0 ? 1 : Math.min(5, (r.box || 0) + g);
    r.due = Date.now() + (g === 0 ? DAY : INTERVALS[r.box] * DAY);
    S.cards[id] = r; save();
    F.seen++; F.i++; F.flip = false;
    viewCards();
  }

  // ---------- mistakes ----------
  function viewMistakes() {
    const wrong = QB.filter(q => S.ans[q.id] && S.ans[q.id].last === 0);
    const byKa = KA.map(a => ({ a, n: wrong.filter(q => q.k === a.k).length })).filter(x => x.n);
    render(`
      <p class="eyebrow">Learn from errors</p>
      <h1>Mistakes</h1>
      <p class="lead" style="margin-bottom:24px">Questions you most recently answered incorrectly. Answer one correctly in practice and it leaves this list.</p>
      ${wrong.length ? `
        <div class="actions" style="margin-bottom:20px"><button class="btn primary" data-act="m-practice">Practice all ${wrong.length} missed</button></div>
        <div class="choices" style="margin-bottom:20px">${byKa.map(x => `<span class="pill">${esc(x.a.name)} · ${x.n}</span>`).join('')}</div>
        <div class="card" style="padding:4px 22px">${wrong.map(q => reviewItem([q.id, -2, null])).join('')}</div>`
        : `<div class="card empty">No mistakes recorded yet. Answer some practice questions or take a mock exam.</div>`}
    `);
  }

  // ---------- guide ----------
  function viewGuide() {
    render(`
      <p class="eyebrow">Know the exam</p>
      <h1>CDMP Fundamentals exam guide</h1>
      <p class="lead" style="margin-bottom:28px">The Data Management Fundamentals exam is the entry point to every CDMP level. It is based on the DAMA-DMBOK2 (2nd edition, revised).</p>
      <section class="grid g4">
        <div class="card stat"><div class="v">100</div><div class="k">Multiple-choice questions</div></div>
        <div class="card stat"><div class="v">90 min</div><div class="k">Standard time</div></div>
        <div class="card stat"><div class="v">110 min</div><div class="k">ESL option</div></div>
        <div class="card stat"><div class="v">14</div><div class="k">Knowledge areas tested</div></div>
      </section>
      <section class="grid g2">
        <div class="card">
          <h2>Certification levels</h2>
          <ul class="list-plain">
            <li><span><strong>Associate</strong><br><span class="small muted">Fundamentals exam only</span></span><span class="mono">60%+</span></li>
            <li><span><strong>Practitioner</strong><br><span class="small muted">Fundamentals + 2 specialist exams at 70%+, plus experience</span></span><span class="mono">70%+</span></li>
            <li><span><strong>Master</strong><br><span class="small muted">Fundamentals + 2 specialist exams at 80%+, plus experience</span></span><span class="mono">80%+</span></li>
          </ul>
          <p class="small muted" style="margin:12px 0 0">Thresholds and experience requirements change over time; confirm the current rules on the DAMA International website before booking.</p>
        </div>
        <div class="card">
          <h2>Exam weighting</h2>
          <ul class="list-plain">${KA.slice().sort((a, b) => b.w - a.w).map(a => `<li><span>${esc(a.name)}</span><span class="mono">${a.w}%</span></li>`).join('')}</ul>
        </div>
      </section>
      <section class="grid g2">
        <div class="card">
          <h2>Exam-day strategy</h2>
          <ul style="padding-left:18px;color:var(--ink-2)">
            <li>Budget about 50 seconds per question. Do a first pass quickly and flag anything uncertain.</li>
            <li>Answer every question — there is no penalty for guessing.</li>
            <li>Answer in DAMA terms, not in your organization's terms. The "most correct" DMBOK2 answer wins.</li>
            <li>Watch for qualifiers: <em>primary</em>, <em>most</em>, <em>first</em>, <em>NOT</em>.</li>
            <li>If an open-book option with the DMBOK2 is allowed in your sitting, use it only to confirm flagged items — searching costs time.</li>
            <li>The exam is taken online with remote proctoring; test your webcam, connection and quiet room in advance.</li>
          </ul>
        </div>
        <div class="card">
          <h2>Six-week study plan</h2>
          <ol class="steps">
            <li><strong>Week 1</strong> — Ch. 1–3: Data Management, Ethics, Governance. Take a Sprint mock as a baseline.</li>
            <li><strong>Week 2</strong> — Ch. 5 & 12: Data Modeling and Metadata.</li>
            <li><strong>Week 3</strong> — Ch. 13 & 10: Data Quality and Reference & Master Data.</li>
            <li><strong>Week 4</strong> — Ch. 11, 4, 8: DW/BI, Architecture, Integration. Take a Half mock.</li>
            <li><strong>Week 5</strong> — Ch. 6, 7, 9, 14: Storage, Security, Documents, Big Data.</li>
            <li><strong>Week 6</strong> — Two full mocks, review every mistake, flashcards daily. Book when you score 75%+ consistently.</li>
          </ol>
        </div>
      </section>
      <section class="card">
        <h2>Your data</h2>
        <p class="small muted">Progress is stored in this browser only. Export it to move to another device.</p>
        <div class="actions">
          <button class="btn sm" data-act="d-export">Export progress</button>
          <label class="btn sm" style="cursor:pointer">Import progress<input type="file" accept="application/json" data-act="d-import" style="display:none"></label>
          <button class="btn sm ghost" data-act="d-reset">Reset all progress</button>
        </div>
      </section>`);
  }

  // ---------- events ----------
  $app.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.tagName === 'INPUT' || el.tagName === 'SELECT') return;
    const act = el.dataset.act, d = el.dataset;
    const E = S.active;
    switch (act) {
      case 'mark-read': if (S.read[d.k]) delete S.read[d.k]; else S.read[d.k] = 1; save(); viewStudyKA(d.k); break;
      case 'cards-ka': fKa = d.k; F = null; startCards(true); break;
      case 'p-all': pSel = new Set(KA.map(a => a.k)); viewPracticeSetup(); break;
      case 'p-none': pSel = new Set(); viewPracticeSetup(); break;
      case 'p-heavy': pSel = new Set(KA.filter(a => a.w >= 10).map(a => a.k)); viewPracticeSetup(); break;
      case 'p-weak': { const st = kaStats(); const w = KA.filter(a => !st[a.k].t || st[a.k].c / st[a.k].t < 0.7).map(a => a.k); pSel = new Set(w.length ? w : KA.map(a => a.k)); viewPracticeSetup(); break; }
      case 'p-count': pCount = +d.n; viewPracticeSetup(); break;
      case 'p-mode': pMode = d.m; viewPracticeSetup(); break;
      case 'p-start': if (!pSel.size) return alert('Select at least one knowledge area.'); buildPractice(); break;
      case 'p-pick': if (P.picked == null) { P.picked = +d.o; const ok = P.picked === 0; P.res.push(ok); record(P.qs[P.i], ok); save(); viewPractice(); } break;
      case 'p-next': P.i++; P.picked = null; viewPractice(); window.scrollTo(0, 0); break;
      case 'p-quit': P.qs = P.qs.slice(0, P.res.length); if (!P.res.length) { P = null; go('#/practice'); } else { P.i = P.qs.length; viewPractice(); } break;
      case 'p-retry': startPractice(shuffle(P._missed)); break;
      case 'p-new': P = null; viewPracticeSetup(); break;
      case 'e-start': startExam(); break;
      case 'e-pick': E.resp[E.cur] = +d.o; save(); viewExam(); break;
      case 'e-flag': E.flag[E.cur] = !E.flag[E.cur]; save(); viewExam(); break;
      case 'e-prev': if (E.cur > 0) { E.cur--; save(); stopTimer(); viewExam(); } break;
      case 'e-next': if (E.cur < E.qs.length - 1) { E.cur++; save(); stopTimer(); viewExam(); } break;
      case 'e-goto': E.cur = +d.i; E.view = 'q'; save(); stopTimer(); viewExam(); window.scrollTo(0, 0); break;
      case 'e-review': E.view = 'review'; save(); stopTimer(); viewExam(); break;
      case 'e-back': E.view = 'q'; save(); stopTimer(); viewExam(); break;
      case 'e-jump-flag': E.cur = E.flag.indexOf(true); E.view = 'q'; stopTimer(); viewExam(); break;
      case 'e-jump-empty': E.cur = E.resp.indexOf(-1); E.view = 'q'; stopTimer(); viewExam(); break;
      case 'e-submit': confirmSubmit(); break;
      case 'r-filter': rFilter = d.f; viewResult(+d.i); break;
      case 'f-start': startCards(false); break;
      case 'f-all': startCards(true); break;
      case 'f-flip': if (!F.flip) { F.flip = true; viewCards(); } break;
      case 'f-grade': gradeCard(+d.g); break;
      case 'f-quit': F.q = F.q.slice(0, F.i); viewCards(); break;
      case 'm-practice': startPractice(shuffle(QB.filter(q => S.ans[q.id] && S.ans[q.id].last === 0).map(q => q.id))); break;
      case 'd-export': exportData(); break;
      case 'd-reset': if (confirm('Delete all progress, exam history and flashcard state? This cannot be undone.')) { S = blank(); save(); P = F = null; go('#/'); } break;
    }
  });
  $app.addEventListener('change', e => {
    const el = e.target, act = el.dataset.act;
    if (act === 'p-toggle') { if (el.checked) pSel.add(el.dataset.k); else pSel.delete(el.dataset.k); }
    if (act === 'e-fmt') { eFmt = el.dataset.f; viewExamSetup(); }
    if (act === 'f-ka') { fKa = el.value; viewCardsHome(); }
    if (act === 'd-import' && el.files[0]) {
      el.files[0].text().then(t => { const d = JSON.parse(t); if (!d || !d.ans) throw 0; S = Object.assign(blank(), d); save(); alert('Progress imported.'); go('#/'); }).catch(() => alert('That file could not be read.'));
    }
  });

  function confirmSubmit() {
    const E = S.active;
    const un = E.resp.filter(r => r < 0).length, fl = E.flag.filter(Boolean).length;
    const wrap = document.createElement('div');
    wrap.className = 'modal-bg';
    wrap.innerHTML = `<div class="card modal"><h2>Submit exam?</h2>
      <p class="muted">${un ? `<strong style="color:var(--bad)">${un} unanswered</strong> question${un > 1 ? 's' : ''} will be marked wrong. ` : 'All questions answered. '}${fl ? `${fl} still flagged.` : ''}</p>
      <div class="actions" style="justify-content:flex-end"><button class="btn" data-x="no">Keep working</button><button class="btn primary" data-x="yes">Submit exam</button></div></div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', ev => {
      const x = ev.target.dataset.x;
      if (x === 'yes') { wrap.remove(); submitExam(false); }
      else if (x === 'no' || ev.target === wrap) wrap.remove();
    });
  }
  function exportData() {
    const blob = new Blob([JSON.stringify(S)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'cdmp-prep-progress.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // keyboard
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('.modal-bg')) return;
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    const h = location.hash;
    const key = e.key.toLowerCase();
    let idx = '12345'.indexOf(key); if (idx < 0) idx = 'abcde'.indexOf(key);
    const click = sel => { const b = $app.querySelector(sel); if (b && !b.disabled) { b.click(); return true; } return false; };
    if (h.startsWith('#/practice') && P) {
      if (idx >= 0) { const opts = $app.querySelectorAll('.opt'); if (opts[idx] && !opts[idx].disabled) opts[idx].click(); }
      else if (key === 'enter' || key === 'arrowright') { click('[data-act="p-next"]'); }
    } else if (h === '#/exam' && S.active && S.active.view === 'q') {
      if (idx >= 0) { const opts = $app.querySelectorAll('.opt'); if (opts[idx]) opts[idx].click(); }
      else if (key === 'arrowright') click('[data-act="e-next"]');
      else if (key === 'arrowleft') click('[data-act="e-prev"]');
      else if (key === 'f') click('[data-act="e-flag"]');
    } else if (h === '#/cards' && F) {
      if (key === ' ' || key === 'enter') { e.preventDefault(); if (!F.flip) click('[data-act="f-flip"]'); }
      else if (F.flip && '123'.includes(key)) click(`[data-act="f-grade"][data-g="${+key - 1}"]`);
    }
  });

  // theme
  document.getElementById('theme').addEventListener('click', () => {
    const root = document.documentElement;
    const cur = root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('cdmp-theme', next); } catch { /* storage unavailable */ }
  });

  route();
})();
