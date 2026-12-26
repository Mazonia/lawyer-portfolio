{
const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Content: edit the matters and practice areas here ---------- */
const matters = [
  { short: 'One plot, two buyers', court: 'High Court of Justice, Land Division', a: 'A schoolteacher', ar: 'Plaintiff', b: 'A developer and another', br: 'Defendants', side: 'Brief for the Plaintiff',
    title: 'Two buyers held papers for the same plot',
    q: 'A teacher had paid a family for land near Amasaman and fenced it. Four years later a developer arrived with a later indenture, already registered, and began to dig.',
    did: 'We searched both chains of title, had a surveyor plot the two site plans on one sheet, and applied to stop the digging until trial. The plans overlapped by about two thirds.',
    end: 'The parties settled before judgment. The teacher kept the fenced part, and the family refunded the developer for it.', act: 'Land Act, 2020 (Act 1036)' },
  { short: 'The shareholder who stopped getting notices', court: 'High Court of Justice, Commercial Division', a: 'A minority shareholder', ar: 'Applicant', b: 'A family company', br: 'Respondent', side: 'Brief for the Applicant',
    title: 'A sister was left out of the family company',
    q: 'She held a fifth of the shares. After a quarrel the notices stopped coming, and she learned of a new share issue from a bank letter.',
    did: 'We asked for the registers and minutes in writing, then applied to court when they were refused. The records showed two meetings held without notice to her.',
    end: 'The share issue was set aside by consent. The brothers later bought her out at an independent valuation.', act: 'Companies Act, 2019 (Act 992)' },
  { short: 'Forty-one redundancies', court: 'National Labour Commission, Accra', a: 'Forty-one drivers', ar: 'Complainants', b: 'A haulage company', br: 'Respondent', side: 'Brief for the Respondent',
    title: 'A haulage company cut jobs too quickly',
    q: 'The company lost its largest contract and gave a week’s notice to forty-one drivers. The drivers complained, with good reason.',
    did: 'I advised the company that the process was wrong. We withdrew the letters, opened the books to the drivers’ representatives and began the consultation again.',
    end: 'Nine drivers were moved to other routes. The rest left on terms agreed with their representatives.', act: 'Labour Act, 2003 (Act 651)' },
  { short: 'A house, two families, no will', court: 'High Court of Justice, Probate and Administration', a: 'A widow', ar: 'Applicant', b: 'The customary successor', br: 'Respondent', side: 'Brief for the Applicant',
    title: 'A man died without a will and two families claimed his house',
    q: 'His widow and children lived in the house. His extended family said it stood on family land and asked them to leave.',
    did: 'We traced the building receipts and the land documents to show which part was his own, and asked the court for letters of administration.',
    end: 'The court found the house was his and the land was the family’s. The widow stayed on, but she did not get the outright title she had hoped for.', act: 'Intestate Succession Law, 1985 (PNDCL 111)' },
  { short: 'A road stopped halfway', court: 'Arbitration seated in Accra', a: 'A contractor', ar: 'Claimant', b: 'A mining company', br: 'Respondent', side: 'Brief for the Claimant',
    title: 'Work on an access road stopped at the sixth kilometre',
    q: 'The mining company stopped paying and blamed delay. The contractor blamed late drawings and rain, and had stopped work.',
    did: 'We rebuilt the timeline from site diaries, letters and rainfall records, and put it in front of the arbitrator as a single chart.',
    end: 'The arbitrator shared the blame. The contractor recovered its unpaid certificates and lost its claim for idle machinery.', act: 'Alternative Dispute Resolution Act, 2010 (Act 798)' }
];
const areas = [
  { name: 'Land and property', spine: 'Land and property', cloth: 'oxblood', act: 'Land Act, 2020 (Act 1036)',
    takes: ['Title searches before you pay', 'Sale, lease and tenancy agreements', 'Boundary and trespass disputes', 'Registration at the Lands Commission'],
    soon: 'someone has started building on the land, or you have been served with court papers.',
    bring: ['Indenture, lease or land title certificate', 'Site plan, signed by the surveyor', 'Receipts for the land and any building work', 'Any Lands Commission search result', 'Photographs of the land, with dates'] },
  { name: 'Companies and contracts', spine: 'Companies', cloth: 'green', act: 'Companies Act, 2019 (Act 992)',
    takes: ['Shareholder and director disputes', 'Drafting and reviewing contracts', 'Recovering unpaid debts', 'Company registration and filings'],
    soon: 'you have received a demand letter, or a payment or filing date is close.',
    bring: ['The signed contract and any later changes', 'Company constitution and registration papers', 'Invoices, waybills and proof of payment', 'Letters, emails and messages about the problem', 'Minutes or notices of any meetings'] },
  { name: 'Employment', spine: 'Employment', cloth: 'black', act: 'Labour Act, 2003 (Act 651)',
    takes: ['Dismissal and unpaid salary', 'Redundancy, for staff or employers', 'Contracts and staff handbooks', 'Complaints to the National Labour Commission'],
    soon: 'you have been asked to sign a settlement, or given a date to answer a query.',
    bring: ['Appointment letter or contract', 'Recent payslips', 'Queries, warnings or the termination letter', 'Staff handbook or collective agreement', 'A short list of dates: what happened, and when'] },
  { name: 'Wills, estates and family property', spine: 'Wills and estates', cloth: 'tan', act: 'Intestate Succession Law, 1985 (PNDCL 111)',
    takes: ['Writing and updating a will', 'Probate and letters of administration', 'Claims by spouses, children and dependants', 'Sharing property between relatives'],
    soon: 'someone is selling or sharing out property before anyone has been appointed to manage the estate.',
    bring: ['Death certificate', 'The will, if there is one', 'Marriage certificate, or evidence of a customary marriage', 'Names and ages of children and dependants', 'A list of property, accounts and debts'] },
  { name: 'Mediation and arbitration', spine: 'Arbitration', cloth: 'blue', act: 'Alternative Dispute Resolution Act, 2010 (Act 798)',
    takes: ['Acting for you in an arbitration', 'Settlement talks and mediation', 'Dispute clauses in new contracts', 'Sitting as mediator or arbitrator'],
    soon: 'you have received a notice of dispute with a date to reply.',
    bring: ['The contract with its dispute clause', 'Any notice of dispute, sent or received', 'Payment certificates, reports and site records', 'What you would accept to settle, for my eyes only'] }
];
const EMAIL = 'chambers@adomako-baiden.example';

const court = m => esc(m.court).replace(', ', ',<br>');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* ---------- Briefs ---------- */
/* red wafer seal, embossed with the knot */
const teeth = [...Array(72)].map((_, i) => { const a = i * Math.PI / 36, r = i % 2 ? 54 : 60; return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join('L');
const mark = 'M154 34H-154A120 120 0 1 0-34 154V-154A120 120 0 1 0-154-34H154A120 120 0 1 0 34-154V154A120 120 0 1 0 154 34Z';
const seal = `<svg class="seal" viewBox="-64 -64 128 128" aria-hidden="true"><path fill="#5c0a20" fill-opacity=".28" d="M${teeth}Z" transform="translate(3 4)"/><path fill="url(#wafer)" d="M${teeth}Z"/><circle r="47" fill="none" stroke="#7d1029" stroke-width="1.5"/><circle r="46" fill="none" stroke="#fff" stroke-opacity=".3"/><g fill="none" stroke-width="46"><path d="${mark}" stroke="#7d1029" transform="translate(.9 1.1) scale(.108)"/><path d="${mark}" stroke="#ff9fb0" stroke-opacity=".6" transform="translate(-.8 -.9) scale(.108)"/><path d="${mark}" stroke="#c22c4c" transform="scale(.108)"/></g></svg>`;
const row = $('.row'), sheet = $('#sheet');
row.innerHTML = matters.map((m, i) => `<button class="brief" type="button" role="tab" id="brief-${i}" aria-controls="sheet"><strong>${esc(m.short)}</strong><i>${court(m)}</i><span class="band"></span>
<svg class="bow" viewBox="0 0 112 80" aria-hidden="true"><path fill="#b82647" d="M50 28L30 76l12-3 5 7 14-46zM60 28l22 46-11-1-4 7-15-44z"/><path fill="url(#silk)" stroke="#a51f3f" stroke-width="1.5" d="M56 27C38 2 6-2 5 16s30 26 51 11zM56 27C74 2 106-2 107 16s-30 26-51 11z"/><path fill="#b82647" d="M50 26C38 12 18 8 17 17s18 14 33 9zM62 26C74 12 94 8 95 17s-18 14-33 9z"/><rect x="46" y="17" width="20" height="21" rx="4" fill="url(#silk)" stroke="#a51f3f" stroke-width="1.5"/><path d="M20 12q14-2 26 10M92 12Q78 10 66 22M52 20v14M59 20v14" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/></svg></button>`).join('');
const tabs = [...row.children];
const open = (i, user) => {
  const m = matters[i];
  tabs.forEach((t, n) => { t.setAttribute('aria-selected', n === i); t.tabIndex = n === i ? 0 : -1; });
  sheet.setAttribute('aria-labelledby', 'brief-' + i);
  sheet.innerHTML = `<div class="back"><div class="in">${/^High/.test(m.court) ? 'In the ' : ''}${court(m)}</div><div>Between</div><div class="vs"><span>${esc(m.a)}</span><em>${esc(m.ar)}</em><span class="and">and</span><span>${esc(m.b)}</span><em>${esc(m.br)}</em></div><div class="for">${esc(m.side)}</div><div>Kwesi Adomako-Baiden<br>Counsel, Osu, Accra</div>${seal}</div>
<div class="tell"><h3>${esc(m.title)}</h3><h4>The problem</h4><p>${esc(m.q)}</p><h4>What I did</h4><p>${esc(m.did)}</p><h4>How it ended</h4><p>${esc(m.end)}</p><p class="act">Main law: ${esc(m.act)}</p></div>`;
  if (user) {
    sheet.classList.remove('new'); void sheet.offsetWidth; sheet.classList.add('new');
    const t = tabs[i];
    row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  }
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => open(i, true));
  t.addEventListener('keydown', e => {
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const k = (n + tabs.length) % tabs.length;
    open(k, true); tabs[k].focus({ preventScroll: true });
  });
});
open(0);

/* ---------- Practice areas: a shelf of books, one open below ---------- */
const copy = async text => { try { await navigator.clipboard.writeText(text); return true; } catch { return false; } };
const shelf = $('.shelf'), volumes = $('.volumes');
shelf.innerHTML = areas.map((a, i) => `<button type="button" role="tab" id="book-${i}" aria-controls="volume-${i}" class="book-${a.cloth}"><span>${esc(a.spine)}</span></button>`).join('')
  + `<svg class="brass" viewBox="0 0 150 190" aria-hidden="true"><defs><linearGradient id="br" x2="1"><stop stop-color="#7a5a22"/><stop offset=".35" stop-color="#f3dc9b"/><stop offset=".6" stop-color="#c39a4a"/><stop offset="1" stop-color="#6b4c1a"/></linearGradient></defs>
<g fill="none" stroke="#8d6a2c" stroke-width="1.3"><path d="M20 44L4 104M20 44l17 60M130 34l-17 60M130 34l16 60"/></g><path d="M18 40Q75 18 132 30l0 7Q75 27 19 47z" fill="url(#br)"/><circle cx="75" cy="15" r="7" fill="url(#br)"/><path d="M71 22h8l3 126H68z" fill="url(#br)"/><path d="M1 103h40q-2 15-20 15T1 103zM109 93h40q-2 15-20 15t-20-15z" fill="url(#br)"/><path d="M1 103h40M109 93h40" stroke="#fff3cf" stroke-width="1.5"/><path d="M60 148h30l6 14H54zM42 162h66q6 0 6 6v8H36v-8q0-6 6-6zM28 176h94v14H28z" fill="url(#br)"/><path d="M28 177h94" stroke="#fff3cf" stroke-opacity=".7"/></svg>`;
volumes.innerHTML = areas.map((a, i) => `<div class="volume book-${a.cloth}" role="tabpanel" id="volume-${i}" aria-labelledby="book-${i}"><span class="mark" aria-hidden="true"></span>
<div class="leaf"><h3>${esc(a.name)}</h3><ul class="takes">${a.takes.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p class="soon"><b>Come straight away if</b> ${esc(a.soon)}</p><p class="act">Main law: ${esc(a.act)}</p></div>
<div class="leaf"><h3>Bring to the first meeting</h3><ul class="bring">${a.bring.map((b, n) => `<li><label for="bring-${i}-${n}"><input type="checkbox" id="bring-${i}-${n}">${esc(b)}</label></li>`).join('')}</ul><p class="tally" role="status"></p><div class="go"><button class="btn" type="button" data-write="${i}">Write to me about this</button><button class="btn line" type="button" data-list="${i}">Copy this list</button></div></div></div>`).join('');
const spines = [...shelf.querySelectorAll('button')], opened = [...volumes.children];
const take = i => {
  spines.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
  opened.forEach((v, n) => { v.hidden = n !== i; });
};
spines.forEach((b, i) => {
  b.addEventListener('click', () => take(i));
  b.addEventListener('keydown', e => {
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: spines.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const k = (n + spines.length) % spines.length;
    take(k); spines[k].focus({ preventScroll: true });
  });
});
take(0);
/* the bookmark gets longer with every paper that is ready */
const tally = v => {
  const all = v.querySelectorAll('input'), n = [...all].filter(x => x.checked).length;
  v.style.setProperty('--done', n / all.length);
  v.querySelector('.tally').textContent = n === 0 ? 'Tick what you already have.' : n === all.length ? 'You have everything on this list.' : `${n} of ${all.length} ready.`;
};
opened.forEach(tally);
volumes.addEventListener('change', e => tally(e.target.closest('.volume')));
volumes.addEventListener('click', async e => {
  const w = e.target.closest('[data-write]'), b = e.target.closest('[data-list]');
  if (w) {
    $('#kind').selectedIndex = +w.dataset.write;
    $('#contact').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    $('#who').focus({ preventScroll: true });
  }
  if (!b) return;
  const i = +b.dataset.list, a = areas[i];
  const ok = await copy(`${a.name}: what to bring\n` + a.bring.map((x, n) => `[${document.getElementById(`bring-${i}-${n}`).checked ? 'x' : ' '}] ${x}`).join('\n'));
  b.textContent = ok ? 'Copied' : 'Copying is blocked here';
  setTimeout(() => { b.textContent = 'Copy this list'; }, 2200);
});

/* ---------- Message. Nothing is sent or stored by this page. ---------- */
const form = $('#write'), status = $('#status');
$('#kind').innerHTML = areas.map(a => `<option>${esc(a.name)}</option>`).join('') + '<option>Something else</option>';
const compose = () => {
  const v = id => document.getElementById(id).value.trim();
  if (!v('who') || !v('msg')) {
    status.textContent = 'Please add your name and a sentence about what you need.';
    document.getElementById(v('who') ? 'msg' : 'who').focus();
    return null;
  }
  return { subject: 'Enquiry: ' + v('kind'), body: `${v('msg')}\n\nOther side: ${v('other') || 'not given'}\n\n${v('who')}` };
};
form.addEventListener('submit', e => {
  e.preventDefault();
  const m = compose();
  if (!m) return;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
  status.textContent = `Your email app should open with the message ready to send. If it doesn’t, copy the message and send it to ${EMAIL}.`;
});
$('#copy').addEventListener('click', async () => {
  const m = compose();
  if (m) status.textContent = await copy(`${m.subject}\n\n${m.body}`) ? `Copied. Paste it into an email to ${EMAIL}.` : 'Copying is blocked here. Please select the text and copy it by hand.';
});

/* ---------- The knot ----------
   Mpatapo is one strand: two upright runs and two level runs woven at the centre, joined by four loops.
   g = half the gap between parallel runs, W = tape width, R = loop radius. */
const G = 34, W = 60;
const layers = [['#b82647', W], ['#e23f61', W - 5], ['#a92140', W - 15], ['#e64c6c', W - 18]];
const pathOf = (R, L, D) => {
  const k = G + R, arc = `A${R} ${R} 0 1 0 `;
  return `M${L ?? k} ${G}H${-k}${arc}${-G} ${k}V${-k}${arc}${-k} ${-G}H${k}${arc}${G} ${-k}V${D ?? k}` + (L == null ? arc + `${k} ${G}Z` : '');
};
const strokes = (d, cls = '') => layers.map(([c, w]) => `<path class="${cls}" d="${d}" stroke="${c}" stroke-width="${w}"/>`).join('')
  + [W - 22, W - 31, W - 40, W - 49].map(w => `<path class="${cls}" d="${d}" stroke="#ffd9e0" stroke-opacity=".07" stroke-width="${w}"/>`).join('')
  + `<path class="${cls}" d="${d}" stroke="#8f1636" stroke-opacity=".2" stroke-width="${W - 18}" stroke-dasharray="1 2.2"/>`
  + `<path class="${cls}" d="${d}" stroke="#fff" stroke-opacity=".13" stroke-width="${W - 5}" stroke-dasharray="1.1 5.5"/>`
  + `<path class="${cls}" d="${d}" stroke="url(#light)" stroke-width="${W}"/>`;
/* soft shadow from stacked strokes; a blur filter would stall phones while the tape is pulled */
const shadow = (d, cls = '') => [...Array(14)].map((_, i) => 32 - i * 4).map(w => `<path class="${cls}" d="${d}" stroke="#04120d" stroke-opacity=".021" stroke-width="${W + w}"/>`).join('');
/* at each crossing: which run passes over (h = level) */
const cross = [[G, G, 'h'], [-G, G, 'v'], [-G, -G, 'h'], [G, -G, 'v']];
const weave = cross.map(([x, y, o]) => {
  const h = W / 2, s = 16, H = o === 'h';
  const tile = strokes(H ? `M${x - h - 1} ${y}h${W + 2}` : `M${x} ${y - h - 1}v${W + 2}`);
  const lip = n => H ? `<rect x="${x - h}" y="${n < 0 ? y - h - s : y + h}" width="${W}" height="${s}" fill="url(#lip${n < 0 ? "B" : "T"})"/>` : `<rect x="${n < 0 ? x - h - s : x + h}" y="${y - h}" width="${s}" height="${W}" fill="url(#lip${n < 0 ? "R" : "L"})"/>`;
  return { tile: `<g class="over">${tile}</g>`, lips: `<g class="over" stroke="none">${lip(-1)}${lip(1)}</g>` };
});
const over = weave.map(w => w.tile).join('') + weave.map(w => w.lips).join('');

const full = pathOf(116);
$('.tied').innerHTML = `<g fill="none"><g transform="translate(10 14)">${shadow(full)}</g>${strokes(full)}${over}</g>`;

const box = $('#knot'), svg = box.querySelector('svg'), hero = $('.hero');
const lip = (id, a) => `<linearGradient id="lip${id}" ${a}><stop stop-color="#4a0618" stop-opacity=".62"/><stop offset="1" stop-color="#4a0618" stop-opacity="0"/></linearGradient>`;
svg.innerHTML = `<defs><linearGradient id="light" gradientUnits="userSpaceOnUse" x1="-300" y1="-300" x2="300" y2="320"><stop stop-color="#fff" stop-opacity=".2"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5c0a20" stop-opacity=".24"/></linearGradient>
<linearGradient id="silk" x2=".7" y2="1"><stop stop-color="#f4738d"/><stop offset=".5" stop-color="#e23f61"/><stop offset="1" stop-color="#b0213f"/></linearGradient>
<radialGradient id="wafer" cx=".35" cy=".3"><stop stop-color="#dd4a67"/><stop offset=".6" stop-color="#c22c4c"/><stop offset="1" stop-color="#9c1a38"/></radialGradient>
${lip('T', 'x2="0" y2="1"')}${lip('B', 'x2="0" y1="1" y2="0"')}${lip('L', 'x2="1"')}${lip('R', 'x1="1" x2="0"')}<clipPath id="cut"><path/></clipPath><mask id="draw" maskUnits="userSpaceOnUse" x="-1500" y="-1500" width="4500" height="4500"><path fill="none" stroke="#fff" stroke-width="${W + 4}" pathLength="1" stroke-dasharray="1 2"/></mask></defs>
<g clip-path="url(#cut)" fill="none"><g class="shade" transform="translate(10 14)">${shadow("")}</g><g class="ink">${strokes('', 'r')}${over}</g></g>`;
const runs = [...svg.querySelectorAll('.r,.shade path')], cut = svg.querySelector('#cut path'), pen = svg.querySelector('#draw path'), ink = svg.querySelector('.ink'), shade = svg.querySelector('.shade'), overs = [...svg.querySelectorAll('.over')];
let L = 900, D = 700, slack = 1;
const SLACK = 122, TIGHT = 74;
const lay = () => {
  const R = TIGHT + (SLACK - TIGHT) * slack, d = pathOf(R, L, D);
  runs.forEach(p => p.setAttribute('d', d));
  pen.setAttribute('d', d);
};
const size = () => {
  const b = box.getBoundingClientRect();
  if (!b.width) return; /* styles not applied yet; the observer calls again */
  const u = 620 / b.width, end = b.width < 440 ? 64 : 150;
  L = (document.documentElement.clientWidth - (b.left + b.width / 2)) * u + 60;
  D = (hero.getBoundingClientRect().bottom + end - (b.top + b.height / 2)) * u;
  cut.setAttribute('d', `M-3000-3000H4000V${D}H${G + W / 2}L${G} ${D - 30}L${G - W / 2} ${D}H-3000Z`);
  lay();
};
size();
const heroSize = new ResizeObserver(size);
heroSize.observe(box); heroSize.observe(hero); heroSize.observe(document.body);

/* first view: the tape runs in and ties itself */
const tie = () => {
  if (calm || scrollY > 200) return;
  /* where along the strand each crossing is reached */
  const k = G + SLACK, loop = 1.5 * Math.PI * SLACK, all = L + 6 * k + 3 * loop + D;
  const at = [L, L + 2 * k + loop, L + 4 * k + 2 * loop, L + 6 * k + 3 * loop].map(n => (n - G) / all);
  ink.setAttribute('mask', 'url(#draw)');
  const t0 = performance.now(), ms = 1700;
  const f = now => {
    const t = Math.min(1, (now - t0) / ms), p = t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
    pen.setAttribute('stroke-dashoffset', 1 - p);
    shade.style.opacity = Math.max(0, t * 5 - 4);
    overs.forEach((o, i) => { o.style.visibility = p > at[i % 4] ? '' : 'hidden'; });
    if (t < 1) requestAnimationFrame(f);
    else { ink.removeAttribute('mask'); pen.removeAttribute('stroke-dashoffset'); overs.forEach(o => { o.style.visibility = ''; }); }
  };
  f(t0);
};
if (window.bootDone) tie(); else addEventListener('boot:done', tie, { once: true });

/* pull the tape to tighten the knot; it springs back when released */
let from = null, raf = 0;
svg.addEventListener('pointerdown', e => {
  if (!e.target.classList.contains('r')) return;
  from = [e.clientX, e.clientY]; cancelAnimationFrame(raf);
  svg.setPointerCapture(e.pointerId); svg.classList.add('pull');
});
svg.addEventListener('pointermove', e => {
  if (!from) return;
  const far = Math.hypot(e.clientX - from[0], e.clientY - from[1]);
  slack = Math.max(0, 1 - far / 190); lay();
});
const release = () => {
  if (!from) return;
  from = null; svg.classList.remove('pull');
  if (calm) { slack = 1; lay(); return; }
  let v = 0;
  const f = () => {
    v = (v + (1 - slack) * .09) * .84; slack += v; lay();
    if (Math.abs(v) + Math.abs(1 - slack) > .002) raf = requestAnimationFrame(f); else { slack = 1; lay(); }
  };
  f();
};
svg.addEventListener('pointerup', release);
svg.addEventListener('pointercancel', release);
}
