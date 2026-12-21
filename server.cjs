const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const staff=process.argv.includes('--staff')
const port=staff?4174:4173
const key=crypto.randomBytes(24).toString('hex')
const types={html:'text/html',css:'text/css',js:'text/javascript',csv:'text/csv',png:'image/png',svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',woff2:'font/woff2',txt:'text/plain'}
const files=['index.html','themes.css','integration.css','portals.js','app.js','logic.js','data.js','sample.csv',...fs.readdirSync(path.join(__dirname,'assets')).filter(f=>/\.(png|svg|webp|woff2|txt|jpg)$/.test(f)).map(f=>'assets/'+f)]
const url='http://127.0.0.1:'+port+'/'
http.createServer((req,res)=>{
 const fail=()=>{res.writeHead(404);res.end('Unavailable')}
 if(req.headers.host!=='127.0.0.1:'+port||req.method!=='GET')return fail()
 let file=req.url.slice(1)||'index.html'
 if(staff){
  if(file===key)file='staff.html'
  else if(!['style.css','assets/hero-hand.png','assets/hero-skyline.png','staff.js'].includes(file))return fail()
 }else if(!files.includes(file))return fail()
 fs.readFile(path.join(__dirname,file),(e,data)=>{
  if(e)return fail()
  res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; img-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"})
  res.end(data)
 })
}).listen(port,'127.0.0.1',()=>console.log(url+(staff?key:'')))
