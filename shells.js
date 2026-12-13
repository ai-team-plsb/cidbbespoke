/* Rangka halaman yang meniru rupa sebenar setiap sistem CIDB Digital.
   Modul AI (app.js) dimuatkan ke dalam #mod. */
const APP = $('#app');
function setTheme(cls) { document.body.className = cls; }
function mount(html, modFn) {
  APP.innerHTML = html;
  view = $('#mod');
  if (view && modFn) modFn();
}

/* =============================== CIDB DIGITAL PORTAL =============================== */
const cdsbNav = (on = 'home') => `
  <header class="cdsb-nav">
    <a class="cdsb-logo" href="#cdsb"><img src="assets/cdsb-logo.png" alt="CIDB Digital"><span><small>formerly known as CIDB E-Construct Services Sdn. Bhd.</small></span></a>
    <nav class="cdsb-menu">
      <a href="#cdsb" class="${on === 'home' ? 'on' : ''}">Home</a><a href="#cdsb">About Us ⌄</a><a href="#cdsb-sol">Services</a>
      <a href="#cdsb-sol">Solutions</a><a href="#cdsb">Bulletin ⌄</a>
      <a href="#cdsb-ai" class="ai-tab ${on === 'ai' ? 'on' : ''}">✦ AI</a>
      <span class="cdsb-lang">EN<span>BM</span></span>
    </nav>
  </header>`;
function cdsbHome(scrollTo) {
  setTheme('th-cdsb');
  const sol = (b, s, href, ai) => `<a class="sol" href="${href || '#cdsb'}">${ai ? '<span class="ai">✦ AI</span>' : ''}<b>${b}</b><span>${s}</span></a>`;
  mount(`<div class="cdsb-bg">
  ${cdsbNav()}
  <section class="cdsb-hero">
    <div class="sky"></div><div class="shade"></div>
    <img class="hand" src="assets/hero-hand.png" alt="">
    <div class="copy"><h1>Driving Malaysia's Digital Construction Future</h1>
      <a class="ai-new" href="#cdsb-ai">✦ Lihat semua AI di CIDB Digital →</a></div>
    <img class="mark" src="assets/cdsb-icon.png" alt=""><span class="dots"></span>
  </section>
  <section class="cdsb-trust">
    <div class="cdsb-tiles">
      <div class="cdsb-tile"><div class="img">🖥️</div><p>Empowering the use of Building Information Modelling (BIM).</p></div>
      <div class="cdsb-tile"><div class="img">📐</div><p>Provide innovative, beneficial &amp; sustainable IT solutions in the field of construction.</p></div>
      <div class="cdsb-tile"><div class="img">🧮</div><p>Provides simple yet affordable solutions.</p></div>
      <div class="cdsb-tile" style="margin-top:110px"><div class="img">✨</div><p><b>Baharu:</b> AI-ready layer on top of CDCM, CEA and N3C.</p></div>
    </div>
    <div><h2>Construction Industry Solutions You Can Trust.</h2>
      <p class="lead">CIDB Digital helps the construction industry adopt ICT to enhance competitiveness and meet local and international market standards.</p>
      <div style="text-align:right;margin-top:26px"><a class="btn-cdsb" href="#cdsb-sol">Learn More</a></div></div>
  </section>
  <section class="cdsb-sec" id="sol">
    <div class="eyebrow">Solutions</div><h2 class="t">Our Digital Platforms</h2>
    <p class="muted">Produk bertanda ✦ AI ada demo lapisan AI dalam prototaip ini.</p>
    <div class="sol-grid">
      ${sol('CDCM', 'Construction management & BIM coordination', '#cdcm', 1)}
      ${sol('CEA', 'CIDB Enforcement App', '#cea-login', 1)}
      ${sol('N3C', 'National Construction Cost Centre', '#n3c', 1)}
      ${sol('NBeS', 'National BIM e-Submission')}${sol('myBIM Centre', 'Training, Library, Handbook')}
      ${sol('SHASSIC', 'Safety & health assessment')}${sol('eQlassic', 'Quality assessment')}
      ${sol('MyCREST', 'Sustainability & carbon')}${sol('IBS Score', 'IBS calculator')}${sol('NETI', 'E-tendering')}
    </div>
  </section>
  <section class="cdsb-sec" id="advisor">
    <div class="cdsb-ai"><span class="ai-new" style="background:rgba(77,217,192,.18);color:#4dd9c0">✦ AI · Untuk pelawat portal</span>
      <h2>Tak pasti produk mana sesuai?</h2><p>Jawab 3 soalan. AI cadang produk CIDB Digital dan langkah pertama.</p></div>
    <div id="mod"></div>
  </section>
  <footer class="cdsb-foot"><div><img src="assets/cdsb-logo.png" alt=""><p>CIDB Digital Sdn Bhd</p></div>
    <div style="text-align:right">© 2026 CIDB Digital Sdn Bhd<br><a href="#cdsb-prospek" style="color:#4dd9c0">Log masuk staf →</a></div></footer>
  <a class="fab" href="#cdsb-penasihat">Tanya AI</a>
  </div>`, penasihat);
  if (scrollTo) setTimeout(() => { const el = $('#' + scrollTo); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 60);
}
function cdsbStaff() {
  setTheme('th-cdsb');
  mount(`<div class="cdsb-bg" style="min-height:100vh">
    <div class="staff-bar"><a class="cdsb-logo" href="#cdsb"><img src="assets/cdsb-logo.png" alt=""><span><small>Staff Portal · Sales</small></span></a>
      <div class="who"><span>Pasukan Jualan</span><span class="avatar">NA</span></div></div>
    <div class="mod-wrap" id="mod"></div></div>`, prospek);
}

/* ---------- Tab AI: peta semua modul AI ikut sistem ---------- */
const AI_MAP = [
  { sys: 'Portal CIDB Digital', logo: 'assets/cdsb-logo.png', desc: 'Laman web korporat CDSB', home: '#cdsb', mods: [
    ['Penasihat Produk', 'Pelawat jawab 3 soalan, AI cadang produk', 'Awam', '#cdsb-penasihat'],
    ['Prospek Jualan', 'Susun pertanyaan ikut niat beli, draf e-mel', 'Dalaman', '#cdsb-prospek']] },
  { sys: 'CDCM', logo: 'assets/cdcm-mark.svg', desc: 'Urus projek & BIM (produk jualan)', home: '#cdcm', mods: [
    ['Pemeriksaan Gambar', 'Gambar tapak jadi isu bertag', 'Pelanggan', '#cdcm-gambar'],
    ['Tanya Projek', 'Tanya lukisan, RFI, revisi dalam BM', 'Pelanggan', '#cdcm-tanya'],
    ['Amaran Lewat', 'Ramal lewat projek dan punca', 'Dalaman', '#cdcm-lewat']] },
  { sys: 'CEA', logo: 'assets/cdsb-icon.png', desc: 'App penguatkuasaan tapak bina', home: '#cea-login', mods: [
    ['Pembantu Penguatkuasa', 'Baca papan tanda, semak, draf laporan', 'Dalaman', '#cea-penguatkuasa'],
    ['Agen Pilih Tapak', 'Susun tapak ikut risiko, bina laluan', 'Dalaman', '#cea-tapak']] },
  { sys: 'N3C', logo: 'assets/n3c-logo.webp', desc: 'Data kos pembinaan negara', home: '#n3c', mods: [
    ['Anggaran Kos Pantas', 'Tulis skop, dapat anggaran kos', 'Awam', '#n3c-kos'],
    ['Ramalan Harga Bahan', 'Ramal harga 6 bulan + laporan', 'Dalaman', '#n3c-harga']] }
];
function cdsbAiMap() {
  setTheme('th-cdsb');
  const n = AI_MAP.reduce((s, x) => s + x.mods.length, 0);
  const pub = AI_MAP.reduce((s, x) => s + x.mods.filter(m => m[2] !== 'Dalaman').length, 0);
  mount(`<div class="cdsb-bg" style="min-height:100vh">
  ${cdsbNav('ai')}
  <section class="aimap-hero"><span class="eyebrow">✦ AI di CIDB Digital</span>
    <h1>Satu peta. Semua AI.</h1>
    <p>Klik mana-mana kad untuk terus masuk ke AI itu dalam sistemnya.</p>
    <div class="aimap-kpi"><div><b>${AI_MAP.length}</b><span>Sistem</span></div><div><b>${n}</b><span>Modul AI</span></div><div><b>${pub}</b><span>Awam / pelanggan</span></div><div><b>${n - pub}</b><span>Dalaman</span></div></div>
  </section>
  <section class="aimap">
    ${AI_MAP.map(s => `<div class="aimap-col">
      <a class="aimap-sys" href="${s.home}"><img src="${s.logo}" alt=""><div><b>${s.sys}</b><span>${s.desc}</span></div><i>Buka ›</i></a>
      ${s.mods.map(m => `<a class="aimap-mod ${m[2] === 'Dalaman' ? 'int' : ''}" href="${m[3]}">
        <span class="who">${m[2]}</span><b>✦ ${m[0]}</b><span class="d">${m[1]}</span><span class="go">Tunjuk →</span></a>`).join('')}
    </div>`).join('')}
  </section>
  <section class="cdsb-sec"><div class="aimap-aws"><b>Semua atas AWS Malaysia (ap-southeast-5)</b>
    <span>Bedrock</span><span>Bedrock Knowledge Bases</span><span>AgentCore</span><span>Textract</span><span>Rekognition</span><span>SageMaker</span><span>Lambda</span><span>Amazon Quick</span></div>
    <p class="muted small" style="margin-top:10px">Lapisan AI berdiri di luar sistem sedia ada (API / widget). Ia tidak ubah pangkalan data teras.</p></section>
  <footer class="cdsb-foot"><div><img src="assets/cdsb-logo.png" alt=""><p>CIDB Digital Sdn Bhd</p></div><div style="text-align:right">© 2026 CIDB Digital Sdn Bhd</div></footer>
  </div>`);
}

/* =============================== CDCM =============================== */
const cdcmHead = () => `
  <header class="cdcm-head">
    <a class="cdcm-brand" href="#cdcm"><img src="assets/cdcm-mark.svg" alt=""><span><strong>CDCM</strong><small>BY CIDB DIGITAL</small></span></a>
    <nav class="cdcm-nav"><a href="#cdcm">Platform</a><a href="#cdcm">Features</a><a href="#cdcm-ai-sec">CDCM AI</a><a href="#cdcm">Pricing</a><a href="#cdcm">Results</a></nav>
    <div class="cdcm-cta"><span class="moon">☾</span><a class="btn-or" href="#cdcm-login">Open App ↗</a></div>
  </header>`;
function cdcmLanding(scrollTo) {
  setTheme('th-cdcm');
  mount(`<div class="cdcm-land">
  ${cdcmHead()}
  <section class="cdcm-hero">
    <div><span class="eyebrow-t">CIDB Digital Construction Management</span>
      <h1>Build coordination,<br><span class="grad">not chaos.</span></h1>
      <p>CDCM turns BIM, drawings, document control, tasks, timelines and inspections into one operational system — so issues are caught early, accountability is clear, and your projects stay on schedule.</p>
      <div class="acts"><a class="btn-or" href="#cdcm-login">Start free — no card needed</a><a class="btn-gh" href="#cdcm-ai-sec">See CDCM AI</a></div>
      <ul><li>Works on every device</li><li>No credit card needed</li><li>Unlimited free plan</li></ul></div>
    <div class="mock">
      <div class="top"><span><i></i><i style="background:#555"></i><i style="background:#555"></i></span><span>Project · Tower A</span></div>
      <div class="body"><div class="mside"><div class="on">● Model</div><div>● Drawings</div><div>● Clashes</div><div>● Tasks</div><div>● Inspections</div><div class="on" style="color:#ff9a3d">✦ AI</div></div>
        <div class="stage"><span class="chipx" style="left:14px;top:14px">IFC · Tower A.rvt</span><span class="chipx" style="right:14px;top:14px;color:#ff9a3d">● 2 live clashes</span>
          <svg width="150" height="190" viewBox="0 0 150 190" fill="none" stroke="#2fca91" stroke-width="2"><path d="M30 20 L120 10 L120 180 L30 175 Z M30 60 L120 52 M30 100 L120 94 M30 140 L120 136 M55 18 L55 178 M95 13 L95 180"/><circle cx="75" cy="58" r="5" stroke="#ff8000"/><circle cx="100" cy="98" r="5" stroke="#ff8000"/></svg></div></div>
      <div class="row3"><div class="mini"><span style="color:#ff9a3d;font-size:10.5px">2 clashes</span><br>L7 — MEP × Structure<small>Assigned · due Fri</small></div><div class="mini"><span style="color:#2fca91;font-size:10.5px">On track</span><br>Coordination 92%<small>source of truth</small></div></div>
      <div class="float">−40%<small>response time</small></div>
      <div class="float ai">✦ AI: "Lewat 7 hari dijangka. Punca: konkrit lewat."</div>
    </div>
  </section>
  <div class="built"><small>BUILT FOR TEAMS ACROSS THE CONSTRUCTION INDUSTRY</small><div><span>Main Contractors</span><span>Architects</span><span>MEP Consultants</span><span>C&amp;S Engineers</span><span>Project Managers</span></div></div>
  <section class="cdcm-sec" id="cdcm-ai-sec">
    <span class="eyebrow-t">Baharu · CDCM AI</span>
    <h2>Everything your project needs,<br><span class="grad">now with AI.</span></h2>
    <p class="l">Lapisan AI atas data CDCM sedia ada: gambar tapak, daftar lukisan, RFI, diari dan jadual.</p>
    <div class="feat4">
      <a class="feat" href="#cdcm-gambar"><span class="ic">📷</span><b>Pemeriksaan Gambar</b><span>Gambar tapak jadi isu bertag: jenis, tahap, lokasi, pemilik.</span><span class="go">Cuba dalam app →</span></a>
      <a class="feat" href="#cdcm-tanya"><span class="ic">💬</span><b>Tanya Projek</b><span>Tanya dalam BM: lukisan terkini, RFI terbuka, apa yang berubah.</span><span class="go">Cuba dalam app →</span></a>
      <a class="feat" href="#cdcm-lewat"><span class="ic">⏱️</span><b>Amaran Lewat</b><span>Baca diari tapak dan jadual. Ramal lewat dan punca.</span><span class="go">Cuba dalam app →</span></a>
    </div>
  </section></div>`);
  if (scrollTo) setTimeout(() => { const el = $('#' + scrollTo); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 60);
}
function cdcmLogin(next = 'cdcm-gambar') {
  setTheme('th-cdcm');
  mount(`<div class="cdcm-login">
    <div class="cl-left"><img class="logo" src="assets/cdsb-logo.png" alt="CIDB Digital">
      <h1>Pick up where <span class="hl">your team</span><br>left off.</h1><p>Models, drawings, tasks and site updates, all waiting for you.</p>
      <svg class="ill" width="460" height="330" viewBox="0 0 460 330" fill="none" stroke="#e8e8e8" stroke-width="2.5">
        <rect x="40" y="10" width="380" height="250" rx="16"/><path d="M40 45 H420 M110 45 V260"/><circle cx="62" cy="28" r="4" fill="#666" stroke="none"/><circle cx="78" cy="28" r="4" fill="#666" stroke="none"/><circle cx="94" cy="28" r="4" fill="#666" stroke="none"/>
        <rect x="58" y="88" width="40" height="10" rx="5" fill="#f7931e" stroke="none"/><path d="M60 70 H95 M60 115 H95 M60 135 H95" stroke="#555" stroke-width="6" stroke-linecap="round"/>
        <path d="M265 70 L330 105 L265 140 L200 105 Z" /><path d="M200 105 V185 L265 220 V140 M330 105 V185 L265 220" /><path d="M200 120 L265 155 L330 120" stroke="#f7931e" stroke-width="12" stroke-opacity=".85"/>
        <rect x="330" y="105" width="110" height="50" rx="10" fill="#1a1b20"/><text x="345" y="127" fill="#fff" stroke="none" font-family="Oxanium" font-size="13" font-weight="700">Level 3</text><rect x="345" y="137" width="55" height="6" rx="3" fill="#f7931e" stroke="none"/>
        <rect x="10" y="180" width="140" height="90" rx="10" fill="#1a1b20"/><circle cx="28" cy="203" r="6" fill="#f7931e" stroke="none"/><circle cx="28" cy="226" r="6" fill="#f7931e" stroke="none"/><circle cx="28" cy="249" r="6"/>
        <rect x="190" y="280" width="130" height="40" rx="20" fill="#1a1b20"/><circle cx="215" cy="300" r="10" fill="#fff" stroke="none"/><circle cx="235" cy="300" r="10" fill="#777" stroke="none"/><circle cx="255" cy="300" r="10" fill="#f7931e" stroke="none"/><text x="275" y="305" fill="#fff" stroke="none" font-family="Oxanium" font-size="13">+12</text></svg></div>
    <div class="cl-right"><form class="cl-form" id="lf">
      <h2>Sign in to <span>CIDB Digital</span></h2><div class="sub">Welcome back. Good to see you.</div>
      <label>Email</label><input class="f" value="demo@tegubina.com.my" aria-label="Email">
      <label>Password <a href="#cdcm-login">Forgot password?</a></label><input type="password" value="demodemo" aria-label="Password">
      <div class="chk"><i></i>Keep me signed in</div>
      <button type="submit">Sign in</button>
      <div class="new">New to CIDB Digital? <a href="#cdcm-login">Create an account</a></div></form>
      <div class="cl-foot"><span>Terms</span><span>Privacy</span><span>Need help? Contact support</span></div></div>
  </div>`);
  $('#lf').onsubmit = e => { e.preventDefault(); location.hash = '#' + next; };
}
function cdcmApp(key, fn) {
  setTheme('th-cdcm th-dark');
  const it = (k, ic, t) => `<a class="it ${k === key ? 'on' : ''}" href="#${k}">${ic} ${t}</a>`;
  const dead = (ic, t) => `<a class="it" href="#${key}">${ic} ${t}</a>`;
  const title = { 'cdcm-gambar': 'Pemeriksaan Gambar', 'cdcm-tanya': 'Tanya Projek', 'cdcm-lewat': 'Amaran Lewat' }[key];
  mount(`<div class="app">
    <aside class="side"><a class="brand2" href="#cdcm"><img src="assets/cdcm-mark.svg" alt=""><b>CDCM</b></a>
      <div class="proj">Projek<b>Tower A · Shah Alam</b></div>
      ${dead('▦', 'Dashboard')}${dead('◈', 'Model')}${dead('▤', 'Drawings')}${dead('✕', 'Clashes')}${dead('☑', 'Tasks')}${dead('⌕', 'Inspections')}
      <div class="grp ai">✦ CDCM AI</div>
      ${it('cdcm-gambar', '📷', 'Pemeriksaan Gambar')}${it('cdcm-tanya', '💬', 'Tanya Projek')}${it('cdcm-lewat', '⏱️', 'Amaran Lewat')}
      <div class="me"><span class="avatar" style="background:#ff8000;color:#1a0d00">TB</span>Teguh Bina · PM</div></aside>
    <div><div class="topb"><span>Tower A · Shah Alam / <b>${title}</b></span><span>13 Dis 2026 · <a href="#cdcm" style="color:var(--pri-2)">Log keluar</a></span></div>
      <div class="mod-wrap" id="mod"></div></div></div>`, fn);
}

/* =============================== N3C =============================== */
function n3cLanding(scrollTo) {
  setTheme('th-n3c-dark th-dark');
  mount(`<div class="n3c-land">
  <header class="n3c-head"><a href="#n3c"><img src="assets/n3c-logo.webp" alt="N3C"></a>
    <nav class="n3c-nav"><a href="#n3c">Home</a><a href="#n3c">Products ⌄</a><a href="#n3c">Pricing ⌄</a><a href="#n3c">News</a><a href="#n3c">Support ⌄</a></nav>
    <div class="n3c-r"><span class="tog"></span><a class="btn-n3c" href="#n3c-login">Login</a></div></header>
  <section class="n3c-hero"><div><small>NATIONAL CONSTRUCTION COST CENTRE</small><h1>Empowering Cost<br>Efficiency in Construction</h1>
    <ul><li>Your one-stop center for all construction cost-related needs</li><li>Accessible anytime and anywhere</li><li>Up-to-date production data and report retrieval for all products</li></ul>
    <div style="display:flex;gap:12px"><a class="btn-n3c" href="#n3c">Explore Our Products ›</a><a class="btn-n3c" style="background:transparent;border:1px solid #2dd4bf;color:#2dd4bf" href="#n3c-kos">✦ Anggaran Kos AI</a></div></div>
    <div class="iso"><div class="globe"></div>
      <div class="blk" style="left:30px;top:70px">📊</div><div class="blk" style="left:180px;top:150px">🏗️</div><div class="blk" style="right:20px;top:70px">📈</div><div class="blk" style="left:330px;top:230px;width:120px;height:100px">💹</div><div class="blk" style="left:60px;top:230px;width:120px;height:100px">🧾</div></div></section>
  <div class="n3c-stats"><div><b>11,590</b><span>Downloaded Data</span></div><div><b>1,054,437</b><span>Published Data</span></div><div><b>7,785</b><span>Registered Users</span></div></div>
  <section class="n3c-ai" id="kos-sec"><div class="h"><small>✦ BAHARU · ANGGARAN KOS PANTAS</small><h2>Tulis skop. Dapat anggaran.</h2>
    <p style="color:#9ca3af;margin:0 0 20px">AI faham ayat biasa, kemudian kira dari kadar harga N3C.</p></div><div id="mod"></div></section>
  <section class="n3c-intro"><h2>Introduction to <span>N3C</span></h2>
    <p><b>CIDB Digital Sdn Bhd (CDSB)</b> is entrusted to operate the National Construction Cost Centre portal (N3C) on behalf of CIDB Malaysia to provide the centralised data bank for construction cost.</p></section>
  <footer class="n3c-foot">Operated by <img src="assets/cdsb-dark.png" alt="CDSB"></footer></div>`, kos);
  if (scrollTo) setTimeout(() => { const el = $('#' + scrollTo); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 60);
}
function n3cLogin() {
  setTheme('th-n3c');
  mount(`<div class="n3c-login"><div class="nl-left"><img src="assets/n3c-logo.webp" alt="N3C">
    <h2>Sign in to your account</h2><div class="sub">Not a member? <a href="#n3c-login">Create your account here</a></div>
    <form id="lf"><label>Email Address</label><input value="analyst@cidbdigital.com.my" aria-label="Email">
    <label>Password</label><input type="password" value="demodemo" aria-label="Password">
    <div class="row2"><span>☐ Remember me</span><a href="#n3c-login">Forgot password?</a></div>
    <button type="submit">Sign In</button></form></div>
    <div class="nl-right"><div><div class="qq">❝</div><q>The best way to predict the future is to create it.</q><i>— Peter Drucker</i></div></div></div>`);
  $('#lf').onsubmit = e => { e.preventDefault(); location.hash = '#n3c-harga'; };
}
function n3cApp() {
  setTheme('th-n3c');
  mount(`<header class="n3c-apphead"><a href="#n3c"><img src="assets/n3c-logo.webp" alt="N3C"></a>
    <nav><a href="#n3c-harga">Dashboard</a><a href="#n3c-harga">Material Prices</a><a href="#n3c-harga">Indices</a><a href="#n3c-harga">Reports</a><a class="on" href="#n3c-harga">✦ Ramalan Harga</a></nav>
    <span class="avatar">AN</span></header><div class="mod-wrap" id="mod"></div>`, harga);
}

/* =============================== CEA =============================== */
function ceaLogin() {
  setTheme('th-cea');
  mount(`<div class="cdsb-bg"><div class="cea-login"><form class="cea-card" id="lf">
    <img src="assets/cdsb-logo.png" alt="CIDB Digital"><h2>CIDB Enforcement App</h2><div class="sub">Log masuk pegawai penguatkuasa</div>
    <label>ID Pegawai</label><input value="PGW-SEL-0142" aria-label="ID Pegawai"><label>Kata laluan</label><input type="password" value="demodemo" aria-label="Kata laluan">
    <button class="btn-cdsb" type="submit">Log Masuk</button>
    <div class="alt">Rupa app CEA sebenar ialah app mudah alih. Konsol ini ikut gaya CIDB Digital.</div></form></div></div>`);
  $('#lf').onsubmit = e => { e.preventDefault(); location.hash = '#cea-penguatkuasa'; };
}
function ceaApp(key, fn) {
  setTheme('th-cea');
  mount(`<div class="cdsb-bg" style="min-height:100vh">
    <div class="cea-top"><div class="l"><img src="assets/cdsb-logo.png" alt=""><div><b>CEA · Konsol Penguatkuasa</b><small>CIDB Enforcement App</small></div></div><span class="avatar">PG</span></div>
    <div class="cea-tabs"><a class="${key === 'cea-penguatkuasa' ? 'on' : ''}" href="#cea-penguatkuasa">✦ Pembantu Penguatkuasa</a><a class="${key === 'cea-tapak' ? 'on' : ''}" href="#cea-tapak">✦ Agen Pilih Tapak</a></div>
    <div class="mod-wrap" id="mod"></div></div>`, fn);
}

/* =============================== ROUTER =============================== */
const ROUTES2 = {
  'cdsb': () => cdsbHome(), 'cdsb-ai': cdsbAiMap, 'cdsb-sol': () => cdsbHome('sol'), 'cdsb-penasihat': () => cdsbHome('advisor'), 'cdsb-prospek': cdsbStaff,
  'cdcm': () => cdcmLanding(), 'cdcm-login': () => cdcmLogin(),
  'cdcm-gambar': () => cdcmApp('cdcm-gambar', gambar), 'cdcm-tanya': () => cdcmApp('cdcm-tanya', tanya), 'cdcm-lewat': () => cdcmApp('cdcm-lewat', lewat),
  'n3c': () => n3cLanding(), 'n3c-kos': () => n3cLanding('kos-sec'), 'n3c-login': n3cLogin, 'n3c-harga': n3cApp,
  'cea-login': ceaLogin, 'cea-penguatkuasa': () => ceaApp('cea-penguatkuasa', penguatkuasa), 'cea-tapak': () => ceaApp('cea-tapak', tapak)
};
function route2() {
  runToken++;
  const key = (location.hash || '#cdsb').slice(1);
  (ROUTES2[key] || ROUTES2.cdsb)();
  const sys = key.split('-')[0];
  $$('#presenter > a').forEach(a => a.classList.toggle('on', a.getAttribute('href').slice(1).split('-')[0] === sys));
  $('#prPop').classList.remove('open');
  if (!/penasihat|sol|kos$/.test(key)) window.scrollTo(0, 0);
}
$('#prMenu').onclick = () => $('#prPop').classList.toggle('open');
window.addEventListener('hashchange', route2);
route2();
