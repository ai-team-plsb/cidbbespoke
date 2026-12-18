const $=s=>document.querySelector(s)
const enquiries=[['N3C subscription',2,true],['BIM training',5,true],['CDCM demo',8,false]]
$('#enquiries').innerHTML=enquiries.map(([name,due,allowed])=>`<article><b>${name}</b> · ${due} hours remaining · ${allowed?'Callback requested':'No callback consent'} <button class="light">Mark reviewed</button></article>`).join('')
document.querySelectorAll('article button').forEach(b=>b.onclick=()=>{b.disabled=true;b.textContent='Reviewed'})
$('#case').onchange=()=>{
 $('#note').textContent=''
 const records=$('#case').selectedIndex?['Registry response unavailable','Declaration on file','Scan log incomplete']:['Registry record on file','Declaration lookup pending','Scan log on file']
 $('#checks').innerHTML=records.map(r=>`<label><input type="checkbox"> ${r}</label>`).join('')
}
$('#case').onchange()
$('#draft').onclick=()=>$('#note').textContent=$('#case').value+' · Items awaiting review: '+([...document.querySelectorAll('input:not(:checked)')].map(c=>c.parentElement.textContent).join(', ')||'None. Officer verification still required.')
