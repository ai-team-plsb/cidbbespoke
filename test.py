from playwright.sync_api import sync_playwright
from pathlib import Path
from subprocess import Popen,PIPE
from tempfile import TemporaryDirectory
import re
base="http://127.0.0.1:4173/"
with sync_playwright() as pw, TemporaryDirectory() as tmp:
 b=pw.chromium.launch(channel='msedge')
 p=b.new_page(viewport={'width':1440,'height':960})
 p.set_default_timeout(3500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def go(route):
  p.goto(base+'#'+route)
  p.wait_for_function('route===location.hash.slice(1)')
 def has(sel,s):
  assert s in p.inner_text(sel),p.inner_text(sel)[:250]
 def click(sel):p.locator(sel).first.click()
 def submit(sel,text):
  p.fill(sel,text);p.press(sel,'Enter')
 p.goto(base)
 assert p.locator('.cdsb-hero').count()==1,errors
 p.evaluate("document.fonts.ready")
 p.screenshot(path="workspace.png")
 click('.ai-tab')
 p.wait_for_selector('.aimap-mod')
 assert p.locator('.aimap-mod').count()==13
 click('.aimap-mod[href="#cdcm-tanya"]')
 p.wait_for_selector('.side')
 click('.brand2')
 p.wait_for_selector('.cdcm-head')
 click('.feat[href="#cdcm-gambar"]')
 p.wait_for_selector('#draft')
 click('#presenter [href="#n3c"]')
 p.wait_for_selector('.n3c-head')
 click('.n3c-stats [href="#n3c-bq"]')
 p.wait_for_selector('#export')
 click('#presenter [href="#cdsb"]')
 click('.cdsb-menu [href="#cdsb-services"]')
 click('.cdsb-ai [href="#mybim"]')
 p.wait_for_selector('#path')
 print('Portal navigation PASS')
 for f in ['staff.html','staff.js','server.cjs','CIDB-Digital-discovery.md']:
  assert p.request.get(base+f).status==404
 go('cea-tapak')
 assert p.locator('.cea-card').count()==1,errors
 click('#enterCEA')
 assert p.locator('[data-visit]').count()==12,errors
 p.fill('#capacity','3');click('#runAgent')
 assert p.locator('.visit .amber').count()==3
 p.screenshot(path='cea-agent.png')
 click('#usePlan');assert p.locator('[data-visit]:checked').count()==3
 with p.expect_download() as visits:click('#saveVisits')
 assert len(visits.value.path().read_text(encoding='utf-8-sig').splitlines())==4
 p.fill('#capacity','2');assert p.is_disabled('#saveVisits')
 click('#runAgent');click('#usePlan');assert p.locator('[data-visit]:checked').count()==2
 assert p.is_enabled('#saveVisits')
 click('#clearVisits');click('[data-visit="T01"]')
 has('#visitPlan','Bangi')
 p.select_option('#zone','2');click('#runAgent')
 assert p.locator('.visit').count()==4
 click('[data-open]');p.wait_for_selector('#sitePick')
 p.select_option('#sitePick','0')
 has('#ceaWork','31 / 38');has('#ceaWork','G4')
 p.fill('#officerNote','Site visit test')
 p.set_input_files('#evidenceFile','assets/cdsb-icon.png')
 p.wait_for_selector('.cea-img')
 go('cea-dokumen');p.select_option('[data-status="0"]','2');p.fill('[data-ref="0"]','Doc A')
 go('cea-susulan')
 p.fill('[name=action]','Review missing record');p.fill('[name=owner]','Officer A');p.fill('[name=due]','2026-01-10')
 click('#addTask button');has('#ceaWork','Overdue')
 p.fill('[data-task] input','Checked with source');click('[data-task] button');has('#ceaWork','Closed')
 go('cea-laporan');p.fill('#reportEdit textarea','Further review')
 for s in ['Incomplete','Doc A','Checked with source','Site visit test','Further review','cdsb-icon.png']:has('#reportText',s)
 assert p.locator('.cea-img').count()==1
 with p.expect_download() as report:click('#reportCSV')
 assert 'Doc A' in report.value.path().read_text(encoding='utf-8-sig')
 assert len(p.pdf())>1000
 p.select_option('#sitePick','1');assert 'Doc A' not in p.inner_text('#reportText')
 go('cea-penguatkuasa');has('#ceaWork','Expired date')
 p.select_option('#sitePick','3');has('#ceaWork','No matching')
 p.reload();go('cea-laporan');has('#reportText','Further review')
 go('cea-tapak');click('#importPanel summary')
 with p.expect_download() as tpl:click('#template')
 data=tpl.value.path().read_text(encoding='utf-8-sig')
 p.set_input_files('#importCEA','sample.csv');p.wait_for_selector('#csvMessage:not(:empty)')
 p.set_input_files('#importCEA',{'name':'sites.csv','mimeType':'text/csv','buffer':data.encode()})
 p.wait_for_selector('#resetCEA',state='attached');has('.cea-source','Imported CSV')
 click('#runAgent');assert p.locator('.visit').count()==12
 click('#importPanel summary');click('#resetCEA');has('.cea-source','Sample register')
 click('#logout');p.wait_for_selector('#enterCEA')
 click('#enterCEA');p.wait_for_selector('#sitePick')
 p.screenshot(path='cea.png')
 print('CEA login, ranking, shortlist, import, documents, photo, report, PDF and follow-up PASS')
 go('n3c-bq')
 p.wait_for_selector('#export')
 has('#out','4 / 5');has('#out','6,260.00')
 p.select_option('#region','Sabah');has('#out','379.5')
 p.fill('#csv','Bricks,pcs,12,1\nLabour,day,10,145\nLabour,day,15,120\nRebar Y12,t,-8,3500')
 click('#run')
 for t in ['Check unit','Repeated item','Check quantity','1 / 4']:has('#out',t)
 p.set_input_files('#file','sample.csv')
 p.wait_for_selector('#export')
 with p.expect_download() as ev:click('#export')
 assert 'Roof tiles' in ev.value.path().read_text(encoding='utf-8-sig')
 print('BQ + server PASS')
 go('mybim')
 p.select_option('#l1','2');p.select_option('#l2','3');click('[data-course]');p.reload()
 has('#path','Project Quantification');has('#done','1 / 4')
 click('#lang');has('h1','Pembantu');click('#lang')
 go('cdcm-tanya')
 for q in ['M-220','Apa perubahan M-220?']:
  submit('#q',q);has('#out','Do not build');has('#out','No approved')
 submit('#q','RFI-041');assert p.locator('#out section').count()==1
 click('#out [data-id="S-203"]');has('#out','Rev D');has('#out','Rev C')
 submit('#q','latest drawings level 3');assert 'Aras 4' not in p.inner_text('#out') and p.locator('#out section').count()==4
 submit('#q','open RFIs over 7 days');assert p.locator('#out section').count()==1
 submit('#q','RFI-999');has('#out','No matching')
 print('Learning + drawings PASS')
 go('cdcm-gambar')
 click('#draft button');has('#log','No issues')
 click('#draft input[type=checkbox]');click('#draft button');has('#log','ISU-311')
 p.reload();has('#draft','Already logged')
 p.fill('#log input','Checked');click('#log button');has('#log','Closed')
 p.set_input_files('#photo','assets/cdsb-icon.png');p.wait_for_selector('#draft form')
 for k in ['title','zone','owner']:p.fill('[name='+k+']','Test')
 click('#draft input[type=checkbox]');click('#draft button');has('#log','ISU-312')
 go('cdcm-lewat');click('#only');assert p.locator('tbody tr').count()==4
 click('[data-activity="3"]');has('#evidence','RFI-041');p.press('#progress','End');has('output','100% → 0')
 click('#evidence .record');has('#out','RFI-041')
 print('Inspection + schedule PASS')
 go('n3c-kos')
 for t in ['hospital 5 tingkat 1000 m2 Melaka','warehouse','school 400 m2','terrace 0 m2 Sabah']:
  submit('#brief',t);has('#out','No estimate')
 submit('#brief','warehouse 5000 sqft Penang');has('#out','464.52');has('#out','Pulau Pinang')
 click('#confirm');has('#total','RM')
 submit('#brief','gudang 500 m² Sabah');click('#confirm');has('#total','583,740')
 go('n3c-harga');p.select_option('#mat','2');p.fill('#quantity','0');has('#series','RM 0.00')
 go('cdsb-penasihat');p.fill('#find','tender');has('#matches','NeTI')
 p.fill('#find','');p.select_option('#role','4');p.select_option('#goal','1')
 has('#matches','Suggested for your role')
 assert p.locator('#matches article').first.inner_text().find('myBIM Centre')>=0
 for route in ['cdcm','n3c']:
  go(route);assert p.locator('.feat,.n3c-stats a').count()==3
 for route in ['cdcm','n3c','cdcm-tanya','n3c-bq','mybim','cdsb-ai']:
  go(route)
  if route=='n3c-bq':p.wait_for_selector('#export')
  p.evaluate("document.fonts.ready")
  p.screenshot(path=route+'.png')
 go('n3c-bq')
 p.wait_for_selector('#export')
 p.fill('#csv','Item,Unit,Quantity,Rate\nRebar Y12,t,10,"3,600"\n<img src=a>,b,1,2')
 click('#run');has('#out','500.00');assert p.locator('#out img').count()==0
 p.fill('#csv','Item,Unit,Quantity,Rate');click('#run');has('#out','Add at least')
 print('Estimate + prices + services PASS')
 p.set_viewport_size({'width':390,'height':844})
 for route in ['cdsb','cdsb-services','cdsb-ai','cdcm','n3c','mybim','n3c-bq','n3c-harga','n3c-kos','cdcm-gambar','cdcm-tanya','cdcm-lewat','cdsb-penasihat']:
  go(route)
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),route
  if route=='cdsb':p.screenshot(path='mobile.png')
 print('Mobile widths PASS')
 for width in [320,768,1024,1366]:
  p.set_viewport_size({'width':width,'height':850})
  for language in ['ms','en']:
   if p.get_attribute('html','lang')!=language:click('#lang')
   for route in ['cea-login','cea-penguatkuasa','cea-tapak','cea-dokumen','cea-laporan','cea-susulan','cdsb','cdsb-services','cdsb-ai','cdcm','cdcm-ai-sec','n3c','mybim','n3c-bq','n3c-harga','n3c-kos','cdcm-gambar','cdcm-tanya','cdcm-lewat','cdsb-penasihat']:
    go(route)
    if route=='n3c-bq':p.wait_for_selector('#export')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(route,width,language)
    assert p.locator('#lang').is_visible()
 print('Responsive portal navigation and languages PASS')
 staff=Popen(['node','server.cjs','--staff'],stdout=PIPE,text=True)
 try:
  url=staff.stdout.readline().strip()
  assert url.startswith('http://127.0.0.1:4174/')
  assert p.request.get('http://127.0.0.1:4174/').status==404
  p.goto(url);click('article button');has('#enquiries','Reviewed')
  p.select_option('#case',index=1);click('#draft');has('#note','unavailable')
 finally:
  staff.terminate();staff.wait()
 assert not errors,errors
 print('Staff + browser errors PASS')
 b.close()
