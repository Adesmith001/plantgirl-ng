from playwright.sync_api import sync_playwright
from urllib.parse import urlparse,parse_qs
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=r'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 page=browser.new_page()
 page.add_init_script("document.addEventListener('click',event=>{const a=event.target.closest('a');if(a && a.href.startsWith('mailto:')){event.preventDefault();window.preparedEmail=a.href;}},true)")
 posted=[]
 page.on('request',lambda req:posted.append(req.url) if req.method=='POST' else None)
 for width in [390,522,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.goto('http://localhost:3000/consultation',wait_until='networkidle')
  button=page.get_by_role('button',name='Request a consultation',exact=True)
  assert button.is_enabled()
  button.click()
  assert page.evaluate('window.preparedEmail || null') is None
  page.get_by_label('Full name',exact=True).fill('Tolu & Ada')
  page.get_by_label('Email address',exact=True).fill('tolu+test@example.com')
  page.get_by_label('Phone number',exact=True).fill('08000000000')
  page.locator('select[name=format]').select_option('in-person')
  page.locator('input[name=date]').fill('2099-12-10')
  page.locator('input[name=time]').fill('14:30')
  page.locator('input[name=privacy]').check()
  button.click()
  href=page.evaluate('window.preparedEmail')
  assert href is not None
  url=urlparse(href)
  assert url.scheme=='mailto' and url.path=='orders@example.test'
  params=parse_qs(url.query)
  assert params['subject']==['Wellness consultation request']
  body=params['body'][0]
  for value in ['Tolu & Ada','tolu+test@example.com','08000000000','2099-12-10','14:30 (Africa/Lagos)','In person','Privacy acknowledgement: Yes']:
   assert value in body,value
  assert page.get_by_label('Full name',exact=True).input_value()=='Tolu & Ada'
  assert page.get_by_role('link',name='Open your prepared email',exact=True).get_attribute('href')==href
  assert page.locator('.consultation-setup-notice').count()==0
  assert page.get_by_text('Your consultation request has been sent.',exact=False).count()==0
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 assert not posted,posted
 browser.close()
 print('Consultation mail draft verified at three widths: all fields, recipient, validation, retry link, retained values and no API submission. Mail-app opening was intercepted; no email sent.')
