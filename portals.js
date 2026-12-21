// Portal layouts adapted from the original cidbbespoke shells.
const APP=document.querySelector('#app')

// CEA demo. Imported records and image previews stay in this tab.
const cea={index:0,custom:null,notes:{},images:{},district:'',limit:5,ran:false,visits:new Set()}
const ceaSites=()=>cea.custom||SITES
const currentSite=()=>ceaSites()[cea.index]
const ceaDate=()=>new Date().toLocaleDateString('sv-SE')
function ceaFile(){
 const id=currentSite().id
 return cea.notes[id]??=cea.custom?{}:JSON.parse(localStorage.getItem('cea-demo-'+id)||'{}')
}
function ceaSave(){
 if(!cea.custom)localStorage.setItem('cea-demo-'+currentSite().id,JSON.stringify(ceaFile()))
}
function ceaPortal(tool){
 setTheme('th-cea')
 document.title='CEA · '+(tool?titleOf(tool):'CIDB Digital')
 if(!tool||!sessionStorage.ceaDemo){
  mount(`<div class="cdsb-bg"><div class="cea-login"><form class="cea-card">
   <img src="assets/cdsb-logo.png" alt="CIDB Digital"><h2>CIDB Enforcement App</h2>
   <div class="sub">${L('Site officer sign-in','Log masuk pegawai penguatkuasa')}</div>
   <label>${L('Officer ID','ID Pegawai')}<input readonly value="PGW-SEL-0142"></label>
   <label>${L('Demo access','Akses demonstrasi')}<input readonly value="••••••••"></label>
   <button class="btn-cdsb" id="enterCEA">${L('Enter demo','Log masuk demo')} →</button>
   <p class="alt">${L('Simulation only. No real credentials required.','Simulasi sahaja. Tidak perlu kata laluan sebenar.')}</p>${language()}
  </form></div></div>`)
  $('.cea-card').onsubmit=e=>{e.preventDefault();sessionStorage.ceaDemo='1';if(tool)render();else location.hash='cea-penguatkuasa'}
  return
 }
 mount(`<div class="cdsb-bg" style="min-height:100vh">
 <header class="cea-top"><div class="l"><img src="assets/cdsb-logo.png" alt="CIDB Digital"><div><b>CEA · ${L('Officer Console','Konsol Penguatkuasa')}</b><small>CIDB Enforcement App</small></div></div>
 <div class="l">${language()}<button id="logout">${L('Exit demo','Log keluar')}</button><span class="avatar">PG</span></div></header>
 <nav class="cea-tabs">${navTools('CEA')}</nav>
 <div class="mod-wrap">${intro(tool)}<div id="content"><div class="cea-source">${cea.custom?L('Imported CSV · Unverified · Tab only','CSV import · Belum disahkan · Tab ini sahaja'):L('Sample register · Synthetic data · Local browser storage','Daftar contoh · Data sintetik · Simpanan pelayar setempat')} · ${ceaDate()} · PGW-SEL-0142</div>
 ${tool[0]==='cea-tapak'?'':`<label>${L('Selected site','Tapak dipilih')}<select id="sitePick">${opt(ceaSites().map(s=>s.id+' · '+s.loc+' · '+s.name),cea.index)}</select></label>`}
 <div id="ceaWork"></div></div></div></div>`)
 if($('#sitePick'))$('#sitePick').onchange=e=>{cea.index=+e.target.value;render()}
 $('#logout').onclick=()=>{sessionStorage.removeItem('ceaDemo');resetCea(null);location.hash='cea-login'}
 tool[6]()
}
function resetCea(custom){
 Object.values(cea.images).forEach(img=>URL.revokeObjectURL(img.url))
 Object.assign(cea,{index:0,custom,notes:{},images:{},ran:false,district:'',visits:new Set()})
}
function ceaChecks(s){
 const reg=cea.custom?s.registration:REGISTRY[s.reg]
 const limit=reg&&GRADE_LIMIT[reg.grade]
 return [
 [L('Contractor register','Daftar kontraktor'),s.reg,reg?reg.co:L('No matching record','Rekod tidak ditemui'),!reg],
 [L('Registration expiry','Tarikh tamat'),reg?.expiry||'—',!reg?'—':reg.expiry<ceaDate()?L('Expired date','Tarikh telah luput'):L('Within date','Dalam tempoh'),!reg||reg.expiry<ceaDate()],
 [L('Grade limit (demo)','Had gred (contoh)'),(reg?.grade||'—')+' · '+money(s.value),!reg?'—':limit===Infinity?L('No sample ceiling','Tiada had contoh'):money(limit),!reg||s.value>limit],
 [L('Project declaration','Pengisytiharan projek'),'PPP',s.ppp?L('Record found','Rekod ditemui'):L('Record unavailable','Rekod tiada'),!s.ppp],
 ['CIDB Pass',s.pass+' / '+s.workers,(s.workers-s.pass)+L(' scans outstanding',' imbasan belum dipadankan'),s.workers!==s.pass]
 ]
}
function ceaReview(){
 const s=currentSite(),r=ceaFile(),checks=ceaChecks(s)
 $('#ceaWork').innerHTML=panel(esc(s.boardCo),`<p>${esc(s.district)} · ${esc(s.loc)} · ${esc(s.name)}</p>
 <div class="metrics">${metric(L('Project value','Nilai projek'),money(s.value))}${metric('CIDB Pass',s.pass+' / '+s.workers)}${metric(L('Review flags','Perlu semakan'),checks.filter(x=>x[3]).length)}</div>
 ${table([L('Check','Semakan'),L('Reference','Rujukan'),L('Record','Rekod'),L('Review','Status')],checks.map(([a,b,c,flag])=>[a,esc(b),esc(c),`<span class="pill ${flag?'amber':''}">${flag?L('Verify','Sahkan'):L('Matched','Sepadan')}</span>`]))}
 <p>${L('Missing records or scans are not proof of a breach. Verify against the source.','Ketiadaan rekod atau imbasan bukan bukti kesalahan. Sahkan dengan sumber asal.')}</p>
 <div class="row"><a href="#cea-dokumen">${L('Review documents','Semak dokumen')} →</a><a href="#cea-susulan">${L('Follow-up','Tindakan susulan')} →</a></div>`)+
 panel(L('Site observations','Pemerhatian tapak'),`<textarea id="officerNote" maxlength="2400" rows="4" placeholder="${L('Record observations','Catat pemerhatian')}">${esc(r.note)}</textarea>
 <label>${L('Photo for this tab only','Gambar untuk tab ini sahaja')}<input id="evidenceFile" type="file" accept="image/png,image/jpeg,image/webp"></label><div id="ceaImage"></div>
 <a href="#cea-laporan">${L('Prepare report','Sediakan laporan')} →</a>`)
 $('#officerNote').oninput=e=>{r.note=e.target.value;ceaSave()}
 function preview(){
  const img=cea.images[s.id]
  $('#ceaImage').innerHTML=img?`<img class="cea-img" src="${img.url}" alt="Bukti"><button id="removeImage" class="light">${L('Remove photo','Buang gambar')}</button>`:''
  if(img)$('#removeImage').onclick=()=>{URL.revokeObjectURL(img.url);delete cea.images[s.id];$('#evidenceFile').value='';preview()}
 }
 $('#evidenceFile').onchange=async e=>{
  const file=e.target.files[0];if(!file)return
  const img=new Image(),url=URL.createObjectURL(file)
  try{
   if(file.size>10000000||!/^image\/(png|jpeg|webp)$/.test(file.type))throw Error()
   img.src=url;await img.decode()
   if(!e.target.isConnected){URL.revokeObjectURL(url);return}
   if(cea.images[s.id])URL.revokeObjectURL(cea.images[s.id].url)
   cea.images[s.id]={url,name:file.name};preview()
  }catch{URL.revokeObjectURL(url);if(e.target.isConnected){preview();$('#ceaImage').append(' JPG / PNG / WebP · max 10 MB')}}
 }
 preview()
}
const ceaDocNames=()=>[L('Registration certificate','Sijil pendaftaran'),L('Award letter and grade','Surat tawaran dan gred'),L('Declaration receipt','Resit pengisytiharan'),L('Pass scan log','Log imbasan pas')]
const ceaStates=()=>L(['Pending','Verified','Incomplete','Expired','Inconsistent'],['Belum disemak','Disahkan','Tidak lengkap','Tamat tempoh','Tidak sepadan'])
function ceaDocs(){
 const r=ceaFile(),checks=ceaChecks(currentSite())
 r.docs??=[]
 $('#ceaWork').innerHTML=panel(L('Officer verification','Pengesahan pegawai'),ceaDocNames().map((name,i)=>{
  const check=checks[i+1],doc=r.docs[i]??={}
  return `<article><b>${name}</b><p>${esc(check[1])} · ${esc(check[2])} ${check[3]?' · '+L('Verify','Sila semak'):''}</p>
  <div class="row"><select aria-label="${name}" data-status="${i}">${opt(ceaStates(),doc.status)}</select>
  <input data-ref="${i}" value="${esc(doc.ref)}" placeholder="${L('Reference or note','Rujukan atau catatan')}" maxlength="160"></div></article>`
 }).join('')+`<p>${L('Changes are saved locally. Source records remain unchanged.','Perubahan disimpan secara tempatan. Rekod asal kekal.')}</p><a href="#cea-laporan">${L('Prepare report','Sediakan laporan')} →</a>`)
 all('[data-status]').forEach(el=>el.onchange=()=>{r.docs[el.dataset.status].status=+el.value;ceaSave()})
 all('[data-ref]').forEach(el=>el.oninput=()=>{r.docs[el.dataset.ref].ref=el.value;ceaSave()})
}
function ceaTasks(){
 const r=ceaFile();r.tasks??=[]
 $('#ceaWork').innerHTML=panel(L('New follow-up','Tindakan baharu'),`<form id="addTask">
 <label>${L('Action','Tindakan')}<input name="action" required maxlength="240" pattern=".*\\S.*"></label>
 <div class="row"><label>${L('Owner','Pemilik')}<input name="owner" required maxlength="80" pattern=".*\\S.*"></label>
 <label>${L('Due date','Tarikh akhir')}<input type="date" name="due" required></label></div>
 <button>${L('Add action','Tambah tindakan')}</button></form>`)+panel(L('Action register','Daftar tindakan'),r.tasks.map((t,i)=>`<article><b>${esc(t.action)}</b><p>${esc(t.owner)} · ${esc(t.due)}</p>
 ${t.closed?`<span class="pill">${L('Closed','Ditutup')} · ${esc(t.closed)}</span> ${esc(t.note)}`:
 `<span class="pill amber">${t.due<ceaDate()?L('Overdue','Lewat'):L('Open','Terbuka')}</span><form class="row" data-task="${i}"><input required pattern=".*\\S.*" maxlength="240" placeholder="${L('Verification note','Catatan pengesahan')}"><button>${L('Verify and close','Sahkan dan tutup')}</button></form>`}</article>`).join('')||L('No actions.','Belum ada tindakan.'))
 $('#addTask').onsubmit=e=>{e.preventDefault();r.tasks.push(Object.fromEntries(new FormData(e.target)));ceaSave();ceaTasks()}
 all('[data-task]').forEach(form=>form.onsubmit=e=>{e.preventDefault();Object.assign(r.tasks[form.dataset.task],{closed:ceaDate(),note:form.querySelector('input').value});ceaSave();ceaTasks()})
}
function ceaReport(){
 const s=currentSite(),r=ceaFile(),img=cea.images[s.id]
 const lines=[L('DRAFT · CEA inspection','DRAF · Pemeriksaan CEA')+' · '+ceaDate()+' · PGW-SEL-0142',cea.custom?L('Unverified CSV','CSV belum disahkan'):L('Synthetic data','Data sintetik'),
 [s.id,s.name,s.loc,s.district].join(' · '),s.boardCo,'',
 ...ceaChecks(s).map(([a,b,c,flag])=>[a,b,c,flag?L('Verify','Sahkan'):L('Matched','Sepadan')].join(' · ')),
 '',L('Documents','Dokumen'),...ceaDocNames().map((name,i)=>[name,ceaStates()[r.docs?.[i]?.status||0],r.docs?.[i]?.ref||''].join(' · ')),
 '',L('Observations','Pemerhatian'),r.note||'—',img?.name||'',L('Follow-up','Tindakan susulan'),
 ...(r.tasks?.length?r.tasks.map(t=>[t.action,t.owner,t.due,t.closed||L('Open','Terbuka'),t.note||''].join(' · ')):['—']),
 '',r.summary||'',L('Officer review required. No decision issued.','Perlu semakan pegawai. Tiada keputusan dikeluarkan.')]
 $('#ceaWork').innerHTML=panel(L('Draft for review','Draf untuk semakan'),`<pre id="reportText">${esc(lines.join('\n'))}</pre>
 ${img?`<img class="cea-img" src="${img.url}" alt="Bukti">`:''}
 <form id="reportEdit"><label>${L('Officer remarks','Ulasan pegawai')}<textarea maxlength="2000">${esc(r.summary)}</textarea></label></form>
 <div class="row"><button id="printCEA">${L('Print / Save PDF','Cetak / Simpan PDF')}</button><button class="light" id="reportCSV">↓ CSV</button></div>`)
 $('#reportEdit textarea').oninput=e=>{r.summary=e.target.value;lines[lines.length-2]=r.summary;$('#reportText').textContent=lines.join('\n');ceaSave()}
 $('#printCEA').onclick=()=>window.print()
 $('#reportCSV').onclick=()=>download(lines.map(x=>[s.id,x]))
}

const ceaColumns='id,name,loc,district,reg,boardCo,value,ppp,workers,pass,lastDays,complaints,accidents,grade,expiry'.split(',')
function importSites(text){
 const [header,...rows]=rowsOf(text)
 if(header.join(',')!==ceaColumns.join(',')||!rows.length)throw Error(L('Use the template columns.','Gunakan lajur templat.'))
 const ids=new Set()
 return rows.map((row,i)=>{
  const bad=()=>{throw Error(L('Check row ','Semak baris ')+(i+2))}
  if(row.length!==ceaColumns.length||row.slice(0,13).some(v=>!v||v.length>160))bad()
  const s=Object.fromEntries(ceaColumns.map((k,j)=>[k,row[j]]))
  if(!/^[A-Za-z0-9][A-Za-z0-9_-]{0,31}$/.test(s.id)||ids.has(s.id)||!/^[01]$/.test(s.ppp))bad()
  ids.add(s.id);s.ppp=s.ppp==='1'
  for(const k of ['workers','pass','lastDays','complaints','accidents','value']){
   s[k]=numeric(s[k])
   if(!(s[k]>=0&&s[k]<1e13)||k!=='value'&&!Number.isSafeInteger(s[k]))bad()
  }
  if(s.workers<1||s.pass>s.workers||s.value<=0)bad()
  if(s.grade||s.expiry){
   if(!Object.hasOwn(GRADE_LIMIT,s.grade)||!/^\d{4}-\d\d-\d\d$/.test(s.expiry)||!Number.isFinite(Date.parse(s.expiry))||new Date(s.expiry).toISOString().slice(0,10)!==s.expiry)bad()
   s.registration={grade:s.grade,expiry:s.expiry,co:s.boardCo}
  }
  return s
 })
}
function priority(s){
 const [,expiry,grade,ppp]=ceaChecks(s),points=[]
 const add=(n,reason)=>{if(n)points.push([n,reason])}
 add(Math.min(20,Math.floor(s.lastDays/30)),!cea.custom&&s.lastDays===999?L('No previous inspection in sample','Tiada pemeriksaan terdahulu dalam contoh'):s.lastDays+L(' days since visit',' hari sejak lawatan'))
 if(expiry[1]==='—')add(10,L('Registry lookup needed','Perlu semakan daftar'))
 else{
  if(expiry[3])add(15,L('Expired date','Tarikh luput'))
  if(grade[3])add(15,L('Review grade','Semak gred'))
 }
 if(ppp[3])add(10,L('Check declaration','Semak pengisytiharan'))
 add(Math.round(20*(1-s.pass/s.workers)),L('Unmatched scans','Imbasan belum dipadankan'))
 add(Math.min(10,s.complaints*2),s.complaints+L(' complaints to verify',' aduan untuk disahkan'))
 add(Math.min(10,s.accidents*5),s.accidents+L(' incidents',' insiden'))
 return {s,points,score:points.reduce((sum,x)=>sum+x[0],0)}
}
function ceaAgent(){
 const allSites=ceaSites(),districts=['',...new Set(allSites.map(s=>s.district))]
 $('#ceaWork').innerHTML=panel(L('Visit planning','Pelan lawatan'),`<div class="row">
 <label>${L('District','Daerah')}<select id="zone">${opt(districts.map(x=>x||L('All districts','Semua daerah')),districts.indexOf(cea.district))}</select></label>
 <label>${L('Visit capacity','Kapasiti lawatan')}<input type="number" id="capacity" min="1" max="50" value="${cea.limit}"></label>
 <button id="runAgent">✦ ${L('Run agent','Jalankan ejen')}</button></div>
 <p>${L('Illustrative priority points, not a probability or finding. Officers choose the final list.','Mata keutamaan contoh, bukan kebarangkalian atau keputusan kesalahan. Pegawai memilih senarai akhir.')}</p>
 <details><summary>${L('How points work','Cara mata dikira')}</summary>
 <p>${L('One point per 30 days since inspection (max 20). Registry unavailable 10, otherwise expiry and grade flags 15 each. Missing declaration 10. Unmatched scan proportion × 20 rounded. Complaints × 2 and incidents × 5, each capped at 10. Ties use site ID.','Satu mata setiap 30 hari sejak pemeriksaan (maksimum 20). Daftar tiada 10, jika ada, tarikh luput dan isu gred masing-masing 15. Tiada rekod pengisytiharan 10. Nisbah imbasan belum dipadankan × 20 dibundarkan. Aduan × 2 dan insiden × 5, maksimum 10 setiap kategori. Jika seri, ikut ID tapak.')}</p></details>
 <details id="importPanel"><summary>${L('Import site CSV','Import CSV tapak')}</summary>
 <p>${L('Use authorised, anonymised records only. Grade and expiry must both be present or both empty. 1 = PPP recorded, 0 = unknown. Replacing data clears this tab’s temporary records.','Gunakan rekod tanpa identiti peribadi yang dibenarkan sahaja. Isi gred dan tarikh luput bersama atau kosongkan kedua-duanya. 1 = PPP direkodkan, 0 = belum diketahui. Menukar data memadam rekod sementara tab ini.')}</p>
 <button class="light" id="template">↓ ${L('CSV template','Templat CSV')}</button>
 <input id="importCEA" type="file" accept=".csv"><output id="csvMessage"></output>
 ${cea.custom?`<button id="resetCEA">${L('Restore samples','Kembali ke data contoh')}</button>`:''}</details>`)+
 '<div id="resultsCEA"></div><div id="visitPlan"></div>'
 const sites=allSites.filter(s=>!cea.district||s.district===cea.district)
 const ranked=sites.map(priority)
 if(cea.ran)ranked.sort((a,b)=>b.score-a.score||a.s.id.localeCompare(b.s.id))
 const top=ranked.slice(0,cea.limit)
 $('#resultsCEA').innerHTML=(cea.ran&&top.length?aiCardHtml(L('Agent result','Hasil ejen'),top.length+' '+L('sites picked','tapak dipilih'),
  L(`Visit first: ${top[0].s.name}`,`Lawat dahulu: ${top[0].s.name}`)+` · ${top[0].score} ${L('points','mata')}`,
  `<ol class="ai-list">${top.slice(0,3).map(({s,score,points})=>`<li><b>${esc(s.id)} · ${esc(s.loc)}</b> · ${score} ${L('points','mata')}<br><small>${points.slice(0,2).map(p=>esc(p[1])).join(' · ')}</small></li>`).join('')}</ol><p>${L('The officer still makes the final list.','Pegawai tetap pilih senarai akhir.')}</p>`,
  [...new Set(top.map(x=>x.s.district))]):'')+panel(L('Sites','Tapak')+' · '+sites.length,`
 ${cea.ran?`<div class="metrics">${metric(L('Recommended','Cadangan'),top.length)}${metric(L('Districts','Daerah'),new Set(top.map(x=>x.s.district)).size)}</div>
 <button id="usePlan">${L('Use recommended list','Guna senarai cadangan')}</button>`:''}
 ${ranked.map(({s,score,points},i)=>`<article class="visit"><div class="row">
 <label><input type="checkbox" data-visit="${esc(s.id)}" ${cea.visits.has(s.id)?'checked':''}> ${esc(s.id)} · ${esc(s.name)}</label>
 ${cea.ran?`<span class="pill ${i<cea.limit?'amber':''}">${i<cea.limit?L('Suggested · ','Cadangan · '):''}${score} ${L('points','mata')}</span>`:''}
 <button class="light" data-open="${allSites.indexOf(s)}">${L('Review','Semak')} →</button></div>
 <small>${esc(s.loc)} · ${esc(s.district)} · ${money(s.value)}</small>
 ${cea.ran?`<p>${points.map(([n,reason])=>reason+' +'+n).join(' · ')||'—'}</p>`:''}</article>`).join('')}`)
 function plan(){
  const selected=[...cea.visits].map(id=>allSites.find(s=>s.id===id)).filter(Boolean).sort((a,b)=>a.district.localeCompare(b.district))
  $('#visitPlan').innerHTML=panel(L('Manual shortlist by district','Senarai pilihan mengikut daerah')+' · '+selected.length+' / '+cea.limit,
   selected.map(s=>`<p>${esc(s.district)} · ${esc(s.id)} · ${esc(s.loc)} · ${esc(s.name)}</p>`).join('')+
   `<p id="limitMessage" role="status"></p>${selected.length?`<button id="saveVisits">↓ CSV</button> <button class="light" id="clearVisits">${L('Clear list','Kosongkan senarai')}</button>`:L('Select sites above.','Pilih tapak di atas.')}`)
  if(selected.length){
   if(selected.length>cea.limit){
    $('#saveVisits').disabled=true
    $('#limitMessage').textContent=L('Remove sites or increase capacity to export.','Kurangkan tapak atau tambah kapasiti sebelum eksport.')
   }
   $('#saveVisits').onclick=()=>download([['ID','District','Location','Site','Source'],...selected.map(s=>[s.id,s.district,s.loc,s.name,cea.custom?'CSV':'DEMO'])])
   $('#clearVisits').onclick=()=>{cea.visits.clear();ceaAgent()}
  }
 }
 plan()
 function recalc(run){
  if(!$('#capacity').reportValidity()||!$('#capacity').value)return
  cea.limit=+$('#capacity').value;cea.district=districts[$('#zone').value];cea.ran=run
  ceaAgent()
 }
 $('#capacity').required=true
 $('#capacity').oninput=()=>{
  if($('#capacity').checkValidity())cea.limit=+$('#capacity').value
  const use=$('#usePlan')
  if(use)use.disabled=true
  plan()
  if(!$('#capacity').checkValidity()&&$('#saveVisits'))$('#saveVisits').disabled=true
 }
 $('#zone').onchange=()=>recalc(false)
 if(sessionStorage.ceaAuto){sessionStorage.removeItem('ceaAuto');if(!cea.ran)setTimeout(()=>$('#runAgent')?.click(),400)}
 $('#runAgent').onclick=()=>{
  if(!$('#capacity').reportValidity()||!$('#capacity').value)return
  const d=districts[$('#zone').value], n=allSites.filter(s=>!d||s.district===d).length
  aiRun($('#resultsCEA'),L('Agent is planning site visits...','Ejen sedang merancang lawatan tapak...'),[
   [L('Pull site list','Tarik senarai tapak'),'IDEAL',`${n} ${L('sites','tapak')} · ${d||L('All districts','Semua daerah')}`],
   [L('Check registry and PPP','Semak daftar dan PPP'),L('Registry API','API daftar'),L('Grade, expiry, declaration','Gred, luput, pengisytiharan')],
   [L('Check complaints and incidents','Semak aduan dan insiden'),L('Records','Rekod'),L('Complaints, accidents, CIDB Pass','Aduan, kemalangan, CIDB Pass')],
   [L('Score risk per site','Kira skor risiko setiap tapak'),'Bedrock Agent',L('7 factors','7 faktor')],
   [L('Pick top sites for the day','Pilih tapak utama hari ini'),'Bedrock Agent',`${$('#capacity').value} ${L('visits','lawatan')}`]],
   ()=>{recalc(true);if($('#usePlan'))$('#resultsCEA').scrollIntoView()})
 }
 if(cea.ran)$('#usePlan').onclick=()=>{cea.visits=new Set(top.map(x=>x.s.id));ceaAgent();$('#visitPlan').scrollIntoView()}
 all('[data-visit]').forEach(c=>c.onchange=()=>{
  if(c.checked&&cea.visits.size>=cea.limit){c.checked=false;$('#limitMessage').textContent=L('Capacity reached.','Kapasiti penuh.');$('#limitMessage').scrollIntoView();return}
  if(c.checked)cea.visits.add(c.dataset.visit);else cea.visits.delete(c.dataset.visit)
  plan()
 })
 all('[data-open]').forEach(b=>b.onclick=()=>{cea.index=+b.dataset.open;location.hash='cea-penguatkuasa'})
 $('#template').onclick=()=>download([ceaColumns,...SITES.map(s=>ceaColumns.map(k=>k==='ppp'?Number(s.ppp):s[k]??REGISTRY[s.reg]?.[k]??''))])
 if($('#resetCEA'))$('#resetCEA').onclick=()=>{resetCea(null);render()}
 $('#importCEA').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  try{
   if(f.size>500000)throw Error('Max 500 KB')
   const sites=importSites(await f.text())
   if(!e.target.isConnected)return
   resetCea(sites);render()
  }catch(err){if(e.target.isConnected)$('#csvMessage').textContent=err.message}
 }
}

function setTheme(cls){document.body.className=cls}
function mount(html,fn){
 APP.innerHTML=html
 if(fn)fn()
}
const language=()=>`<button id="lang" class="cdsb-lang" type="button" aria-label="Change language">${bm?'BM | EN':'EN | BM'}</button>`
const titleOf=t=>t[bm?3:2], descOf=t=>t[bm?5:4]
const groupTools=g=>tools.filter(t=>t[1]===g)
const cards=g=>groupTools(g).map(t=>`<a class="feat" href="#${t[0]}"><span class="ic">${icon(tools.indexOf(t))}</span><b>${titleOf(t)}</b><span>${descOf(t)}</span><span class="go">${L('Try demo','Cuba demo')} →</span></a>`).join('')
const navTools=g=>groupTools(g).map(t=>`<a href="#${t[0]}" class="${route===t[0]?'on':''}">${titleOf(t)}</a>`).join('')
const notice=()=>L('Local prototype · Synthetic data · Rule-based assistance','Prototaip tempatan · Data sintetik · Bantuan berasaskan peraturan')
const footer=()=>`<footer class="cdsb-foot"><a href="#cdsb"><img src="assets/cdsb-logo.png" alt="CIDB Digital"></a><span>${notice()}</span></footer>`
const cdsbNav = (on = 'home') => `
  <header class="cdsb-nav">
    <a class="cdsb-logo" href="#cdsb"><img src="assets/cdsb-logo.png" alt="CIDB Digital"><span><small>formerly known as CIDB E-Construct Services Sdn. Bhd.</small></span></a>
    <nav class="cdsb-menu">
      <a href="#cdsb" class="${on==='home'?'on':''}">${L('Home','Utama')}</a>
      ${external(site+'journey',L('About Us','Tentang Kami'))}
      <a href="#cdsb-services" class="${on==='services'?'on':''}">${L('Services','Perkhidmatan')}</a>
      <a href="#cdsb-sol">${L('Solutions','Penyelesaian')}</a>
      ${external(site+'news',L('Bulletin','Buletin'))}
      <a href="#cdsb-ai" class="ai-tab ${on==='ai'?'on':''}">✦ AI</a>
      ${language()}
    </nav>
  </header>`;
function cdsbHome(scrollTo) {
  setTheme('th-cdsb');
  const sol = (b, s, href, ai) => `<a class="sol" href="${href || site+'solutions'}">${ai ? '<span class="ai">✦ AI</span>' : ''}<b>${b}</b><span>${s}</span></a>`;
  mount(`<div class="cdsb-bg">
  ${cdsbNav()}
  <section class="cdsb-hero">
    <div class="sky"></div><div class="shade"></div>
    <img class="hand" src="assets/hero-hand.png" alt="">
    <div class="copy"><h1>${L("Driving Malaysia's Digital Construction Future","Memacu Masa Depan Pembinaan Digital Malaysia")}</h1>
      <a class="ai-new" href="#cdsb-ai">✦ ${L('Explore AI at CIDB Digital','Lihat semua AI di CIDB Digital')} →</a></div>
    <img class="mark" src="assets/cdsb-icon.png" alt=""><span class="dots"></span>
  </section>
  <section class="cdsb-trust">
    <div class="cdsb-tiles">
      <div class="cdsb-tile"><div class="img">🖥️</div><p>Empowering the use of Building Information Modelling (BIM).</p></div>
      <div class="cdsb-tile"><div class="img">📐</div><p>Provide innovative, beneficial &amp; sustainable IT solutions in the field of construction.</p></div>
      <div class="cdsb-tile"><div class="img">🧮</div><p>Provides simple yet affordable solutions.</p></div>
      <div class="cdsb-tile" style="margin-top:110px"><div class="img">✨</div><p>Explore CDCM, N3C and myBIM learning tools.</p></div>
    </div>
    <div><h2>Construction Industry Solutions You Can Trust.</h2>
      <p class="lead">CIDB Digital helps the construction industry adopt ICT to enhance competitiveness and meet local and international market standards.</p>
      <div style="text-align:right;margin-top:26px"><a class="btn-cdsb" href="#cdsb-sol">Learn More</a></div></div>
  </section>
  <section class="cdsb-sec" id="sol">
    <div class="eyebrow">Solutions</div><h2 class="t">Our Digital Platforms</h2>
    <p class="muted">${L('Select a platform to explore its tools.','Pilih platform untuk meneroka alatnya.')}</p>
    <div class="sol-grid">
      ${sol('CDCM', 'Construction management & BIM coordination', '#cdcm', 1)}
      ${sol('CEA', L('CIDB Enforcement App','Aplikasi Penguatkuasaan Pembinaan'), '#cea-login', 1)}
      ${sol('myBIM Centre', 'Learning Assistant', '#mybim', 1)}
      ${sol('N3C', 'National Construction Cost Centre', '#n3c', 1)}
      ${sol('NBeS', 'National BIM e-Submission','https://www.nbes.gov.my/')}${sol('myDigital Kontraktor','Digital contractor portfolio','https://www.mydigitalkontraktor.com.my/')}
      ${sol('SHASSIC', 'Safety & health assessment')}${sol('eQlassic', 'Quality assessment')}
      ${sol('MyCREST', 'Sustainability & carbon')}${sol('IBS Score', 'IBS calculator')}${sol('NETI', 'E-tendering')}
    </div>
  </section>
  <section class="cdsb-sec" id="advisor">
    <div class="cdsb-ai"><span class="ai-new">✦ CIDB Digital</span>
      <h2>${L('Which service fits your project?','Tak pasti produk mana sesuai?')}</h2><p>${L('Choose a role and a goal or search the catalogue.','Pilih peranan dan matlamat atau cari dalam katalog.')}</p></div>
    <div id="content"></div>
  </section>
  ${footer()}
  <a class="fab" href="#cdsb-penasihat">${L('Service Finder','Penasihat Produk')}</a>
  </div>`,finder)
}
function services(tool){
 setTheme('th-cdsb')
 mount(`<div class="cdsb-bg">${cdsbNav('services')}
 <section class="aimap-hero"><span class="eyebrow">CIDB Digital / ${L('Services','Perkhidmatan')}</span>
 <h1>${tool?'myBIM '+titleOf(tool):L('Our Services','Perkhidmatan Kami')}</h1>
 <p>${tool?descOf(tool):L('Training, accreditation and BIM support.','Latihan, akreditasi dan sokongan BIM.')}</p></section>
 <section class="cdsb-sec">${tool?`<a class="back" href="#cdsb-services">← ${L('All services','Semua perkhidmatan')}</a><div id="content"></div>`:
 `<div class="cdsb-ai"><h2>myBIM · ${titleOf(tools[2])}</h2><p>${descOf(tools[2])}</p><a class="btn-cdsb" href="#mybim">${L('Plan my training','Rancang latihan')} →</a></div>
 <div class="sol-grid">${['BIM Consulting','myBIM Centre','BIM Accreditation','Training Module','Project Costing','Software License','BIM Guide'].map((s,i)=>`<a class="sol" href="${[1,2,3].includes(i)?'#mybim':site+'services'}"><b>${s}</b><span>${[1,2,3].includes(i)?'myBIM →':'CIDB Digital ↗'}</span></a>`).join('')}</div>`}</section>${footer()}</div>`,tool?.[6])
}
const AI5=()=>[
 {id:'cdcm-tanya',sys:'CDCM',img:'ai-drawing.jpg',title:L('Ask the Project','Tanya Projek'),q:L('"Which S-203 drawing do I build from?"','"Lukisan S-203 mana nak guna?"'),
  does:L(['Understands plain questions','Finds the latest approved drawing','Warns of old revisions and open RFIs'],['Faham soalan biasa','Cari lukisan terkini yang lulus','Beri amaran revisi lama dan RFI terbuka'])},
 {id:'cdcm-gambar',sys:'CDCM',img:'site-rebar.jpg',title:L('Site Photo Inspection','Pemeriksaan Gambar Tapak'),q:L('Snap a photo of the site','Ambil gambar tapak'),
  does:L(['Spots defects and safety risks','Marks them on the photo','Fills the issue form by itself'],['Kesan kecacatan dan risiko keselamatan','Tanda terus atas gambar','Isi borang isu sendiri'])},
 {id:'n3c-bq',sys:'N3C',img:'ai-rebar.jpg',title:L('BQ Price Check','Semak Harga BQ'),q:L('Paste a bill of quantities','Tampal senarai kuantiti (BQ)'),
  does:L(['Reads every BQ line','Compares with N3C prices','Shows where money can be saved'],['Baca setiap baris BQ','Banding dengan harga N3C','Tunjuk di mana boleh jimat'])},
 {id:'cdcm-lewat',sys:'CDCM',img:'ai-tower.jpg',title:L('Delay Early Warning','Amaran Awal Lewat'),q:L('Reads the site diary every day','Baca diari tapak setiap hari'),
  does:L(['Finds work running late','Finds the cause in the diary','Suggests what to do now'],['Cari kerja yang lewat','Cari punca dalam diari','Cadang apa perlu buat'])},
 {id:'cea-tapak',sys:'CEA',img:'ai-site.jpg',title:L('Site Visit Agent','Ejen Pilih Tapak'),q:L('Where should officers go today?','Pegawai patut pergi mana hari ini?'),
  does:L(['Checks records of every site','Scores the risk of each site','Picks the sites to visit first'],['Semak rekod setiap tapak','Kira risiko setiap tapak','Pilih tapak untuk dilawat dahulu'])}]
function cdsbAiMap(){
 setTheme('th-cdsb')
 mount(`<div class="cdsb-bg">${cdsbNav('ai')}<section class="aimap-hero"><span class="eyebrow">✦ CIDB Digital</span>
 <h1>${L('5 things AI can do for CIDB Digital','5 perkara AI boleh buat untuk CIDB Digital')}</h1><p>${L('Press a card. The AI runs on sample data.','Tekan satu kad. AI terus jalan dengan data contoh.')}</p></section>
 <section class="ai5">${AI5().map((c,n)=>`<a class="aimap-mod ai5-card" href="#${c.id}" ${c.id==='cea-tapak'?'data-cea':''}>
  <div class="ai5-img" style="background-image:url(assets/${c.img})"><span class="ai5-n">${n+1}</span><span class="ai5-sys">${c.sys}</span></div>
  <div class="ai5-body"><b>${c.title}</b><p class="ai5-q">${c.q}</p>
  <ul>${c.does.map(d=>`<li>✦ ${d}</li>`).join('')}</ul>
  <span class="ai5-go">${L('Show the AI','Tunjuk AI')} →</span></div></a>`).join('')}</section>${footer()}</div>`)
 all('[data-cea]').forEach(a=>a.onclick=()=>{sessionStorage.ceaDemo='1';sessionStorage.ceaAuto='1'})
}
const cdcmHead = () => `
  <header class="cdcm-head">
    <a class="cdcm-brand" href="#cdcm"><img src="assets/cdcm-mark.svg" alt=""><span><strong>CDCM</strong><small>BY CIDB DIGITAL</small></span></a>
    <nav class="cdcm-nav"><a href="#cdcm">Platform</a><a href="#cdcm-ai-sec">CDCM AI</a>${external('https://cdcm.com.my/','Features & pricing')}</nav>
    <div class="cdcm-cta">${language()}<a class="btn-or" href="#cdcm-tanya">${L('Open App','Buka Aplikasi')} ↗</a></div>
  </header>`;
function cdcmLanding(scrollTo) {
  setTheme('th-cdcm');
  mount(`<div class="cdcm-land">
  ${cdcmHead()}
  <section class="cdcm-hero">
    <div><span class="eyebrow-t">CIDB Digital Construction Management</span>
      <h1>Build coordination,<br><span class="grad">not chaos.</span></h1>
      <p>CDCM turns BIM, drawings, document control, tasks, timelines and inspections into one operational system — so issues are caught early, accountability is clear, and your projects stay on schedule.</p>
      <div class="acts"><a class="btn-or" href="#cdcm-tanya">${L('Open sample project','Buka projek contoh')}</a><a class="btn-gh" href="#cdcm-ai-sec">${L('See CDCM AI','Lihat CDCM AI')}</a></div>
      <ul><li>Works on every device</li><li>No credit card needed</li><li>Unlimited free plan</li></ul></div>
    <div class="mock">
      <div class="top"><span><i></i><i style="background:#555"></i><i style="background:#555"></i></span><span>Project · Tower A</span></div>
      <div class="body"><div class="mside"><div class="on">● Model</div><div>● Drawings</div><div>● Clashes</div><div>● Tasks</div><div>● Inspections</div><div class="on" style="color:#ff9a3d">✦ AI</div></div>
        <div class="stage"><span class="chipx" style="left:14px;top:14px">IFC · Tower A.rvt</span><span class="chipx" style="right:14px;top:14px;color:#ff9a3d">● 2 sample clashes</span>
          <svg width="150" height="190" viewBox="0 0 150 190" fill="none" stroke="#2fca91" stroke-width="2"><path d="M30 20 L120 10 L120 180 L30 175 Z M30 60 L120 52 M30 100 L120 94 M30 140 L120 136 M55 18 L55 178 M95 13 L95 180"/><circle cx="75" cy="58" r="5" stroke="#ff8000"/><circle cx="100" cy="98" r="5" stroke="#ff8000"/></svg></div></div>
      <div class="row3"><div class="mini"><span style="color:#ff9a3d;font-size:10.5px">2 clashes</span><br>L7 — MEP × Structure<small>Assigned · due Fri</small></div><div class="mini"><span style="color:#2fca91;font-size:10.5px">On track</span><br>Coordination 92%<small>source of truth</small></div></div>
      <div class="float">4 RFIs<small>Project register</small></div>
      <div class="float ai">✦ RFI-041 · 9 days open</div>
    </div>
  </section>
  <div class="built"><small>BUILT FOR TEAMS ACROSS THE CONSTRUCTION INDUSTRY</small><div><span>Main Contractors</span><span>Architects</span><span>MEP Consultants</span><span>C&amp;S Engineers</span><span>Project Managers</span></div></div>
  <section class="cdcm-sec" id="cdcm-ai-sec">
    <span class="eyebrow-t">CDCM AI · Demo</span>
    <h2>Everything your project needs,<br><span class="grad">now with AI.</span></h2>
    <p class="l">${notice()}</p>
    <div class="feat4">${cards('CDCM')}</div>
  </section></div>`)
}
function cdcmApp(tool){
 setTheme('th-cdcm th-dark')
 mount(`<div class="app"><aside class="side">
 <a class="brand2" href="#cdcm"><img src="assets/cdcm-mark.svg" alt=""><b>CDCM</b></a>
 <div class="proj">${L('Project','Projek')}<b>Tower A · Shah Alam</b></div>
 <a class="it" href="#cdcm-ai-sec">▦　${L('Overview','Gambaran')}</a>
 <div class="grp ai">✦ CDCM AI</div>
 ${groupTools('CDCM').map(t=>`<a class="it ${tool===t?'on':''}" href="#${t[0]}">${icon(tools.indexOf(t))} ${titleOf(t)}</a>`).join('')}
 <div class="me"><span class="avatar">TB</span>Teguh Bina · PM</div></aside>
 <div class="project-body"><div class="topb"><span>Tower A · Shah Alam / <b>${titleOf(tool)}</b></span><span>13 Dec 2026　${language()}</span></div>
 <div class="mod-wrap">${intro(tool)}<div id="content"></div></div></div></div>`,tool[6])
}
function intro(tool){return `<div class="intro"><small>✦ ${tool[1]} · ${L('Demo','Demo')}</small><h1>${titleOf(tool)}</h1><p>${descOf(tool)}</p></div>`}
function n3cLanding(scrollTo) {
  setTheme('th-n3c-dark th-dark');
  mount(`<div class="n3c-land">
  <header class="n3c-head"><a href="#n3c"><img src="assets/n3c-logo.webp" alt="N3C"></a>
    <nav class="n3c-nav"><a href="#n3c">Home</a><a href="#n3c-products">Products ⌄</a>${external('https://n3c.cidb.gov.my/products','Catalogue')}<a href="mailto:n3c.support@cidbdigital.com.my">Support</a></nav>
    <div class="n3c-r">${language()}<a class="btn-n3c" href="#n3c-bq">BQ Demo</a></div></header>
  <section class="n3c-hero"><div><small>NATIONAL CONSTRUCTION COST CENTRE</small><h1>Empowering Cost<br>Efficiency in Construction</h1>
    <ul><li>Your one-stop center for all construction cost-related needs</li><li>Accessible anytime and anywhere</li><li>Explore regional benchmarks using sample rates</li></ul>
    <div style="display:flex;gap:12px"><a class="btn-n3c" href="#n3c-products">Explore Our Products ›</a><a class="btn-n3c" style="background:transparent;border:1px solid #2dd4bf;color:#2dd4bf" href="#n3c-bq">✦ ${titleOf(tools[0])}</a></div></div>
    <div class="iso"><div class="globe"></div>
      <div class="blk" style="left:30px;top:70px">📊</div><div class="blk" style="left:180px;top:150px">🏗️</div><div class="blk" style="right:20px;top:70px">📈</div><div class="blk" style="left:330px;top:230px;width:120px;height:100px">💹</div><div class="blk" style="left:60px;top:230px;width:120px;height:100px">🧾</div></div></section>
  <div class="n3c-stats" id="products">${groupTools('N3C').map(t=>`<a href="#${t[0]}">${icon(tools.indexOf(t))}<b>${titleOf(t)} ›</b><span>${descOf(t)}</span></a>`).join('')}</div>
  <section class="n3c-ai" id="kos-sec"><div class="h"><small>✦ N3C · DEMO</small><h2>${titleOf(tools[5])}</h2><p>${descOf(tools[5])}</p></div><div id="content"></div></section>
  <section class="n3c-intro"><h2>Introduction to <span>N3C</span></h2>
    <p><b>CIDB Digital Sdn Bhd (CDSB)</b> is entrusted to operate the National Construction Cost Centre portal (N3C) on behalf of CIDB Malaysia to provide the centralised data bank for construction cost.</p></section>
  <footer class="n3c-foot">Operated by <img src="assets/cdsb-dark.png" alt="CDSB"></footer></div>`,cost)
}
function n3cApp(tool){
 setTheme('th-n3c')
 mount(`<header class="n3c-apphead"><a href="#n3c"><img src="assets/n3c-logo.webp" alt="N3C"></a>
 <nav><a href="#n3c">${L('Home','Utama')}</a>${navTools('N3C')}</nav>${language()}</header>
 <div class="mod-wrap">${intro(tool)}<div id="content"></div></div>`,tool[6])
}
const sections={'cdsb-penasihat':'advisor','cdsb-sol':'sol','cdcm-ai-sec':'cdcm-ai-sec','n3c-products':'products'}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]')
 if(link&&link.hash===location.hash){
  e.preventDefault()
  const target=document.getElementById(sections[route]||'app')
  target?.scrollIntoView()
 }
})
function render(){
 route=location.hash.slice(1)
 const tool=tools.find(t=>t[0]===route)
 document.documentElement.lang=bm?'ms':'en'
 document.title=(tool?titleOf(tool):route.startsWith('cdcm')?'CDCM':route.startsWith('n3c')?'N3C':'CIDB Digital')+' · Prototype'
 if(route==='cdsb-ai')cdsbAiMap()
 else if(route.startsWith('cea'))ceaPortal(tool)
 else if(route==='mybim'||route==='cdsb-services')services(tool)
 else if(route.startsWith('cdcm'))tool?cdcmApp(tool):cdcmLanding()
 else if(route.startsWith('n3c'))tool?n3cApp(tool):n3cLanding()
 else cdsbHome()
 const section=sections[route]
 window.scrollTo(0,0)
 if(section)document.getElementById(section)?.scrollIntoView()
 $('#lang').onclick=()=>{bm=!bm;localStorage.lang=bm?'ms':'en';render()}
 $('#presenter').innerHTML=`<span class="pr-tag">${route.startsWith('cea')&&cea.custom?'DEMO · CSV':L('DEMO · Sample data','DEMO · Data contoh')}</span>
 <a class="pr-ai" href="#cdsb-ai">✦ ${L('AI map','Peta AI')}</a><a href="#cdsb">CIDB Digital</a><a href="#cdcm">CDCM</a><a href="#n3c">N3C</a><a href="#cea-login">CEA</a><a href="#mybim">myBIM</a>`
}
