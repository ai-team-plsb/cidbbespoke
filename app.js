const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=n=>'RM '+(Math.abs(n)<0.005?0:n).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2})
let bm=localStorage.lang==='ms', route, projectQuery='S-203'
const L=(en,ms)=>bm?ms:en
const opt=(values,selected)=>values.map((v,i)=>`<option value="${i}" ${i===selected?'selected':''}>${esc(v)}</option>`).join('')
const panel=(title,body)=>`<section><h2>${title}</h2>${body}</section>`
const metric=(a,b)=>`<div class="metric"><small>${a}</small><strong>${b}</strong></div>`
const table=(headers,rows)=>`<div class="scroll"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const region=()=>`<label>${L('Rate region','Negeri kadar')}<select id="region">${Object.keys(STATES).map(k=>`<option>${k}</option>`).join('')}</select></label>`
const paths=[
 'M4 4h16v16H4z M4 10h16 M10 10v10 M14 14h2 M14 17h2',
 'M3 4h18v13H9l-6 4z M7 9h10 M7 12h6',
 'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v8',
 'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M8 14h5 M12 17h4',
 'M5 3h14v18H5z M9 7h6 M9 12h1 M14 12h1 M9 16h1 M14 16h1',
 'M3 4v16h18 M6 15l5-6 4 3 6-8',
 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M16 8l-3 5-5 3 3-5z'
]
const icon=i=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[i]}"/></svg>`
const tools=[
 ['n3c-bq','N3C','BQ Cost Benchmarking','Penanda Aras Kos BQ','Compare quoted rates and quantify differences.','Banding kadar sebut harga dan kira perbezaan.',bq],
 ['cdcm-tanya','CDCM','Project Assistant','Tanya Projek','Find revisions, approvals and related RFIs.','Cari revisi, kelulusan dan RFI berkaitan.',ask],
 ['mybim','myBIM','Learning Assistant','Pembantu Pembelajaran','Plan your BIM training and accreditation path.','Rancang latihan dan laluan akreditasi BIM.',learn],
 ['cdcm-gambar','CDCM','Site Inspection','Pemeriksaan Tapak','Review photo evidence and track corrective work.','Semak bukti gambar dan pantau tindakan.',inspect],
 ['cdcm-lewat','CDCM','Delay Early Warning','Amaran Lewat','Review progress gaps against available float.','Semak jurang kemajuan dan kelonggaran masa.',delay],
 ['n3c-kos','N3C','Quick Estimate','Anggaran Kos Pantas','Check a preliminary budget from a short brief.','Semak bajet awal daripada skop ringkas.',cost],
 ['n3c-harga','N3C','Price Monitor','Pemantau Harga','Explore historical rates and remaining exposure.','Lihat sejarah kadar dan kesan pada baki kerja.',prices],
 ['cdsb-penasihat','Portal','Service Finder','Penasihat Produk','Choose a service based on what you need.','Pilih perkhidmatan mengikut keperluan.',finder],
 ['cea-penguatkuasa','CEA','Officer Assistant','Pembantu Penguatkuasa','Review a site and record observations.','Semak tapak dan rekod pemerhatian.',ceaReview],
 ['cea-tapak','CEA','Site Selection Agent','Ejen Pilih Tapak','Compare visit priorities and prepare a shortlist.','Banding keutamaan dan sediakan senarai lawatan.',ceaAgent],
 ['cea-dokumen','CEA','Document Review','Semakan Dokumen','Verify supporting records.','Sahkan rekod sokongan.',ceaDocs],
 ['cea-laporan','CEA','Inspection Report','Laporan Pemeriksaan','Prepare a draft with evidence.','Sediakan draf berserta bukti.',ceaReport],
 ['cea-susulan','CEA','Follow-up','Tindakan Susulan','Assign and verify corrective work.','Tetapkan dan sahkan pembetulan.',ceaTasks]
]
function bq(){
 $('#content').innerHTML=panel(L('Bill of quantities','Senarai kuantiti'),`<div class="split"><div><label>${L('Paste Excel rows or CSV','Tampal baris Excel atau CSV')}<textarea id="csv" rows="7" maxlength="200000"></textarea></label>
 <div class="row"><input id="file" type="file" accept=".csv,.tsv,.txt"><button class="light" id="reset">${L('Load sample','Muat contoh')}</button></div></div>
 <div>${region()}<p>${L('December 2026 · Synthetic rates. Use Item, Unit, Quantity, Rate (RM). First occurrence only per material. Review excluded lines separately.','Disember 2026 · Kadar sintetik. Guna Item, Unit, Quantity, Rate (RM). Hanya baris pertama setiap bahan dikira. Semak baris terkecuali.')}</p>
 <a href="sample.csv" download>↓ ${L('CSV template','Templat CSV')}</a><p><button id="run">${L('Compare rates','Banding kadar')} →</button></p></div></div>`)+'<div id="out" aria-live="polite"></div>'
 const run=()=>{
  try{
   const lines=benchmark($('#csv').value,$('#region').value),ok=lines.filter(x=>!x.reason)
   const sum=f=>ok.reduce((s,x)=>s+f(x),0)
   $('#out').innerHTML=panel(L('Rate comparison','Perbandingan kadar')+' · '+$('#region').value,`<div class="metrics">${metric(L('Included','Dikira'),ok.length+' / '+lines.length)}${ok.length?metric(L('Quoted','Sebutharga'),money(sum(x=>x.qty*x.rate)))+metric(L('Benchmark','Penanda aras'),money(sum(x=>x.qty*x.ref)))+metric(L('Net difference','Beza bersih'),money(sum(x=>x.diff))):''}</div>
   ${table(['Item','Unit','Qty','RM / unit','Ref / unit','Δ %','Δ RM'],lines.map(x=>x.reason?[esc(x.item),esc(x.unit),'—','—','—','—',`<b class="warn">${x.reason}</b>`]:[esc(x.item),esc(x.unit),x.qty,x.rate,x.ref,`<b class="${x.pct>0?'warn':'good'}">${x.pct.toFixed(1)}%</b>`,money(x.diff)]))}
   <p>${L('Positive values are above the sample rate. Confirm specifications with a quantity surveyor.','Nilai positif melebihi kadar contoh. Sahkan spesifikasi dengan juruukur bahan.')}</p>
   <button id="export" class="light">↓ CSV</button>`)
   $('#export').onclick=()=>download([['Item','Unit','Qty','Rate','Reference','Difference RM','Excluded reason','Region','Sample month'],...lines.map(x=>[x.item,x.unit,x.qty,x.rate,x.ref,x.diff,x.reason,$('#region').value,'2026-12'])])
  }catch(e){$('#out').textContent=e.message}
 }
 $('#run').onclick=run
 const csv=$('#csv')
 let pending=0
 csv.oninput=()=>{pending++;$('#out').replaceChildren()}
 $('#region').onchange=run
 const loadRows=async(file)=>{
  const request=++pending
  try{
   const source=file||await fetch('sample.csv')
   if(!file&&!source.ok)throw Error()
   const data=await source.text()
   if(csv.isConnected&&request===pending){csv.value=data;run()}
  }catch{
   if(csv.isConnected&&request===pending)$('#out').textContent=L('Unable to read file. Paste rows instead.','Fail tidak dapat dibaca. Tampal baris.')
  }
 }
 $('#reset').onclick=()=>{$('#file').value='';loadRows()}
 $('#file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  $('#out').replaceChildren()
  if(f.size>200000||!/\.(csv|tsv|txt)$/i.test(f.name)){$('#out').textContent='CSV or TSV · max 200 KB';return}
  await loadRows(f)
 }
 $('#reset').click()
}
function download(rows){
 const csv=rows.map(row=>row.map(v=>{
  const s=String(v??'')
  return '"'+(typeof v==='string'&&/^\s*[=+\-@]/.test(s)?"'":'')+s.replaceAll('"','""')+'"'
 }).join(',')).join('\r\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv'}))
 a.download='CIDB-demo.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function linkRecord(id){return `<button class="light record" data-id="${id}">${id} ↗</button>`}
function bindRecords(){all('.record').forEach(b=>b.onclick=()=>{
 projectQuery=b.dataset.id
 if(route==='cdcm-tanya')ask()
 else location.hash='cdcm-tanya'
})}
const issues=()=>JSON.parse(localStorage.getItem('siteLog2')||'[]')
function ask(){
 $('#content').innerHTML=panel(PROJECT.name,`<form class="row"><input aria-label="Search" id="q" value="${esc(projectQuery)}" maxlength="160"><button>${L('Search','Cari')} →</button></form><div class="row examples">${['S-203','Apa perubahan M-220?','RFI-041','latest drawings level 3','Open RFIs over 7 days','struktur aras 4'].map(linkRecord).join('')}</div>`)+'<div id="out" aria-live="polite"></div>'
 function show(){
  const hits=searchRecords(projectQuery)
  $('#out').innerHTML=hits.length?hits.map(x=>{
   const approved=x.status==='Untuk Pembinaan'
   const related=RFIS.filter(r=>r.drawings.includes(x.no))
   const logged=issues().filter(i=>i.ref.startsWith(x.no))
   return panel(x.no+(x.rev?' · Rev '+x.rev:'')+'　'+x.title,`<div class="row"><span class="pill ${approved||x.status==='Dijawab'?'':'amber'}">${x.status}</span> ${x.date||x.to+' · '+x.days+' '+L('days','hari')}</div>
   ${x.rev?`<p>${x.note||L('No change note on file.','Tiada nota perubahan.')}</p>
   ${approved?'':`<p class="warn">${L('Do not build from this revision.','Jangan guna revisi ini untuk pembinaan.')} ${DRAWINGS.some(d=>d.no===x.no&&d.status==='Untuk Pembinaan')?'':L('No approved revision on file.','Tiada revisi diluluskan.')}</p>`}
   <div class="row">${related.map(r=>linkRecord(r.no)+' '+r.status).join(' ')}${logged.map(i=>`<a href="#cdcm-gambar">${i.id} · ${esc(i.title)}</a>`).join(' ')}</div>`:`<div class="row examples">${x.drawings.map(linkRecord).join('')}</div>`}
   <details><summary>${L('Source record','Rekod sumber')}</summary><p>${x.rev?'Drawing register':'RFI register'} / ${x.no} / ${PROJECT.today} · ${PROJECT.contractor}</p></details>`)
  }).join(''):panel(L('No matching record','Tiada rekod sepadan'),L('Try a drawing ID, RFI number, discipline or floor.','Cuba ID lukisan, nombor RFI, disiplin atau aras.'))
  bindRecords()
 }
 $('form').onsubmit=e=>{e.preventDefault();projectQuery=$('#q').value;show()}
 show()
}
function inspect(){
 $('#content').innerHTML=panel(L('Review evidence','Semak bukti'),`<div class="split"><div><label>${L('Sample case or local photo','Kes contoh atau gambar tempatan')}<select id="case">${opt([...PHOTOS.map(p=>p.file+' · '+p.zone),L('Local photo','Gambar tempatan')])}</select></label>
 <input id="photo" type="file" accept="image/jpeg,image/png,image/webp"><div id="preview"></div><p>${L('Sample findings are scripted. Uploaded images are previewed only. Enter your own observations. Only log text stays in this browser.','Dapatan contoh disediakan. Gambar sendiri untuk pratonton sahaja. Masukkan pemerhatian. Hanya teks log disimpan dalam pelayar ini.')}</p></div><div id="draft"></div></div>`)+'<div id="log"></div>'
 const save=list=>localStorage.setItem('siteLog2',JSON.stringify(list))
 let src='',url=''
 function log(){
  const list=issues()
  $('#log').innerHTML=panel(L('Issue register','Daftar isu')+' · '+list.length,list.map((i,n)=>`<article><strong>${i.id} · ${esc(i.title)}</strong><p>${esc(i.zone)} · ${esc(i.severity)} · ${esc(i.owner)} · ${esc(i.date)} · ${esc(i.ref)}</p><div class="row">${i.closed?`<span class="pill">${L('Closed','Ditutup')}</span> ${esc(i.closed)}`:`<input aria-label="Closure note" maxlength="140" placeholder="${L('Verification note','Nota pengesahan')}"><button data-close="${n}" class="light">${L('Verify & close','Sahkan & tutup')}</button>`}</div></article>`).join('')||L('No issues yet.','Belum ada isu.'))
  all('[data-close]').forEach(b=>b.onclick=()=>{
   const note=b.previousElementSibling
   if(!note.value.trim()){note.required=true;note.value='';note.reportValidity();return}
   list[b.dataset.close].closed=note.value.trim();save(list);log()
  })
 }
 function draft(p){
  const a=p?.ai
  const date=new Date();date.setDate(date.getDate()+(a?.due??1))
  $('#draft').innerHTML=issues().some(x=>x.src===src)?`<p class="warn">${L('Already logged. See register below.','Sudah direkodkan. Lihat daftar di bawah.')}</p>`:`<form>${[[L('Observation','Pemerhatian'),'title',a?.sub],[L('Zone','Zon'),'zone',p?.zone],[L('Owner','Pemilik'),'owner',a?.owner],[L('Reference','Rujukan'),'ref',a?.ref||'—']].map(([l,k,v])=>`<label>${l}<input name="${k}" value="${esc(v)}" maxlength="140" pattern=".*\\S.*" required></label>`).join('')}
  <div class="row"><label>${L('Severity','Tahap')}<select name="severity">${['Tinggi','Sederhana','Rendah'].map(s=>`<option ${s===a?.sev?'selected':''}>${s}</option>`).join('')}</select></label>
  <label>${L('Due','Tarikh akhir')}<input type="date" name="date" value="${date.toLocaleDateString('sv-SE')}" required></label></div>
  <label><input type="checkbox" required> ${L('I reviewed this draft','Saya telah menyemak draf ini')}</label>
  <button>${L('Create issue','Cipta isu')}</button></form>`
  if($('#draft form'))$('#draft form').onsubmit=e=>{
   e.preventDefault();const list=issues()
   if(!list.some(i=>i.src===src)){list.push({...Object.fromEntries(new FormData(e.target)),src,id:'ISU-'+(311+list.length)});save(list)}
   draft(p);log()
  }
 }
 $('#case').onchange=()=>{
  URL.revokeObjectURL(url);$('#photo').value=''
  const p=PHOTOS[$('#case').value]
  $('#draft').replaceChildren()
  $('#preview').innerHTML=p?`<div class="sample" style="background:${p.bg}">${p.icon}</div><p>${p.time} · ${p.by}</p>`:L('Choose a photo above.','Pilih gambar di atas.')
  if(p){src=p.id;draft(p)}
 }
 $('#photo').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  $('#case').value=PHOTOS.length;$('#draft').replaceChildren();URL.revokeObjectURL(url)
  if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>10000000){$('#preview').textContent='JPG, PNG, WebP · max 10 MB';return}
  url=URL.createObjectURL(f);const img=new Image();img.src=url;$('#preview').replaceChildren(img)
  try{
   await img.decode()
   const hash=await crypto.subtle.digest('SHA-256',await f.arrayBuffer())
   if(!img.isConnected)return
   src=Array.from(new Uint8Array(hash)).join('-');draft()
  }catch{if(img.isConnected)$('#preview').textContent='Invalid image'}
 }
 $('#case').onchange();log()
}
function delay(){
 const acts=ACTIVITIES.map((a,i)=>({...variance(a),i})).sort((a,b)=>b.excess-a.excess)
 $('#content').innerHTML=panel(PROJECT.name+' · '+PROJECT.today,`<div class="metrics">${metric(L('Beyond float','Melebihi kelonggaran'),acts.filter(x=>x.excess).length)}${metric(L('Critical gaps','Jurang kritikal'),acts.filter(x=>x.excess&&x.crit).length)}${metric(L('Largest excess','Lebihan tertinggi'),acts[0].excess+' d')}</div>
 <p>${L('Screening only. Progress gap × activity duration minus float, floored at zero. Days are indicative, not a completion forecast.','Saringan sahaja. Jurang kemajuan × tempoh aktiviti ditolak kelonggaran, minimum sifar. Hari indikatif, bukan ramalan siap.')}</p>
 <label><input type="checkbox" id="only"> ${L('Beyond float only','Melebihi kelonggaran sahaja')}</label><div id="grid"></div>`)+'<div id="evidence"></div>'
 function show(i){
  const a=acts.find(x=>x.i===i)
  const refs=[[1],[ ],[],[3],[],[],[],[6]][i]
  $('#evidence').innerHTML=panel(a.name+' · '+L('Review','Semakan'),`<p>${L('Suggested reviewer','Cadangan penyemak')} · ${['Structural lead','Structural lead','Masonry lead','M&E lead','Masonry lead','Site engineer','Procurement','Design lead'][i]}</p>
  ${refs.map(j=>`<article>${DIARY[j].d} · ${DIARY[j].note}</article>`).join('')||L('No linked diary entry. Verify with the activity owner.','Tiada diari berkaitan. Sahkan dengan pemilik aktiviti.')}
  ${i===3?linkRecord('RFI-041'):i===0?linkRecord('S-205'):''}
  <label>${L('What if actual progress reaches','Jika kemajuan mencapai')} <output></output><input id="progress" type="range" min="${a.actual}" max="100" value="${a.actual}"></label>`)
  $('#progress').oninput=()=>{$('output').textContent=$('#progress').value+'% → '+variance({...a,actual:+$('#progress').value}).excess+' d '+L('beyond float','lebihan')}
  $('#progress').oninput();bindRecords()
 }
 $('#only').onchange=()=>{
  $('#grid').innerHTML=table(['Activity','Plan','Actual','Duration','Float','Excess'],acts.filter(a=>!$('#only').checked||a.excess).map(a=>[`<button data-activity="${a.i}" class="light">${a.name} ${a.crit?'• Critical':''} ↘</button>`,a.plan+'%',a.actual+'%',a.dur+' d',a.float+' d',`<b class="${a.excess?'warn':'good'}">${a.excess} d</b>`]))
  all('[data-activity]').forEach(b=>b.onclick=()=>{show(+b.dataset.activity);$('#evidence').scrollIntoView({behavior:'smooth'})})
  show(acts[0].i)
 }
 $('#only').onchange()
}
const external=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`
const site='https://www.cidbdigital.com.my/'
function learn(){
 const levels=['BIM Awareness','BIM Modelling','BIM Coordinator','BIM Manager']
 const disciplines=['Architecture','Structure','Project Quantification','Electrical','Mechanical and Plumbing Systems','Infrastructure (Roads and Highways)']
 const choices=[ [L('Experience','Pengalaman'),L(['New to BIM','Model author','Project coordinator','BIM lead'],['Baru dengan BIM','Pemodel','Penyelaras projek','Ketua BIM'])],
 [L('Discipline','Disiplin'),disciplines],[L('Goal','Matlamat'),L(['Understand BIM','Build models','Coordinate models','Manage BIM delivery'],['Fahami BIM','Bina model','Selaras model','Urus BIM'])]]
 $('#content').innerHTML=`<div class="split">${panel(L('Your learning profile','Profil pembelajaran'),choices.map(([label,list],i)=>`<label>${label}<select id="l${i}">${opt(list,Number(localStorage['learning'+i]??(i===2?2:0)))}</select></label>`).join('')+`<p>${L('Suggested study sequence only. Check current prerequisites, dates and fees with myBIM Centre.','Cadangan sahaja. Semak syarat, tarikh dan yuran dengan myBIM Centre.')}</p>${external(site+'services','CIDB Digital · BIM Accreditation')}`)}<div id="path"></div></div>`
 function plan(){
  const [start,d,end]=all('#content select').map((el,i)=>Number(localStorage['learning'+i]=el.value))
  const notes=[L('Review BIM concepts and contractor workflows.','Ulang kaji konsep BIM dan aliran kerja kontraktor.'),L('Prepare a sample model or take-off.','Sediakan model contoh atau pengiraan kuantiti.'),L('Practise setup, coordination and issue review.','Latih persediaan, koordinasi dan semakan isu.'),L('Draft a BIM execution plan and review responsibilities.','Sediakan pelan pelaksanaan BIM dan semak tanggungjawab.')]
  $('#path').innerHTML=panel(L('Suggested pathway','Laluan cadangan'),`<p>${disciplines[d]} · ${start>end?L('Refresher','Ulang kaji'):levels[end]}</p>`+levels.map((v,i)=>{
   const key='course-'+i+'-'+d
   return i<Math.min(start,end)||i>end?'':`<article><label><input type="checkbox" data-course="${key}" ${localStorage[key]?'checked':''}> ${v} ${i===1?'· '+disciplines[d]:''}</label><p>${notes[i]}</p></article>`
  }).join('')+`<strong id="done"></strong><p>${L('Self-tracked on this device. No credential issued.','Kemajuan peribadi di peranti ini. Tiada sijil dikeluarkan.')}</p>`)
  const count=()=>$('#done').textContent=all('[data-course]:checked').length+' / '+all('[data-course]').length+L(' completed',' selesai')
  all('[data-course]').forEach(c=>c.onchange=()=>{localStorage[c.dataset.course]=c.checked?'1':'';count()});count()
 }
 all('#content select').forEach(s=>s.onchange=plan);plan()
}
function cost(){
 $('#content').innerHTML=panel(L('Describe one building','Nyatakan satu bangunan'),`<form><input id="brief" aria-label="Scope" value="warehouse 5000 sqft Penang" maxlength="160"><p>${L('Use total floor area in m² or sqft. For dimensions in feet specify floors.','Guna keluasan keseluruhan dalam m² atau sqft. Bagi dimensi kaki nyatakan tingkat.')}</p>
 <details><summary>${L('Supported types and locations','Jenis dan lokasi disokong')}</summary><p>Terrace, bungalow, shop / office, warehouse, school · ${Object.keys(STATES).join(', ')}</p></details>
 <button>${L('Check inputs','Semak input')}</button></form>`)+'<div id="out" aria-live="polite"></div>'
 $('#brief').oninput=()=>$('#out').replaceChildren()
 $('form').onsubmit=e=>{
  e.preventDefault()
  const p=scope($('#brief').value)
  if(!p){$('#out').innerHTML=panel(L('Please clarify','Sila jelaskan'),L('Use one supported type, region and valid area. No estimate calculated.','Guna satu jenis, negeri dan keluasan sah. Tiada anggaran dikira.'));return}
  $('#out').innerHTML=panel(L('Confirm assumptions','Sahkan andaian'),`<h3>${BTYPES[p.type].label} · ${p.region} · ${p.area} m²</h3><p>${L('December 2026 sample rates. Concept study only. Excludes land, professional fees, taxes and contingencies.','Kadar contoh Disember 2026. Kajian awal sahaja. Tidak termasuk tanah, yuran profesional, cukai dan kontingensi.')}</p><button id="confirm">${L('Confirm & estimate','Sahkan & anggar')}</button><div id="total"></div>`)
  $('#confirm').onclick=()=>{
   const {rows,core,total}=estimate(p)
   $('#total').innerHTML=metric(L('Illustrative total','Jumlah contoh'),money(total))+table(['Item','Unit','Qty','Rate','RM'],rows)+`<p>${L('Other work allowance','Peruntukan kerja lain')} (${round(BTYPES[p.type].other-1)} × ${money(core)}) · ${money(total-core)}</p><p>${L('Obtain a quantity surveyor review before budgeting.','Dapatkan semakan juruukur bahan sebelum membajet.')}</p>`
  }
 }
}
function prices(){
 $('#content').innerHTML=panel(L('Monthly sample series','Siri contoh bulanan'),`<div class="row"><label>${L('Material','Bahan')}<select id="mat">${opt(MATERIALS.map(m=>m.name))}</select></label><label>${L('Remaining quantity','Baki kuantiti')}<input type="number" id="quantity" value="100" min="0" max="10000000"></label></div><div id="series"></div>`)
 const update=()=>{
  const {data,unit}=MATERIALS[$('#mat').value],last=data.at(-1),diff=last-data.at(-2)
  const min=Math.min(...data),max=Math.max(...data),q=$('#quantity').valueAsNumber
  $('#series').innerHTML=`<div class="metrics">${metric('2026-12 · '+unit,last)}${metric('Δ vs 2026-11',money(diff))}${metric(L('Exposure','Kesan kos'),q>=0&&q<=1e7?money(q*diff):'—')}</div>
  <svg viewBox="0 0 700 145" width="100%" role="img" aria-label="24 monthly prices"><polyline points="${data.map((v,i)=>[12+i*29,125-110*(v-min)/(max-min)].join(',')).join(' ')}" stroke="#00877f" stroke-width="3" fill="none"/>${data.map((v,i)=>`<circle cx="${12+i*29}" cy="${125-110*(v-min)/(max-min)}" r="4" fill="#006560"><title>${MONTHS[i]} · ${v}</title></circle>`).join('')}</svg>
  <div class="row"><small>Jan 2025</small><small style="margin-left:auto">Dec 2026</small></div><p>${L('Illustrative national series, separate from the regional BQ fixture. Exposure = monthly rate change × quantity.','Siri nasional contoh berasingan daripada kadar BQ negeri. Kesan = perubahan kadar bulanan × kuantiti.')}</p><details><summary>24 ${L('months','bulan')}</summary>${table(['Month',unit],data.map((v,i)=>[MONTHS[i],v]))}</details>`
 }
 $('#mat').onchange=$('#quantity').oninput=update;update()
}
function finder(){
 const items=[
 ['CDCM','Manage drawings and site work','Urus lukisan dan tapak','https://cdcm.com.my/','#cdcm'],
 ['N3C','Compare costs','Banding kos','https://n3c.cidb.gov.my/products','#n3c'],
 ['myBIM Centre','Find BIM training and accreditation','Cari latihan dan akreditasi BIM',site+'services','#mybim'],
 ['myDigital Kontraktor','Find opportunities and suppliers','Cari peluang dan pembekal','https://www.mydigitalkontraktor.com.my/'],
 ['NBeS','Submit BIM plans','Hantar pelan BIM','https://www.nbes.gov.my/'],
 ['myBIM Library','Find BIM objects','Cari objek BIM'],['myBIM Portal','Find BIM resources','Cari sumber BIM'],
 ['SHASSIC','Assess site safety','Nilai keselamatan tapak'],['QLASSIC','Review workmanship','Nilai mutu kerja'],
 ['MyCREST','Assess sustainability','Nilai kelestarian'],['IBS Score Smart Calculator','Calculate IBS score','Kira skor IBS'],
 ['IBS Portal','Learn about IBS','Pelajari IBS'],['NeTI','Explore e-tendering','Teroka e-tender'],
 ['IDEAL','Explore industry analytics','Teroka analitik industri'],['1BINA.my','Explore business networks','Teroka rangkaian perniagaan'],
 ['i-Book','Find publications','Cari penerbitan'],['sisMAS','SPAN complaints','Aduan SPAN'],['XpresFix','Find XpresFix','Cari XpresFix'],
 ['DRC','Disaster recovery','Pemulihan bencana'],['CEA','Construction enforcement and site selection','Penguatkuasaan pembinaan dan pemilihan tapak',site+'solutions','#cea-login'],
 ...[['BIM Consulting','Perundingan BIM'],['BIM Guide','Panduan BIM'],['Project Costing Training','Latihan Kos Projek'],['Software License','Lesen Perisian'],['myBIM facility rental','Sewa kemudahan myBIM']].map(([a,b])=>['CIDB Digital',a,b,site+'services'])
 ]
 $('#content').innerHTML=panel(L('What do you want to do?','Apakah keperluan anda?'),`<div class="row"><label>${L('Your role','Peranan anda')}<select id="role">${opt(L(['Everyone','Contractor','Designer / consultant','Developer','Trainee','Agency'],['Semua','Kontraktor','Perunding','Pemaju','Pelatih','Agensi']))}</select></label>
 <label>${L('Your goal','Matlamat')}<select id="goal">${opt(L(['All services','Learn BIM','Estimate or buy','Manage construction','Submit plans','Assess quality or sustainability','Find opportunities'],['Semua perkhidmatan','Belajar BIM','Anggaran atau belian','Urus pembinaan','Hantar pelan','Nilai mutu atau kelestarian','Cari peluang']))}</select></label></div><input type="search" id="find" aria-label="Search services" placeholder="BIM, kos, tender…"><div id="matches"></div>`)
 const byRole=[[],[3,0,1,2],[4,0,5,2],[0,3,1,8],[2,6,5,21],[4,13,7,8]]
 const goals=[[],[2,5,6,20,21,22,23,24],[1,3,22],[0,7,8,11],[4,21],[8,9,7,10,11],[3,12,14]]
 $('#role').onchange=$('#goal').onchange=$('#find').oninput=()=>{
  const priority=byRole[$('#role').value],matches=goals[$('#goal').value]
  const order=[...new Set([...priority,...items.keys()])].filter(i=>!matches.length||matches.includes(i))
  const ranked=order.map(i=>items[i])
  $('#matches').innerHTML=ranked.filter(r=>r.slice(0,3).join(' ').toLowerCase().includes($('#find').value.trim().toLowerCase())).map(([name,en,ms,url,local])=>`<article class="row"><div><b>${L(en,ms)}</b>${priority.some(i=>items[i][1]===en)?' · '+L('Suggested for your role','Disyorkan untuk peranan anda'):''}<br>${name}</div><span style="margin-left:auto">${local?`<a href="${local}">Demo →</a>　`:''}${external(url||site+'solutions',url?L('Official site','Laman rasmi'):L('Catalogue','Katalog'))}</span></article>`).join('')||L('No match. Try another keyword.','Tiada padanan. Cuba kata kunci lain.')
 }
 $('#find').oninput()
}
addEventListener('hashchange',render);render()
