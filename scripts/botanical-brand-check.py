from playwright.sync_api import sync_playwright
from urllib.parse import quote
ranges=['Herbal Apothecary','Skin & Body','Haircare','Aromatherapy','Supplements','Plants & Gardening']
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=r'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 page=browser.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 for width in [390,640,1024,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.goto('http://localhost:3000',wait_until='networkidle')
  assert page.locator('.range-list > a').count()==6
  assert 'PLANTGIRLNG' in page.title()
  assert page.locator('.reference-hero-image').evaluate('e=>e.complete && e.naturalWidth>0')
  assert 'pharmacy' not in page.locator('main').inner_text().lower()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
  page.screenshot(path=f'artifacts/botanical-home-{width}.png',full_page=True)
  if width<=1024:
   page.get_by_role('button',name='Toggle navigation').click()
  page.locator('nav summary').click()
  for name in ranges:
   assert page.get_by_role('navigation').get_by_role('link',name=name,exact=True).is_visible()
  assert page.get_by_role('navigation').get_by_role('link',name='Learn & Explore',exact=True).is_visible()
 for name in ranges:
  page.goto('http://localhost:3000/products?category='+quote(name),wait_until='networkidle')
  assert page.locator('.product-card').count()>0,name
  assert all(x==name for x in page.locator('.product-card .product-category').all_inner_texts()),name
 page.goto('http://localhost:3000/learn',wait_until='networkidle')
 assert page.locator('.story-preview').count()==3
 links=page.locator('.story-preview').evaluate_all('(els)=>els.map(e=>e.href)')
 for link in links:
  assert page.goto(link,wait_until='networkidle').status==200
  assert page.locator('article h1').is_visible()
 assert page.goto('http://localhost:3000/learn/unknown',wait_until='networkidle').status==404
 page.goto('http://localhost:3000/about',wait_until='networkidle')
 assert 'traditional botanical knowledge' in page.locator('main').inner_text()
 page.goto('http://localhost:3000/products/kitchen-herb-growing-kit',wait_until='networkidle')
 page.get_by_role('button',name='Add Kitchen herb growing kit to cart',exact=True).click()
 page.goto('http://localhost:3000/cart',wait_until='networkidle')
 assert page.locator('.cart-row').count()==1
 page.get_by_role('link',name='Go to checkout',exact=True).click()
 page.wait_for_url('**/checkout')
 assert page.locator('.cart-row').count()==1
 assert not errors,errors
 browser.close()
 print('Botanical brand checks passed: four responsive widths, all six shop ranges, navigation, three stories, 404, brand copy and gardening cart/checkout.')
