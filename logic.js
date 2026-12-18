// All prices and records in this demonstration are synthetic.
const catalog=[
 ['Concrete G30','m³','konkrit',/^(?:(?:ready mix |readymix )?(?:concrete|konkrit(?: siap bancuh)?) g30|g30)$/i,/^(m³|m3)$/i],
 ['Rebar Y12','t','besi',/^(rebar|reinforcement steel|besi tetulang) y12$/i,/^(t|tonne[s]?|tan)$/i],
 ['Bricks','1000 pcs','bata',/^(bricks?|bata)$/i,/^(1000 pcs|1000 biji|1000)$/i],
 ['Labour','day','buruh',/^(labou?r|buruh)$/i,/^(day|hari|hari-orang|person-day)$/i]
]
function rowsOf(input){
 const s=input.trim().replace(/^\uFEFF/,'')
 const sep=s.split('\n')[0].includes('\t')?'\t':','
 const rows=[]
 let row=[],field='',quoted=false
 for(let i=0;i<=s.length;i++){
  const c=s[i]??'\n'
  if(c==='"'){
   if(quoted&&s[i+1]==='"'){field+='"';i++}
   else quoted=!quoted
  }else if(!quoted&&(c===sep||c==='\n')){
   row.push(field.trim());field=''
   if(c==='\n'){if(row.some(Boolean))rows.push(row);row=[]}
  }else field+=c
 }
 if(quoted||!rows.length||rows.length>1001)throw Error('Invalid CSV or more than 1,000 rows.')
 if(/^(item|description|butiran)$/i.test(rows[0][0]))rows.shift()
 if(!rows.length)throw Error('Add at least one item.')
 return rows
}
function numeric(x){
 return /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(x)?Number(x.replaceAll(',','')):NaN
}
const round=n=>Math.round(n*100)/100
function benchmark(input,region){
 if(!Object.hasOwn(STATES,region))throw Error('Select a region.')
 const used=new Set()
 return rowsOf(input).map(row=>{
  const [item,unit,q,r]=row,qty=numeric(q),rate=numeric(r)
  const match=catalog.find(x=>x[3].test(item))
  const reason=row.length!==4||!item||!unit?'Check four columns':
   !(qty>0&&rate>0&&qty<=1e8&&rate<=1e7&&qty*rate<1e12)?'Check quantity / rate':
   !match?'Unmatched item':!match[4].test(unit)?'Check unit':
   used.has(match[2])?'Repeated item':''
  if(reason)return {item,unit,reason}
  used.add(match[2])
  const ref=round(RATES[match[2]]*STATES[region])
  return {item,unit,qty,rate,ref,diff:round(qty*(rate-ref)),pct:100*(rate/ref-1)}
 })
}
function searchRecords(q){
 const t=q.toLowerCase().trim()
 const id=t.match(/\b(rfi|[a-z])[- ]?(\d{1,6})\b/)
 const key=id&&id[1].toUpperCase()+'-'+id[2].padStart(3,'0')
 const floor=t.match(/(?:aras|level|floor|tingkat|lvl)\s*(\d+)/)
 const rfi=/\brfis?\b/.test(t)||id?.[1]==='rfi'
 const disciplines=[[/structur|struktur|beam|rasuk/,'Struktur'],[/arkitek|architect/,'Arkitek'],[/elektrik|electric|kabel|cable/,'Elektrik'],[/mekani|mechani|aircond|duct/,'Mekanikal']]
 const disc=disciplines.filter(([re])=>re.test(t)).map(x=>x[1])
 if(/m\s*&\s*e/.test(t))disc.push('Elektrik','Mekanikal')
 if(!key&&!rfi&&!floor&&!disc.length&&!/lukisan|drawings?|revisions?/.test(t))return []
 const days=t.match(/(?:over|more than|lebih|melebihi|>)\s*(\d+)/)
 return (rfi?RFIS:DRAWINGS).filter(x=>{
  if(floor&&x.aras!==+floor[1])return false
  if(key&&x.no!==key&&!(rfi&&x.drawings.includes(key)))return false
  if(rfi)return (!/open|terbuka|outstanding/.test(t)||x.status==='Terbuka')&&(!days||x.days>+days[1])&&(!/answered|dijawab/.test(t)||x.status==='Dijawab')
  return (!disc.length||disc.includes(x.disc))&&(key||/history|sejarah|revisi|changes/.test(t)||x.status!=='Digantikan')
 })
}
function scope(s){
 const t=s.toLowerCase().replace(/\bpenang\b/g,'pulau pinang').replace(/\b(\d+)-(storey|tingkat)/g,'$1 $2')
 const kinds=[/teres|terrace/,/banglo|bungalow/,/kedai|office|pejabat|shop/,/warehouse|gudang|kilang|factory/,/school|sekolah/]
 const types=Object.keys(BTYPES).filter((k,i)=>kinds[i].test(t))
 const states=Object.keys(STATES).filter(k=>t.includes(k.toLowerCase()))
 const areas=[...t.matchAll(/([\d.,]+)\s*(m²|m2|meter persegi|sqm|sq\.?\s*ft|ft²|kaki persegi)/g)]
 const dim=t.match(/(\d+)\s*[x×]\s*(\d+)\s*(?:ft|kaki)\b/)
 const floors=t.match(/(\d+)\s*(?:tingkat|storeys?|floors?)/)
 const per=/setiap|per (?:floor|tingkat)/.test(t)
 if(types.length!==1||states.length!==1||/hospital|melaka|perlis|terengganu|negeri sembilan|putrajaya|labuan/.test(t)||areas.length+Number(!!dim)!==1||per&&!floors||/[-–]/.test(t))return null
 if(floors&&+floors[1]===0||dim&&/\d[.,]\d+\s*[x×]/.test(t)||!dim&&/\d\s*[x×]\s*\d/.test(t))return null
 const area=(dim?+dim[1]*+dim[2]*0.092903:numeric(areas[0][1])*(/ft|kaki/.test(areas[0][2])?0.092903:1))*((dim||per)&&floors?+floors[1]:1)
 if(!(area>=1&&area<=1e6))return null
 return {type:types[0],region:states[0],area:round(area)}
}
function estimate({type,region,area}){
 const b=BTYPES[type]
 const rows=catalog.map(([name,unit,key],i)=>{
  const qty=round(area*[b.k,b.b/1000,b.br/1000,b.l][i]),rate=round(RATES[key]*STATES[region])
  return [name,unit,qty,rate,round(qty*rate)]
 })
 const core=rows.reduce((a,x)=>a+x[4],0)
 return {rows,core,total:round(core*b.other)}
}
function variance(a){
 const slip=round(Math.max(0,a.plan-a.actual)*a.dur/100)
 return {...a,slip,excess:round(Math.max(0,slip-a.float))}
}
