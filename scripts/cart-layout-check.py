from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=r'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 page=browser.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://localhost:3000/cart',wait_until='networkidle')
 for width in [390,640,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.evaluate("localStorage.setItem('pharmacy-cart',JSON.stringify([{id:'P001',quantity:1},{id:'P002',quantity:1},{id:'P003',quantity:1}]))")
  page.reload(wait_until='networkidle')
  assert page.locator('.cart-row').count()==3
  photo=page.locator('.cart-product-photo .catalogue-photo').first.bounding_box()
  assert abs(photo['width']-photo['height'])<1
  assert page.locator('.cart-summary-total strong').inner_text()=='NGN30,300'.replace('NGN','₦')
  assert page.get_by_role('heading',name='You may also like').is_visible()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
  page.screenshot(path=f'artifacts/cart-redesign-{width}.png',full_page=True)
  if width==1440:
   left,right=page.locator('.cart-items-panel').bounding_box(),page.locator('.cart-sidebar').bounding_box()
   assert right['x']>left['x']+left['width']
  page.get_by_role('button',name='Increase Daily moisture lotion',exact=True).click()
  assert page.locator('.cart-summary-total strong').inner_text()=='₦38,800'
  page.get_by_role('button',name='Remove Gentle face cleanser',exact=True).click()
  assert page.locator('.cart-row').count()==2
  page.reload(wait_until='networkidle')
  assert page.locator('.cart-row').count()==2
  page.get_by_role('link',name='Go to checkout',exact=True).click()
  page.wait_for_url('**/checkout')
  assert page.locator('.cart-row').count()==2
  assert page.get_by_text('WhatsApp ordering will be available',exact=False).is_visible()
  page.goto('http://localhost:3000/cart',wait_until='networkidle')
 page.evaluate("localStorage.setItem('pharmacy-cart',JSON.stringify([{id:'P001',quantity:1},{id:'P009',quantity:1}]))")
 page.reload(wait_until='networkidle')
 assert page.get_by_text('Known total',exact=True).is_visible()
 assert page.get_by_text('Some products are unpriced.',exact=False).is_visible()
 page.get_by_role('button',name='Clear bag',exact=True).click()
 assert page.get_by_role('heading',name='Your bag is waiting for a little care.').is_visible()
 assert not errors,errors
 browser.close()
 print('Cart layout and interactions passed at 390, 640 and 1440px, including priced/unpriced totals, quantity changes, removal, persistence, checkout and empty cart.')
