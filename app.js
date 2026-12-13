/* CIDB Digital AI Suite – prototaip. Semua "AI" di sini disimulasikan di pelayar. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let view = null; // ditetapkan oleh shells.js kepada #mod dalam setiap halaman
const sleep = ms => new Promise(r => setTimeout(r, ms));
const RM = n => 'RM ' + Math.round(n).toLocaleString('en-MY');
const RMj = n => n >= 1e6 ? 'RM ' + (n / 1e6).toFixed(2) + 'j' : RM(n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TODAY = '2026-12-13';
let runToken = 0;

const state = {
  role: 'kontraktor', needs: new Set(['projek', 'kos']), staff: 25, leadSel: 0, leadsRun: false,
  photo: 0, issues: [], chat: [], lewatRun: false,
  ceaSite: 1, tapakRun: false,
  kosText: KOS_PRESETS[0], mat: 0, tonnes: 120
};

/* ---------- helpers UI ---------- */
function kpi(ic, t, v, s = '', cls = '') {
  return `<div class="card kpi ${cls}"><div class="ic">${ic}</div><div class="t">${t}</div><div class="v">${v}</div><div class="s">${s}</div></div>`;
}
const awsChips = list => `<div class="aws">${list.map(x => `<span>${x}</span>`).join('')}</div>`;
function head(tag, internal, title, sub, aws) {
  return `<div class="page-head"><div><span class="tag ${internal ? 'int' : ''}">${tag}</span><h1>${title}</h1><p class="sub">${sub}</p></div>${awsChips(aws)}</div>`;
}
const sevBadge = s => `<span class="badge ${s === 'Tinggi' ? 'b-bad' : s === 'Sederhana' ? 'b-warn' : 'b-ok'}">${s}</span>`;
async function typewrite(el, text, speed = 8) {
  const my = runToken; el.textContent = ''; el.classList.add('cursor');
  for (let i = 0; i < text.length; i += 3) {
    if (my !== runToken) return false;
    el.textContent = text.slice(0, i + 3); await sleep(speed);
  }
  el.classList.remove('cursor'); return true;
}
async function runSteps(ul, steps, delay = 600) {
  const my = runToken;
  ul.innerHTML = steps.map(s => `<li><span class="dot"></span>${s[0]}<span class="svc">${s[1]}</span></li>`).join('');
  for (const li of $$('li', ul)) {
    if (my !== runToken) return false;
    li.className = 'run'; await sleep(delay);
    li.className = 'done'; $('.dot', li).textContent = '✓';
  }
  return my === runToken;
}

/* ============================== HOME ============================== */
function home() {
  const m = (href, cls, title, desc) => `<a class="mod ${cls}" href="#${href}"><h3>${title}</h3><p>${desc}</p></a>`;
  view.innerHTML = `
  <section class="hero">
    <h1>Lapisan AI untuk produk CIDB Digital</h1>
    <p>Empat sistem milik CIDB Digital: Portal, CDCM, CEA dan N3C. Setiap modul berdiri di luar sistem sedia ada (API / widget). Ia baca data yang sudah ada dan tidak ubah pangkalan data teras.</p>
  </section>
  <div class="grid g4">
    ${kpi('🌐', 'Sistem', '4', 'Portal · CDCM · CEA · N3C')}
    ${kpi('✦', 'Modul AI', '9', '5 awam / pelanggan · 4 dalaman', 'violet')}
    ${kpi('👤', 'Keputusan akhir', 'Manusia', 'AI cadang, pegawai putuskan', 'teal')}
    ${kpi('📍', 'Hos data', 'ap-southeast-5', 'AWS Malaysia', 'amber')}
  </div>
  <div class="grid g2 mt2">
    <div class="card"><div class="sys" style="margin-top:0">Portal cidbdigital.com.my</div>
      ${m('penasihat', 'pub', 'Penasihat Produk', 'Pelawat jawab 3 soalan. AI cadang produk CDSB yang sesuai dan langkah pertama.')}
      <div style="height:10px"></div>${m('prospek', 'int', 'Prospek Jualan', 'Pertanyaan masuk disusun ikut niat beli. AI draf e-mel susulan.')}</div>
    <div class="card"><div class="sys" style="margin-top:0">CDCM · produk komersial</div>
      ${m('gambar', 'pub', 'Pemeriksaan Gambar', 'Gambar tapak jadi isu bertag: jenis, tahap, lokasi, pemilik, tarikh.')}
      <div style="height:10px"></div>${m('tanya', 'pub', 'Tanya Projek', 'Tanya dalam BM: lukisan terkini, RFI terbuka, apa yang berubah.')}
      <div style="height:10px"></div>${m('lewat', 'int', 'Amaran Lewat', 'Baca diari tapak dan jadual. Ramal lewat dan punca.')}</div>
    <div class="card"><div class="sys" style="margin-top:0">CEA · penguatkuasaan tapak</div>
      ${m('penguatkuasa', 'int', 'Pembantu Penguatkuasa', 'Gambar papan tanda dibaca AI. Semak daftar, gred, PPP, CIDB Pass. Draf laporan.')}
      <div style="height:10px"></div>${m('tapak', 'int', 'Agen Pilih Tapak', 'Susun tapak ikut risiko dan bina laluan lawatan sehari.')}</div>
    <div class="card"><div class="sys" style="margin-top:0">N3C · data kos pembinaan</div>
      ${m('kos', 'pub', 'Anggaran Kos Pantas', 'Tulis skop dalam ayat biasa. Dapat anggaran dari kadar N3C.')}
      <div style="height:10px"></div>${m('harga', 'int', 'Ramalan Harga Bahan', 'Ramal 6 bulan harga besi, simen, konkrit, pasir, diesel.')}</div>
  </div>
  <div class="grid g2 mt2">
    <div class="card"><h2>Seni bina ringkas (AWS)</h2>
      <table><tr><th>Lapisan</th><th>Perkhidmatan</th></tr>
      <tr><td>Widget / muka depan</td><td>CloudFront + S3, API Gateway</td></tr>
      <tr><td>Baca gambar & dokumen</td><td>Amazon Textract, Rekognition, Bedrock (model visi)</td></tr>
      <tr><td>Fahami & tulis</td><td>Amazon Bedrock, Bedrock Knowledge Bases</td></tr>
      <tr><td>Agen</td><td>Bedrock AgentCore + AWS Lambda</td></tr>
      <tr><td>Ramalan & analitik</td><td>SageMaker, Athena, Amazon Quick</td></tr>
      <tr><td>Keselamatan</td><td>IAM, KMS, CloudTrail, Bedrock Guardrails</td></tr></table>
    </div>
    <div class="card"><h2>Apa yang dielak</h2>
      <table><tr><th>Sistem</th><th>Sebab</th></tr>
      <tr><td>NBeS</td><td>Sudah ada AutoChecker</td></tr>
      <tr><td>myDigital Kontraktor</td><td>Sudah ada AI Smart Match & AI RFQ</td></tr>
      <tr><td>myBIM</td><td>Latihan AI & CDE dalam MoU dengan Autodesk</td></tr>
      <tr><td>sisMAS</td><td>Sistem aduan, pemilik SPAN</td></tr></table>
      <p class="note mt">Perlu tanya CIDB Digital: sistem mana yang sudah di atas AWS, dan siapa pemilik data CEA dan N3C.</p>
    </div>
  </div>`;
}

/* ============================== PORTAL: PENASIHAT ============================== */
function penasihat() {
  const roles = [['kontraktor', 'Kontraktor'], ['perunding', 'Perunding / Arkitek'], ['pemaju', 'Pemaju'], ['pbt', 'PBT / Agensi']];
  view.innerHTML = head('Awam · Portal CIDB Digital', false, 'Penasihat Produk',
    'Pelawat portal tak perlu baca 12 halaman produk. Jawab 3 soalan, AI cadang apa yang sesuai.',
    ['Amazon Bedrock', 'Bedrock Knowledge Bases', 'CloudFront widget']) + `
  <div class="grid g-5-7">
    <div class="card">
      <div class="q"><div class="qt">1. Anda siapa?</div><div class="opts" id="roles">${roles.map(r => `<button data-r="${r[0]}" class="${state.role === r[0] ? 'on' : ''}">${r[1]}</button>`).join('')}</div></div>
      <div class="q"><div class="qt">2. Apa yang anda perlukan? (boleh pilih banyak)</div><div class="opts" id="needs">${NEEDS.map(n => `<button data-n="${n[0]}" class="${state.needs.has(n[0]) ? 'on' : ''}">${n[1]}</button>`).join('')}</div></div>
      <div class="q"><div class="qt">3. Saiz pasukan: <b id="stv">${state.staff}</b> orang</div><input type="range" min="1" max="300" value="${state.staff}" id="staff" style="width:100%"></div>
      <button class="btn" id="go">✦ Cadangkan untuk saya</button>
    </div>
    <div class="card"><h2>Cadangan AI</h2><div id="out" class="muted small">Pilih jawapan, kemudian tekan butang.</div></div>
  </div>`;
  $$('#roles button').forEach(b => b.onclick = () => { state.role = b.dataset.r; $$('#roles button').forEach(x => x.classList.toggle('on', x === b)); });
  $$('#needs button').forEach(b => b.onclick = () => { const n = b.dataset.n; state.needs.has(n) ? state.needs.delete(n) : state.needs.add(n); b.classList.toggle('on'); });
  $('#staff').oninput = e => { state.staff = +e.target.value; $('#stv').textContent = state.staff; };
  $('#go').onclick = async () => {
    runToken++; const my = runToken;
    const out = $('#out');
    out.innerHTML = '<ul class="steps" id="st"></ul>';
    if (!await runSteps($('#st'), [['Faham profil pelawat', 'Bedrock'], ['Cari dalam katalog produk CDSB', 'Knowledge Bases'], ['Susun ikut kesesuaian', 'Bedrock']], 450)) return;
    const ranked = PRODUCTS.map(p => {
      const hit = p.tags.filter(t => state.needs.has(t));
      let s = hit.length * 30 + (p.roles.includes(state.role) ? 20 : -15);
      if (p.id === 'mybim' && state.staff < 20 && state.needs.has('bim')) s += 15;
      if (p.id === 'cdcm' && state.staff >= 20) s += 10;
      return { p, hit, s };
    }).filter(x => x.hit.length).sort((a, b) => b.s - a.s).slice(0, 3);
    if (my !== runToken) return;
    if (!ranked.length) { out.innerHTML = '<p class="muted">Pilih sekurang-kurangnya satu keperluan.</p>'; return; }
    const max = Math.max(...ranked.map(r => r.s));
    out.innerHTML = ranked.map((r, i) => `<div class="prod"><span class="fit">${Math.min(98, Math.round(60 + 38 * r.s / max))}% sesuai</span>
      <h3>${i + 1}. ${r.p.name}</h3><div class="muted small">${r.p.full}</div>
      <p style="margin:8px 0 6px">${r.p.desc}</p>
      <div class="small"><b>Kenapa:</b> padan dengan ${r.hit.map(h => NEEDS.find(n => n[0] === h)[1].toLowerCase()).join(', ')}.</div>
      <div class="small"><b>Langkah pertama:</b> ${r.p.step}</div></div>`).join('') +
      `<div class="ai-box mt" id="sum"></div>`;
    typewrite($('#sum'), `Ringkasan: Untuk ${state.role} dengan ${state.staff} orang, mula dengan ${ranked[0].p.name}. ` +
      (ranked[1] ? `Tambah ${ranked[1].p.name} bila pasukan sudah biasa. ` : '') +
      `Pertanyaan ini dihantar ke pasukan jualan CDSB sebagai prospek, dengan izin anda.`);
  };
}

/* ============================== PORTAL: PROSPEK ============================== */
function leadScore(l) {
  const typeW = { kontraktor: 20, pemaju: 25, pbt: 15, perunding: 15, lain: 0 }[l.type];
  const gradeW = { G7: 20, G6: 16, G5: 12, G4: 8, G3: 4 }[l.grade] || 0;
  const buy = l.pages.some(p => /harga|kajian/i.test(p)) ? 15 : 0;
  const s = Math.min(99, typeW + gradeW + Math.min(l.staff / 10, 20) + l.pages.length * 5 + buy);
  const prods = PRODUCTS.filter(p => l.pages.some(pg => pg.toLowerCase().includes(p.name.toLowerCase().split(' ')[0].toLowerCase())));
  return { s: Math.round(s), level: s >= 60 ? 'Panas' : s >= 35 ? 'Suam' : 'Sejuk', prods };
}
function prospek() {
  const scored = LEADS.map((l, i) => ({ l, i, ...leadScore(l) })).sort((a, b) => b.s - a.s);
  view.innerHTML = head('Dalaman · Pasukan Jualan CDSB', true, 'Prospek Jualan',
    'Pertanyaan dari portal dan Penasihat Produk disusun ikut niat beli. AI draf e-mel susulan.',
    ['Amazon Bedrock', 'AWS Lambda', 'Amazon Quick']) + `
  <div class="grid g4">
    ${kpi('📥', 'Pertanyaan minggu ini', LEADS.length, 'dari portal')}
    ${kpi('🔥', 'Prospek panas', scored.filter(x => x.level === 'Panas').length, 'hubungi dalam 24 jam', 'red')}
    ${kpi('📦', 'Produk paling diminati', 'CDCM', '3 pertanyaan', 'teal')}
    ${kpi('⏱️', 'Masa susun manual', '~0 min', 'sebelum ini ~2 jam / minggu', 'amber')}
  </div>
  <div class="grid g-5-7 mt">
    <div class="card"><div class="row between"><h2>Senarai prospek</h2><button class="btn violet sm" id="run">✦ Susun dengan AI</button></div>
      <table id="tbl"><tr><th>Organisasi</th><th>Jenis</th><th class="num">Skor</th><th>Tahap</th></tr>
      ${(state.leadsRun ? scored : LEADS.map((l, i) => ({ l, i }))).map(x => `<tr class="click ${x.i === state.leadSel ? 'sel' : ''}" data-i="${x.i}"><td><b>${x.l.org}</b><div class="small muted">${x.l.date}</div></td><td>${x.l.type}${x.l.grade !== '-' ? ' · ' + x.l.grade : ''}</td><td class="num">${state.leadsRun ? x.s : '–'}</td><td>${state.leadsRun ? `<span class="badge ${x.level === 'Panas' ? 'b-bad' : x.level === 'Suam' ? 'b-warn' : 'b-info'}">${x.level}</span>` : '<span class="muted small">belum</span>'}</td></tr>`).join('')}
      </table></div>
    <div class="card" id="det"></div>
  </div>`;
  $$('#tbl tr.click').forEach(tr => tr.onclick = () => { state.leadSel = +tr.dataset.i; runToken++; prospek(); });
  $('#run').onclick = () => { state.leadsRun = true; state.leadSel = scored[0].i; runToken++; prospek(); };
  const l = LEADS[state.leadSel], sc = leadScore(l);
  $('#det').innerHTML = `<h2>${l.org}</h2><div class="muted small">${l.type} · ${l.staff} orang · ${l.date}</div>
    <div class="note mt">"${esc(l.msg)}"</div>
    <div class="small mt"><b>Halaman dilawati:</b> ${l.pages.join(' → ')}</div>
    ${state.leadsRun ? `<div class="small mt"><b>Produk dicadang AI:</b> ${sc.prods.map(p => `<span class="badge b-vi">${p.name}</span>`).join(' ') || '-'}</div>
    <div class="ai-head vi mt">Draf e-mel susulan</div><div class="letter" id="mail"></div>
    <div class="row mt"><button class="btn violet sm">Hantar selepas semak</button><button class="btn ghost sm">Tugaskan ke wakil jualan</button></div>` : '<p class="muted small mt">Tekan "Susun dengan AI" untuk skor dan draf e-mel.</p>'}`;
  if (state.leadsRun) {
    const p = sc.prods[0] ? sc.prods[0].name : 'produk CIDB Digital';
    typewrite($('#mail'), `Kepada: ${l.org}\nPerkara: ${p} untuk keperluan anda\n\nTerima kasih kerana menghubungi CIDB Digital.\n\nAnda menyebut: "${l.msg}"\n\n${p} sesuai untuk keperluan ini. ${sc.prods[1] ? `Kami juga cadangkan ${sc.prods[1].name}. ` : ''}${l.type === 'lain' ? 'Untuk kegunaan akademik, sila rujuk data awam di portal kami.' : 'Boleh kami aturkan demo 30 minit minggu ini?'}\n\nSalam hormat,\nPasukan Jualan CIDB Digital`, 4);
  }
}

/* ============================== CDCM: GAMBAR ============================== */
function gambar() {
  const ph = PHOTOS[state.photo];
  view.innerHTML = head('Pelanggan CDCM · Penyelia tapak', false, 'Pemeriksaan Gambar',
    `${PROJECT.name}. Ambil gambar, AI isi isu untuk anda.`,
    ['Bedrock (model visi)', 'Amazon Rekognition', 'AWS Lambda']) + `
  <div class="grid g-5-7">
    <div class="card"><h2>Gambar hari ini</h2>
      <div class="photo-grid">${PHOTOS.map((p, i) => `<div class="photo-pick ${i === state.photo ? 'on' : ''}" data-i="${i}"><div class="photo" style="background:${p.bg}">${p.icon}<small>${p.file}</small></div></div>`).join('')}</div>
      <p class="small muted mt">Dalam sistem sebenar, gambar dari telefon penyelia. Lokasi dari GPS dan zon model BIM.</p></div>
    <div class="card">
      <div class="row between"><div><h2>${ph.file}</h2><div class="small muted">${ph.zone} · ${ph.time} · ${ph.by}</div></div><button class="btn" id="go">✦ Analisis gambar</button></div>
      <div class="photo mt" style="background:${ph.bg};height:120px">${ph.icon}</div>
      <div id="out" class="mt"></div>
    </div>
  </div>
  <div class="card mt"><div class="row between"><h2>Log isu CDCM</h2><span class="small muted">${state.issues.length} isu dicipta oleh AI hari ini</span></div>
    ${state.issues.length ? `<table><tr><th>No.</th><th>Isu</th><th>Lokasi</th><th>Tahap</th><th>Pemilik</th><th>Tarikh akhir</th></tr>
    ${state.issues.map((x, i) => `<tr><td>ISU-${String(311 + i)}</td><td>${x.ai.sub}</td><td>${x.zone}</td><td>${sevBadge(x.ai.sev)}</td><td>${x.ai.owner}</td><td>${x.ai.due === 0 ? 'Hari ini' : '+' + x.ai.due + ' hari'}</td></tr>`).join('')}</table>` : '<p class="muted small">Belum ada isu. Analisis gambar dan tekan "Cipta isu".</p>'}</div>`;
  $$('.photo-pick').forEach(d => d.onclick = () => { state.photo = +d.dataset.i; runToken++; gambar(); });
  $('#go').onclick = async () => {
    runToken++;
    $('#out').innerHTML = '<ul class="steps" id="st"></ul>';
    if (!await runSteps($('#st'), [['Kenal pasti objek dan kecacatan', 'Bedrock visi'], ['Padan lokasi dengan zon model BIM', 'Lambda'], ['Cari lukisan berkaitan', 'CDCM API'], ['Cadang pemilik dan tarikh akhir', 'Bedrock']], 500)) return;
    const a = ph.ai, done = state.issues.some(x => x.id === ph.id);
    $('#out').innerHTML = `<div class="ai-box" style="white-space:normal"><div class="ai-head">Isu dicadang AI · keyakinan ${Math.round(a.conf * 100)}%</div>
      <table><tr><td class="muted">Jenis</td><td><b>${a.cat}</b></td></tr><tr><td class="muted">Penerangan</td><td>${a.sub}</td></tr>
      <tr><td class="muted">Tahap</td><td>${sevBadge(a.sev)}</td></tr><tr><td class="muted">Lokasi</td><td>${ph.zone}</td></tr>
      <tr><td class="muted">Lukisan</td><td>${a.ref}</td></tr><tr><td class="muted">Pemilik</td><td>${a.owner}</td></tr>
      <tr><td class="muted">Tarikh akhir</td><td>${a.due === 0 ? 'Hari ini' : a.due + ' hari'}</td></tr><tr><td class="muted">Tindakan</td><td>${a.act}</td></tr></table></div>
      <div class="row mt"><button class="btn teal" id="mk" ${done ? 'disabled' : ''}>${done ? '✓ Isu sudah dicipta' : 'Cipta isu dalam CDCM'}</button><button class="btn ghost">Ubah dahulu</button></div>`;
    $('#mk').onclick = () => { state.issues.push(ph); gambar(); };
  };
}

/* ============================== CDCM: TANYA PROJEK ============================== */
function answerProject(q) {
  const t = q.toLowerCase();
  const am = t.match(/aras\s*(\d+)/); const aras = am ? +am[1] : null;
  const dm = q.match(/\b([ASEM])-?(\d{3})\b/i); const dno = dm ? dm[1].toUpperCase() + '-' + dm[2] : null;
  const disc = [];
  if (/struktur/.test(t)) disc.push('Struktur');
  if (/arkitek/.test(t)) disc.push('Arkitek');
  if (/elektrik|trunking|kabel/.test(t)) disc.push('Elektrik');
  if (/mekanikal|hawa dingin|aircond|saluran/.test(t)) disc.push('Mekanikal');
  if (/m&e|m & e/.test(t)) disc.push('Elektrik', 'Mekanikal');
  if (dno && /beza|ubah|berubah|perubahan|revisi/.test(t)) {
    const revs = DRAWINGS.filter(d => d.no === dno).sort((a, b) => b.rev.localeCompare(a.rev));
    if (!revs.length) return { text: `Tiada lukisan ${dno} dalam daftar projek ini.`, src: [] };
    return { text: `${dno} (${revs[0].title}) ada ${revs.length} revisi:\n\n` + revs.map(r => `• Rev ${r.rev} (${r.date}, ${r.status}): ${r.note || 'tiada nota perubahan'}`).join('\n') + `\n\nGuna Rev ${revs[0].rev} untuk kerja di tapak.`, src: revs.map(r => `${r.no} Rev ${r.rev}`) };
  }
  if (/rfi|canggah|percanggahan|isu reka|soalan/.test(t)) {
    const list = RFIS.filter(r => (aras ? r.aras === aras : true) && (/terbuka|belum/.test(t) ? r.status === 'Terbuka' : true));
    if (!list.length) return { text: 'Tiada RFI yang sepadan.', src: [] };
    return { text: `Ada ${list.length} RFI${aras ? ' untuk aras ' + aras : ''}:\n\n` + list.map(r => `• ${r.no}: ${r.title}. ${r.status}${r.status === 'Terbuka' ? `, ${r.days} hari, menunggu ${r.to}` : ''}.`).join('\n') +
      (list.some(r => r.status === 'Terbuka' && r.days > 7) ? '\n\nAmaran: ada RFI terbuka lebih 7 hari. Ini mungkin lambatkan kerja.' : ''), src: list.map(r => r.no) };
  }
  let ds = DRAWINGS.filter(d => d.status !== 'Digantikan' && (aras ? d.aras === aras : true) && (disc.length ? disc.includes(d.disc) : true) && (dno ? d.no === dno : true));
  if (!ds.length) return { text: 'Saya tak jumpa lukisan yang sepadan. Cuba sebut aras atau disiplin, contoh "struktur aras 3".', src: [] };
  const old = DRAWINGS.filter(d => d.status === 'Digantikan' && ds.some(x => x.no === d.no));
  return { text: `Lukisan terkini${aras ? ' aras ' + aras : ''}${disc.length ? ' (' + [...new Set(disc)].join(', ') + ')' : ''}:\n\n` + ds.map(d => `• ${d.no} Rev ${d.rev}: ${d.title}. ${d.status}, ${d.date}.`).join('\n') +
    (old.length ? `\n\nJangan guna: ${old.map(d => d.no + ' Rev ' + d.rev).join(', ')}. Sudah digantikan.` : '') +
    (ds.some(d => d.status === 'Untuk Semakan') ? '\nNota: lukisan "Untuk Semakan" belum boleh dibina.' : ''), src: ds.map(d => `${d.no} Rev ${d.rev}`) };
}
function tanya() {
  const presets = ['Lukisan struktur aras 3 versi terkini?', 'Ada RFI terbuka untuk aras 3?', 'Apa berubah pada S-203?', 'Lukisan M&E aras 3'];
  view.innerHTML = head('Pelanggan CDCM · Pasukan projek', false, 'Tanya Projek',
    `${PROJECT.name}. Tanya dalam BM. AI jawab dari daftar lukisan dan RFI projek, dengan rujukan.`,
    ['Bedrock Knowledge Bases', 'Amazon Bedrock', 'CDCM API']) + `
  <div class="grid g-5-7">
    <div class="card"><h2>Data yang AI baca</h2>
      <table><tr><th>Sumber</th><th class="num">Rekod</th></tr><tr><td>Daftar lukisan</td><td class="num">${DRAWINGS.length}</td></tr><tr><td>RFI</td><td class="num">${RFIS.length}</td></tr><tr><td>Isu tapak</td><td class="num">${state.issues.length}</td></tr></table>
      <h3 class="mt2">Cuba tanya</h3><div class="chips">${presets.map(p => `<button class="chip" data-q="${esc(p)}">${p}</button>`).join('')}</div>
      <p class="note mt">AI hanya jawab dari data projek ini. Ia tidak meneka nombor lukisan.</p></div>
    <div class="card"><h2>Perbualan</h2><div class="chat" id="chat"></div>
      <div class="inrow"><input id="q" placeholder="Contoh: lukisan elektrik aras 3"><button class="btn" id="send">Hantar</button></div></div>
  </div>`;
  const chat = $('#chat');
  const render = () => {
    chat.innerHTML = state.chat.length ? state.chat.map(m => `<div class="msg ${m.who}">${esc(m.text)}${m.src && m.src.length ? `<div class="src">${m.src.map(s => `<span>📄 ${esc(s)}</span>`).join('')}</div>` : ''}</div>`).join('') : '<p class="muted small">Pilih soalan di kiri atau taip sendiri.</p>';
    chat.scrollTop = chat.scrollHeight;
  };
  const ask = async q => {
    if (!q.trim()) return;
    runToken++; const my = runToken;
    state.chat.push({ who: 'u', text: q }); render();
    const a = answerProject(q);
    const m = { who: 'a', text: '', src: [] }; state.chat.push(m); render();
    const el = $$('.msg.a', chat).pop();
    if (!await typewrite(el, a.text, 6) || my !== runToken) return;
    m.text = a.text; m.src = a.src; render();
  };
  $$('[data-q]').forEach(b => b.onclick = () => ask(b.dataset.q));
  $('#send').onclick = () => { ask($('#q').value); $('#q').value = ''; };
  $('#q').onkeydown = e => { if (e.key === 'Enter') $('#send').click(); };
  render();
}

/* ============================== CDCM: AMARAN LEWAT ============================== */
function lewatCompute() {
  const acts = ACTIVITIES.map(a => {
    const slip = Math.round((a.plan - a.actual) / 100 * a.dur * 10) / 10;
    const risk = slip > a.float ? 'Tinggi' : slip > a.float * 0.6 && slip > 0 ? 'Sederhana' : 'Rendah';
    return { ...a, slip, risk };
  });
  const delay = Math.max(0, ...acts.filter(a => a.crit).map(a => a.slip - a.float));
  const causes = [
    ['Cuaca (hujan, angin)', DIARY.filter(d => /hujan/i.test(d.weather) || /angin/i.test(d.note)).length],
    ['Bekalan konkrit lewat', DIARY.filter(d => /konkrit lewat|lori konkrit/i.test(d.note)).length],
    ['Kekurangan pekerja', DIARY.filter(d => /pekerja/i.test(d.note)).length],
    ['Menunggu RFI / lukisan', DIARY.filter(d => /RFI|lukisan/i.test(d.note)).length],
    ['Jentera berhenti', DIARY.filter(d => /kren/i.test(d.note)).length]
  ].sort((a, b) => b[1] - a[1]);
  return { acts, delay: Math.round(delay), causes };
}
function lewat() {
  const r = lewatCompute();
  view.innerHTML = head('Dalaman · Pengurus Projek / Pemilik', true, 'Amaran Lewat',
    `${PROJECT.name}. AI baca diari tapak 7 hari dan jadual kerja, lalu ramal lewat dan punca.`,
    ['Amazon Bedrock', 'SageMaker', 'CDCM API']) + `
  <div class="grid g4">
    ${kpi('📅', 'Tarikh siap kontrak', '30 Ogo 2027', RMj(PROJECT.value))}
    ${kpi('⚠️', 'Ramalan lewat', state.lewatRun ? r.delay + ' hari' : '?', 'laluan kritikal', 'red')}
    ${kpi('🧱', 'Aktiviti berisiko', state.lewatRun ? r.acts.filter(a => a.risk === 'Tinggi').length : '?', 'daripada ' + r.acts.length, 'amber')}
    ${kpi('👷', 'Purata pekerja', Math.round(DIARY.reduce((s, d) => s + d.workers, 0) / DIARY.length), 'sasaran 115 sehari', 'teal')}
  </div>
  <div class="grid g-5-7 mt">
    <div class="card"><h2>Diari tapak (7 hari)</h2>
      <table><tr><th>Tarikh</th><th>Cuaca</th><th class="num">Pekerja</th><th>Catatan</th></tr>
      ${DIARY.map(d => `<tr><td>${d.d}</td><td>${d.weather}</td><td class="num">${d.workers}</td><td class="small">${d.note}</td></tr>`).join('')}</table></div>
    <div class="card"><div class="row between"><h2>Jadual kerja</h2><button class="btn violet" id="go">✦ Jalankan analisis</button></div>
      <table><tr><th>Aktiviti</th><th class="num">Rancang</th><th class="num">Sebenar</th><th class="num">Lewat</th><th class="num">Apungan</th><th>Risiko</th></tr>
      ${r.acts.map(a => `<tr><td>${a.name}${a.crit ? ' <span class="badge b-vi">kritikal</span>' : ''}</td><td class="num">${a.plan}%</td><td class="num">${a.actual}%</td><td class="num">${state.lewatRun ? a.slip + ' h' : '–'}</td><td class="num">${a.float} h</td><td>${state.lewatRun ? sevBadge(a.risk) : '–'}</td></tr>`).join('')}</table>
      <div id="out" class="mt"></div></div>
  </div>`;
  const show = () => {
    const top = r.acts.filter(a => a.risk === 'Tinggi');
    $('#out').innerHTML = `<h3>Punca utama (dari diari)</h3>${r.causes.filter(c => c[1]).map(c => `<div class="param"><span>${c[0]}</span><div class="bar red"><i style="width:${c[1] / 7 * 100}%"></i></div><b class="num">${c[1]} hari</b></div>`).join('')}
      <div class="ai-box vi mt" id="sum"></div>`;
    return typewrite($('#sum'), `Ringkasan minggu ini:\n\nProjek dijangka lewat ${r.delay} hari jika tiada tindakan. Punca terbesar ialah laluan kritikal ${top.filter(a => a.crit).map(a => a.name).join(' dan ')}.\n\n` +
      `Tindakan dicadang:\n1. Tambah satu syif konkrit malam untuk Struktur Aras 5 (tutup ~6 hari).\n2. Tukar atau tambah pembekal konkrit. Lori lewat 2 kali minggu ini.\n3. Dapatkan jawapan RFI-041 dalam 3 hari. Ia menahan saluran M&E Aras 3.\n4. Lulus lukisan kedai fasad Timur minggu ini.\n\nPengurus projek perlu sahkan sebelum dihantar kepada pemilik projek.`, 5);
  };
  $('#go').onclick = async () => {
    runToken++;
    $('#out').innerHTML = '<ul class="steps" id="st"></ul>';
    if (!await runSteps($('#st'), [['Baca diari tapak 7 hari', 'Bedrock'], ['Kira lewat setiap aktiviti', 'Lambda'], ['Banding dengan apungan & laluan kritikal', 'SageMaker'], ['Kenal pasti punca & tulis ringkasan', 'Bedrock']], 500)) return;
    state.lewatRun = true; lewat();
  };
  if (state.lewatRun) show();
}

/* ============================== CEA: PENGUATKUASA ============================== */
function ceaCheck(s) {
  const reg = REGISTRY[s.reg], f = [];
  if (!reg) f.push(['bad', '✖', 'Kontraktor tidak dijumpai dalam daftar CIDB', 'No. pendaftaran pada papan tanda tidak wujud. Kemungkinan tidak berdaftar (Akta 520).']);
  else {
    f.push(['ok', '✓', `Berdaftar: ${reg.co} (${reg.grade})`, `Sah hingga ${reg.expiry}.`]);
    if (reg.expiry < TODAY) f.push(['bad', '✖', 'Pendaftaran sudah tamat', `Tamat pada ${reg.expiry}. Projek masih berjalan.`]);
    if (s.value > GRADE_LIMIT[reg.grade]) f.push(['bad', '✖', `Nilai projek melebihi had ${reg.grade}`, `${RMj(s.value)} melebihi had ${RMj(GRADE_LIMIT[reg.grade])}.`]);
    else f.push(['ok', '✓', 'Nilai projek dalam had gred', `${RMj(s.value)} ≤ ${GRADE_LIMIT[reg.grade] === Infinity ? 'tiada had' : RMj(GRADE_LIMIT[reg.grade])}.`]);
  }
  f.push(s.ppp ? ['ok', '✓', 'Projek sudah diisytihar (PPP)', 'Rekod pengisytiharan dijumpai.'] : ['bad', '✖', 'Projek belum diisytihar', 'Tiada rekod PPP untuk tapak ini. Levi mungkin tidak dibayar.']);
  const gap = s.workers - s.pass;
  f.push(gap === 0 ? ['ok', '✓', 'Semua pekerja ada CIDB Pass', `${s.pass}/${s.workers} diimbas.`] : [gap / s.workers > 0.15 ? 'bad' : 'warn', gap / s.workers > 0.15 ? '✖' : '!', `${gap} pekerja tanpa CIDB Pass`, `${s.pass}/${s.workers} diimbas di pintu masuk.`]);
  return { reg, f, bad: f.filter(x => x[0] === 'bad').length };
}
function penguatkuasa() {
  const pick = ['T06', 'T01', 'T10', 'T04'].map(id => SITES.find(s => s.id === id));
  const s = pick[state.ceaSite];
  view.innerHTML = head('Dalaman · Pegawai Penguatkuasa CIDB · App CEA', true, 'Pembantu Penguatkuasa',
    'Pegawai ambil gambar papan tanda. AI baca, semak 4 perkara serentak, dan draf laporan. Pegawai sahkan.',
    ['Amazon Textract', 'Amazon Bedrock', 'AgentCore + Lambda']) + `
  <div class="chips">${pick.map((p, i) => `<button class="chip ${i === state.ceaSite ? 'on' : ''}" data-i="${i}">${p.id} · ${p.loc}<small>${p.name}</small></button>`).join('')}</div>
  <div class="grid g-5-7 mt">
    <div class="card"><h2>Gambar papan tanda</h2>
      <div class="board" id="board"><b>PAPAN TANDA PROJEK</b>
        PROJEK: CADANGAN MEMBINA ${esc(s.name.toUpperCase())}<br>LOKASI: ${esc(s.loc.toUpperCase())}, SELANGOR<br>
        KONTRAKTOR: <span data-h>${esc(s.boardCo)}</span><br>NO. PENDAFTARAN CIDB: <span data-h>${s.reg}</span><br>
        NILAI KONTRAK: <span data-h>${RM(s.value)}</span><br>TEMPOH: 18 BULAN</div>
      <p class="small muted mt">Imbasan CIDB Pass di pintu masuk: ${s.pass} daripada ${s.workers} pekerja.</p>
      <button class="btn violet" id="go">✦ Baca & semak</button></div>
    <div class="card"><h2>Hasil semakan</h2><div id="out" class="muted small">Tekan "Baca & semak".</div></div>
  </div>`;
  $$('[data-i]').forEach(b => b.onclick = () => { state.ceaSite = +b.dataset.i; runToken++; penguatkuasa(); });
  $('#go').onclick = async () => {
    runToken++; const my = runToken;
    $('#out').innerHTML = '<ul class="steps" id="st"></ul>';
    $$('#board [data-h]').forEach(e => e.classList.add('hl'));
    if (!await runSteps($('#st'), [['Baca teks papan tanda', 'Textract'], ['Semak daftar kontraktor & gred', 'CIMS API'], ['Semak rekod PPP', 'CIMS API'], ['Banding imbasan CIDB Pass', 'Lambda'], ['Draf laporan pemeriksaan', 'Bedrock']], 480)) return;
    const r = ceaCheck(s);
    if (my !== runToken) return;
    $('#out').innerHTML = `<div class="row between"><span class="badge ${r.bad ? 'b-bad' : 'b-ok'}">${r.bad ? r.bad + ' pelanggaran dikesan' : 'Tiada pelanggaran'}</span><span class="small muted">Masa: ~40 saat (manual ~25 min)</span></div>
      ${r.f.map(x => `<div class="find ${x[0]}"><div class="ic2">${x[1]}</div><div><b>${x[2]}</b><div class="small muted">${x[3]}</div></div></div>`).join('')}
      <div class="ai-head vi mt">Draf laporan pemeriksaan</div><div class="letter" id="rep"></div>
      <div class="row mt"><button class="btn violet sm">Sahkan & simpan</button><button class="btn ghost sm">Ubah</button>${r.bad ? '<button class="btn red sm">Keluarkan notis</button>' : ''}</div>`;
    typewrite($('#rep'), `LAPORAN PEMERIKSAAN TAPAK (DRAF)\nTarikh: 13 Dis 2026   Tapak: ${s.id}, ${s.loc}\nProjek: ${s.name}\nKontraktor: ${r.reg ? r.reg.co : s.boardCo + ' (tidak dijumpai dalam daftar)'}\nNo. pendaftaran: ${s.reg}\nNilai kontrak: ${RM(s.value)}\n\nPenemuan:\n` +
      r.f.filter(x => x[0] !== 'ok').map((x, i) => `${i + 1}. ${x[2]}. ${x[3]}`).join('\n') + (r.bad ? '' : 'Tiada pelanggaran.') +
      `\n\nCadangan: ${r.bad ? 'Keluarkan notis pematuhan dan jadualkan lawatan semula dalam 14 hari.' : 'Tiada tindakan lanjut.'}\n\nDisediakan oleh AI. Perlu disahkan oleh pegawai penguatkuasa.`, 4);
  };
}

/* ============================== CEA: PILIH TAPAK ============================== */
function siteRisk(s) {
  const reg = REGISTRY[s.reg], why = [];
  let r = Math.min(s.lastDays, 730) / 730 * 22; if (s.lastDays > 365) why.push(s.lastDays >= 999 ? 'Belum pernah diperiksa' : `Tiada pemeriksaan ${s.lastDays} hari`);
  if (!reg) { r += 25; why.push('Tidak berdaftar'); }
  else {
    if (reg.expiry < TODAY) { r += 15; why.push('Pendaftaran tamat'); }
    if (s.value > GRADE_LIMIT[reg.grade]) { r += 15; why.push('Melebihi had gred'); }
  }
  if (!s.ppp) { r += 14; why.push('PPP tiada'); }
  const gap = 1 - s.pass / s.workers; r += gap * 30; if (gap > 0.15) why.push(`${Math.round(gap * 100)}% tiada CIDB Pass`);
  r += s.complaints * 5; if (s.complaints) why.push(`${s.complaints} aduan awam`);
  r += s.accidents * 10; if (s.accidents) why.push('Ada kemalangan');
  return { r: Math.min(99, Math.round(r)), why };
}
function tapak() {
  const ranked = SITES.map(s => ({ s, ...siteRisk(s) })).sort((a, b) => b.r - a.r);
  const top = ranked.slice(0, 5);
  const district = top[0].s.district;
  const route = [...top.filter(x => x.s.district === district), ...top.filter(x => x.s.district !== district)];
  view.innerHTML = head('Dalaman · Ketua Unit Penguatkuasa', true, 'Agen Pilih Tapak',
    'Agen gabung data daftar, PPP, CIDB Pass, aduan dan sejarah pemeriksaan. Lalu ia pilih tapak untuk dilawat dahulu.',
    ['Bedrock AgentCore', 'AWS Lambda', 'Amazon Location Service']) + `
  <div class="grid g4">
    ${kpi('🏗️', 'Tapak aktif (zon)', SITES.length, 'Hulu Langat · Sepang')}
    ${kpi('🚩', 'Risiko tinggi', state.tapakRun ? ranked.filter(x => x.r >= 50).length : '?', 'skor ≥ 50', 'red')}
    ${kpi('👮', 'Pegawai hari ini', '2', '5 tapak sehari', 'violet')}
    ${kpi('🎯', 'Kadar jumpa salah laku', state.tapakRun ? '~80%' : '~35%', state.tapakRun ? 'anggaran dengan AI' : 'pilihan rawak / manual', 'teal')}
  </div>
  <div class="grid g-5-7 mt">
    <div class="card"><div class="row between"><h2>Senarai tapak</h2><button class="btn violet" id="go">✦ Jalankan agen</button></div>
      <table><tr><th>Tapak</th><th>Lokasi</th><th class="num">Nilai</th><th class="num">Risiko</th></tr>
      ${(state.tapakRun ? ranked : SITES.map(s => ({ s }))).map(x => `<tr><td><b>${x.s.id}</b> ${x.s.name}${state.tapakRun ? `<div>${x.why.map(w => `<span class="reason">${w}</span>`).join('')}</div>` : ''}</td><td>${x.s.loc}</td><td class="num">${RMj(x.s.value)}</td><td class="num">${state.tapakRun ? `<b style="color:${x.r >= 50 ? 'var(--red)' : x.r >= 30 ? 'var(--amber)' : 'var(--teal)'}">${x.r}</b>` : '–'}</td></tr>`).join('')}</table></div>
    <div class="card" id="out"><h2>Laluan lawatan esok</h2><p class="muted small">Jalankan agen untuk bina laluan.</p></div>
  </div>`;
  $('#go').onclick = async () => {
    runToken++;
    $('#out').innerHTML = '<h2>Agen sedang bekerja</h2><ul class="steps" id="st"></ul>';
    if (!await runSteps($('#st'), [['Tarik daftar & status kontraktor', 'CIMS API'], ['Tarik rekod PPP dan CIDB Pass', 'CIMS API'], ['Tarik aduan & sejarah pemeriksaan CEA', 'CEA DB'], ['Kira skor risiko setiap tapak', 'Lambda'], ['Susun laluan ikut daerah', 'Location Service']], 480)) return;
    state.tapakRun = true; tapak();
  };
  if (state.tapakRun) {
    $('#out').innerHTML = `<h2>Laluan lawatan esok</h2><p class="small muted">5 tapak, mula dari Pejabat CIDB Selangor. Anggaran 7 jam.</p>
      <ol class="route">${route.map(x => `<li><div><b>${x.s.id} · ${x.s.loc}</b> <span class="muted small">(${x.s.district})</span><div class="small">${x.s.name}</div><div>${x.why.slice(0, 3).map(w => `<span class="reason">${w}</span>`).join('')}</div></div><b style="margin-left:auto;color:var(--red)">${x.r}</b></li>`).join('')}</ol>
      <div class="ai-box vi mt" id="sum"></div><div class="row mt"><button class="btn violet sm">Hantar ke app CEA pegawai</button></div>`;
    typewrite($('#sum'), `Kenapa tapak ini: ${top.filter(x => !REGISTRY[x.s.reg]).length} tapak guna no. pendaftaran yang tak wujud, dan ${top.filter(x => !x.s.ppp).length} tapak belum isytihar projek. Kedua-dua tapak Cahaya Terang Resources guna no. pendaftaran yang sama. Mungkin syarikat yang sama di dua tapak.\n\nKetua unit perlu luluskan laluan ini.`, 5);
  }
}

/* ============================== N3C: KOS ============================== */
function parseScope(text) {
  const t = text.toLowerCase();
  let type = 'teres';
  if (/banglo/.test(t)) type = 'banglo'; else if (/kedai|pejabat/.test(t)) type = 'kedai'; else if (/gudang|kilang/.test(t)) type = 'gudang'; else if (/sekolah|kelas/.test(t)) type = 'sekolah';
  const fm = t.match(/(\d+)\s*tingkat/); const floors = fm ? +fm[1] : 1;
  let gfa = null, how = '';
  const ft = t.match(/(\d+)\s*[x×]\s*(\d+)\s*(kaki|ka|ft)/);
  const m2 = t.match(/([\d,\.]+)\s*(m2|m²|meter persegi|mps)/);
  if (ft) { gfa = +ft[1] * +ft[2] * 0.0929 * floors; how = `${ft[1]}×${ft[2]} kaki × ${floors} tingkat`; }
  else if (m2) { const a = parseFloat(m2[1].replace(/,/g, '')); const each = /setiap|per tingkat|setingkat/.test(t); gfa = each ? a * floors : a; how = each ? `${a} m² × ${floors} tingkat` : `${a} m² (jumlah)`; }
  else { gfa = 120 * floors; how = 'Saiz tidak disebut. Andaian 120 m² setiap tingkat.'; }
  const st = Object.keys(STATES).find(s => t.includes(s.toLowerCase())) || 'Selangor';
  return { type, floors, gfa: Math.round(gfa), how, st };
}
function kosEstimate(p) {
  const b = BTYPES[p.type], f = STATES[p.st];
  const lines = [
    ['Konkrit G30', p.gfa * b.k, 'm³', RATES.konkrit * f],
    ['Besi tetulang', p.gfa * b.b / 1000, 'tan', RATES.besi * f],
    ['Bata', p.gfa * b.br, 'biji', RATES.bata * f / 1000],
    ['Buruh', p.gfa * b.l, 'hari-orang', RATES.buruh * f]
  ].map(l => ({ name: l[0], qty: l[1], unit: l[2], rate: l[3], cost: l[1] * l[3] }));
  const core = lines.reduce((s, l) => s + l.cost, 0);
  const total = core * b.other;
  return { lines, core, other: total - core, total, per: total / p.gfa };
}
function kos() {
  view.innerHTML = head('Awam · Kontraktor, pemaju, orang awam · N3C', false, 'Anggaran Kos Pantas',
    'Tulis skop dalam ayat biasa. AI faham saiz, jenis dan negeri, lalu kira dari kadar harga N3C.',
    ['Amazon Bedrock', 'Athena (data N3C)', 'AWS Lambda']) + `
  <div class="grid g-5-7">
    <div class="card"><h2>Skop projek anda</h2>
      <textarea id="txt" rows="3">${esc(state.kosText)}</textarea>
      <div class="chips mt">${KOS_PRESETS.map(p => `<button class="chip" data-p="${esc(p)}">${p}</button>`).join('')}</div>
      <button class="btn mt" id="go">✦ Anggar kos</button>
      <div id="parsed" class="mt"></div></div>
    <div class="card"><h2>Anggaran</h2><div id="out" class="muted small">Tekan "Anggar kos".</div></div>
  </div>`;
  $$('[data-p]').forEach(b => b.onclick = () => { $('#txt').value = b.dataset.p; });
  $('#go').onclick = async () => {
    runToken++; const my = runToken;
    state.kosText = $('#txt').value;
    const p = parseScope(state.kosText);
    $('#out').innerHTML = '<ul class="steps" id="st"></ul>';
    if (!await runSteps($('#st'), [['Faham skop (jenis, saiz, negeri)', 'Bedrock'], ['Tarik kadar harga N3C negeri', 'Athena'], ['Kira kuantiti bahan utama', 'Lambda'], ['Tulis penerangan', 'Bedrock']], 450)) return;
    if (my !== runToken) return;
    const e = kosEstimate(p);
    $('#parsed').innerHTML = `<div class="ai-head">Apa yang AI faham</div><table>
      <tr><td class="muted">Jenis</td><td>${BTYPES[p.type].label}</td></tr><tr><td class="muted">Tingkat</td><td>${p.floors}</td></tr>
      <tr><td class="muted">Keluasan lantai</td><td><b>${p.gfa.toLocaleString('en-MY')} m²</b> <span class="small muted">(${p.how})</span></td></tr>
      <tr><td class="muted">Negeri</td><td>${p.st} <span class="small muted">(faktor ${STATES[p.st].toFixed(2)})</span></td></tr></table>`;
    $('#out').innerHTML = `<div class="row between"><div><div class="muted small">Anggaran kos bina</div><div class="big">${RMj(e.total)}</div><div class="small muted">Julat ${RMj(e.total * 0.88)} – ${RMj(e.total * 1.12)} · ${RM(e.per)}/m²</div></div><span class="badge b-info">Anggaran awal</span></div>
      <table class="mt"><tr><th>Item</th><th class="num">Kuantiti</th><th class="num">Kadar N3C</th><th class="num">Kos</th></tr>
      ${e.lines.map(l => `<tr><td>${l.name}</td><td class="num">${Math.round(l.qty).toLocaleString('en-MY')} ${l.unit}</td><td class="num">${l.unit === 'biji' ? RM(l.rate * 1000) + '/1000' : RM(l.rate) + '/' + l.unit.split('-')[0]}</td><td class="num">${RM(l.cost)}</td></tr>`).join('')}
      <tr><td>Kemasan, bumbung, M&E, prelim</td><td class="num muted">–</td><td class="num muted">nisbah</td><td class="num">${RM(e.other)}</td></tr>
      <tr><td><b>Jumlah</b></td><td></td><td></td><td class="num"><b>${RM(e.total)}</b></td></tr></table>
      <div class="ai-box mt" id="sum"></div>`;
    const big = [...e.lines].sort((a, b) => b.cost - a.cost)[0];
    typewrite($('#sum'), `${BTYPES[p.type].label} ${p.floors} tingkat, ${p.gfa} m² di ${p.st}: lebih kurang ${RMj(e.total)}.\nItem terbesar ialah ${big.name.toLowerCase()} (${RM(big.cost)}). Harga ${p.st} ${STATES[p.st] > 1 ? 'lebih tinggi' : STATES[p.st] < 1 ? 'lebih rendah' : 'sama'} berbanding Selangor.\n\nIni anggaran awal sahaja, bukan BQ. Untuk tender, guna juru ukur bahan.`, 6);
  };
}

/* ============================== N3C: RAMALAN HARGA ============================== */
function forecast(data, n = 6) {
  const y = data.slice(-12), x = y.map((_, i) => i);
  const mx = 5.5, my = y.reduce((a, b) => a + b, 0) / 12;
  const slope = x.reduce((s, xi, i) => s + (xi - mx) * (y[i] - my), 0) / x.reduce((s, xi) => s + (xi - mx) ** 2, 0);
  const sd = Math.sqrt(y.reduce((s, yi, i) => s + (yi - (my + slope * (i - mx))) ** 2, 0) / 10);
  return Array.from({ length: n }, (_, k) => { const v = my + slope * (12 + k - mx); return { v, lo: v - sd * (1.2 + k * 0.25), hi: v + sd * (1.2 + k * 0.25) }; });
}
function lineChart(hist, fc) {
  const W = 720, H = 240, P = 36, all = [...hist, ...fc.map(f => f.hi), ...fc.map(f => f.lo)];
  const min = Math.min(...all) * 0.985, max = Math.max(...all) * 1.015, N = hist.length + fc.length;
  const X = i => P + (W - P * 1.5) * i / (N - 1), Y = v => H - P + 8 - (H - P * 1.5) * (v - min) / (max - min);
  const hp = hist.map((v, i) => `${X(i)},${Y(v)}`).join(' ');
  const last = hist.length - 1;
  const fp = [`${X(last)},${Y(hist[last])}`, ...fc.map((f, k) => `${X(last + 1 + k)},${Y(f.v)}`)].join(' ');
  const band = [...fc.map((f, k) => `${X(last + 1 + k)},${Y(f.hi)}`), ...fc.map((f, k) => `${X(last + 1 + k)},${Y(f.lo)}`).reverse()].join(' ');
  const ticks = [0, 6, 12, 18, 24, 29].filter(i => i < N).map(i => `<text x="${X(i)}" y="${H - 6}" font-size="10" text-anchor="middle" fill="#5b7088">${i < 24 ? MONTHS[i].slice(2).replace('-', '/') : '27/0' + (i - 23)}</text>`).join('');
  const yt = [0, 0.5, 1].map(f => { const v = min + (max - min) * f; return `<text x="4" y="${Y(v) + 3}" font-size="10" fill="#5b7088">${v >= 100 ? Math.round(v) : v.toFixed(2)}</text><line x1="${P}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e6eef7"/>`; }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Carta harga">${yt}
    <line x1="${X(last)}" x2="${X(last)}" y1="10" y2="${H - P + 8}" stroke="#c9d8e8" stroke-dasharray="3 3"/>
    <polygon points="${band}" fill="rgba(201,122,6,.14)"/>
    <polyline points="${hp}" fill="none" style="stroke:var(--pri)" stroke-width="2.5"/>
    <polyline points="${fp}" fill="none" stroke="#c97a06" stroke-width="2.5" stroke-dasharray="6 4"/>${ticks}</svg>`;
}
function harga() {
  const m = MATERIALS[state.mat], fc = forecast(m.data);
  const now = m.data[m.data.length - 1], end = fc[fc.length - 1].v, ch = (end - now) / now * 100;
  const yoy = (now - m.data[m.data.length - 13]) / m.data[m.data.length - 13] * 100;
  const fmt = v => v >= 100 ? RM(v) : 'RM ' + v.toFixed(2);
  view.innerHTML = head('Dalaman · Penganalisis N3C / CIDB', true, 'Ramalan Harga Bahan',
    'Model baca siri harga N3C dan ramal 6 bulan. AI tulis laporan indeks bulanan dan kesan pada projek.',
    ['Amazon SageMaker', 'Amazon Bedrock', 'Amazon Quick']) + `
  <div class="chips">${MATERIALS.map((x, i) => `<button class="chip ${i === state.mat ? 'on' : ''}" data-i="${i}">${x.name}<small>${x.unit}</small></button>`).join('')}</div>
  <div class="grid g4 mt">
    ${kpi('💰', 'Harga Dis 2026', fmt(now), m.unit)}
    ${kpi('📈', 'Berbanding tahun lepas', (yoy >= 0 ? '+' : '') + yoy.toFixed(1) + '%', 'Dis 2025 → Dis 2026', yoy > 0 ? 'red' : 'teal')}
    ${kpi('🔮', 'Ramalan Jun 2027', fmt(end), (ch >= 0 ? '+' : '') + ch.toFixed(1) + '% dari sekarang', 'amber')}
    ${kpi('🎯', 'Julat Jun 2027', fmt(fc[5].lo).replace('RM ', '') + '–' + fmt(fc[5].hi).replace('RM ', ''), 'keyakinan ~80%', 'violet')}
  </div>
  <div class="grid g-5-7 mt" style="grid-template-columns:8fr 4fr">
    <div class="card"><div class="row between"><h2>${m.name}</h2><div class="legend"><span><i></i>Sebenar</span><span><i class="d"></i>Ramalan + julat</span></div></div>${lineChart(m.data, fc)}</div>
    <div class="card"><h2>Kesan pada projek</h2>
      <div class="small muted">Kuantiti diperlukan 6 bulan akan datang</div>
      <div class="row"><input type="number" id="qty" value="${state.tonnes}" style="width:110px;border:1px solid var(--line);border-radius:8px;padding:7px"><span class="small">${m.unit.split('/')[1]}</span></div>
      <div id="exp" class="mt"></div>
      <button class="btn violet mt" id="go">✦ Tulis laporan bulanan</button></div>
  </div>
  <div class="card mt"><h2>Laporan indeks (draf AI)</h2><div class="ai-box vi" id="rep">Tekan "Tulis laporan bulanan".</div></div>`;
  $$('[data-i]').forEach(b => b.onclick = () => { state.mat = +b.dataset.i; runToken++; harga(); });
  const exp = () => {
    state.tonnes = +$('#qty').value || 0;
    const d = (end - now) * state.tonnes;
    $('#exp').innerHTML = `<div class="big" style="font-size:24px;color:${d > 0 ? 'var(--red)' : 'var(--teal)'}">${d > 0 ? '+' : ''}${RM(d)}</div><div class="small muted">Beza kos jika beli pada Jun 2027 berbanding sekarang.</div>
      <div class="note mt">${d > 0 ? 'Cadangan: kunci harga atau beli lebih awal.' : 'Cadangan: tangguh pembelian jika jadual mengizinkan.'}</div>`;
  };
  $('#qty').oninput = exp; exp();
  $('#go').onclick = async () => {
    runToken++;
    const rep = $('#rep'); rep.innerHTML = '<ul class="steps" id="st"></ul>';
    if (!await runSteps($('#st'), [['Tarik siri harga N3C 24 bulan', 'Athena'], ['Jalankan model ramalan', 'SageMaker'], ['Tulis laporan dalam BM', 'Bedrock']], 450)) return;
    typewrite(rep, `INDEKS HARGA BAHAN BINAAN · DISEMBER 2026 (DRAF)\n\n${m.name}: ${fmt(now)} ${m.unit.split('/')[1] ? 'se' + m.unit.split('/')[1] : ''}. ${yoy >= 0 ? 'Naik' : 'Turun'} ${Math.abs(yoy).toFixed(1)}% berbanding Disember 2025.\n\nRamalan 6 bulan: ${ch >= 0 ? 'naik' : 'turun'} lebih kurang ${Math.abs(ch).toFixed(1)}% ke ${fmt(end)} pada Jun 2027 (julat ${fmt(fc[5].lo)} – ${fmt(fc[5].hi)}).\n\nPemacu utama:\n${m.drivers.map(d => '• ' + d).join('\n')}\n\nNasihat untuk industri: ${ch > 1.5 ? 'kontraktor dengan kontrak harga tetap patut beli awal atau masukkan klausa pelarasan harga.' : 'harga dijangka stabil. Tiada tindakan khas.'}\n\nDisediakan oleh AI. Penganalisis N3C perlu semak sebelum diterbitkan.`, 5);
  };
}

/* Router ada dalam shells.js */
