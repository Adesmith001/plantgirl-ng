from playwright.sync_api import sync_playwright
from urllib.parse import unquote
from pathlib import Path
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=r'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 page=browser.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 for width in [390,522,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.goto('http://localhost:3000/products',wait_until='networkidle')
  assert page.locator('.product-card').count()==34
  assert page.locator('.product-photo-placeholder').count()==34
  assert page.locator('.product-card img').count()==0
  assert page.get_by_text('Sample',exact=True).count()==0
  assert page.get_by_label('Category',exact=True).locator('option').count()==4
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.get_by_role('searchbox').fill('Chia')
  page.get_by_role('button',name='Search',exact=True).click()
  page.wait_for_function('document.querySelectorAll(".product-card").length===1')
  assert page.locator('.product-price').inner_text()=='₦3,500'
  page.goto('http://localhost:3000/contact',wait_until='networkidle')
  assert page.locator('.contact-details a[href="https://wa.me/2349030040775"]').is_visible()
  assert page.locator('.contact-details a[href="tel:+2349030040775"]').is_visible()
  assert page.locator('.contact-details a[href="mailto:Plantgirlng97@gmail.com"]').is_visible()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 page.goto('http://localhost:3000/products/golden-zing',wait_until='networkidle')
 assert page.get_by_role('heading',name='Golden zing',exact=True).is_visible()
 assert 'SAMPLE' not in page.locator('main').inner_text()
 page.get_by_role('button',name='Increase quantity',exact=True).click()
 page.get_by_role('button',name='Add Golden zing to cart',exact=True).click()
 page.locator('.cart-confirmation').get_by_role('link',name='View cart').click()
 page.wait_for_url('**/cart')
 assert page.locator('.cart-summary-total strong').inner_text()=='₦14,000'
 page.get_by_role('link',name='Go to checkout',exact=True).click()
 page.wait_for_url('**/checkout')
 link=page.get_by_role('link',name='Continue to WhatsApp',exact=True)
 assert link.get_attribute('href').startswith('https://wa.me/2349030040775?text=')
 message=unquote(link.get_attribute('href'))
 assert 'Golden zing' in message and 'Quantity: 2' in message
 assert '()' not in message
 page.goto('http://localhost:3000/products/lavender-essential-oil',wait_until='networkidle')
 assert '10ml' in page.locator('.product-detail').inner_text()
 page.goto('http://localhost:3000/consultation',wait_until='networkidle')

 assert page.get_by_role('button',name='Request a consultation',exact=True).is_enabled()
 page.goto('http://localhost:3000/products',wait_until='networkidle')
 page.evaluate("localStorage.setItem('pharmacy-cart',JSON.stringify([{id:'P001',quantity:2}]))")
 page.goto('http://localhost:3000/cart',wait_until='networkidle')
 page.reload(wait_until='networkidle')
 assert page.locator('.cart-row').count()==0
 page.goto('http://localhost:3000/products',wait_until='networkidle')
 page.screenshot(path='artifacts/client-catalogue.png',full_page=True)
 assert not errors,errors
 browser.close()
 print('Client catalogue verified: 34 products, actual prices and sizes, placeholders, search, contact links, WhatsApp message, email fallback and old sample-cart cleanup at three widths.')
