from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=r'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 page=browser.new_page(viewport={'width':1440,'height':1000})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://localhost:3000',wait_until='networkidle')
 Path('artifacts').mkdir(exist_ok=True)
 page.screenshot(path='artifacts/home-desktop.png',full_page=True)
 assert page.get_by_role('heading',name='Plants, care',exact=False).is_visible()
 page.goto('http://localhost:3000/products',wait_until='networkidle')
 assert page.locator('.product-card').count()==12
 page.get_by_role('button',name='Add Daily moisture lotion to cart',exact=True).click()
 page.goto('http://localhost:3000/cart',wait_until='networkidle')
 assert page.locator('.cart-row').get_by_role('heading',name='Daily moisture lotion',exact=True).is_visible()
 page.get_by_role('button',name='Increase Daily moisture lotion').click()
 page.reload(wait_until='networkidle')
 assert page.locator('.quantity span').inner_text()=='2'
 page.goto('http://localhost:3000/checkout',wait_until='networkidle')
 assert page.get_by_text('WhatsApp ordering will be available',exact=False).is_visible()
 page.goto('http://localhost:3000/products?category=Herbal%20Apothecary',wait_until='networkidle')
 assert page.locator('.product-card').count()==1
 assert page.get_by_role('button',name='Add ',exact=False).count()==0
 page.goto('http://localhost:3000/products?category=Skin%20%26%20Body&q=cleanser',wait_until='networkidle')
 assert page.locator('.product-card').count()==1
 page.goto('http://localhost:3000/products/unknown',wait_until='networkidle')
 assert page.get_by_role('heading',name='We couldn’t find that page.').is_visible()
 for width in [390,768,1440]:
  page.set_viewport_size({'width':width,'height':900})
  for route in ['/','/products','/cart','/checkout','/consultation','/about','/contact','/privacy','/terms']:
   response=page.goto('http://localhost:3000'+route,wait_until='networkidle')
   assert response.status==200,(route,response.status)
   assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth'),(width,route)
  page.goto('http://localhost:3000',wait_until='networkidle')
  page.screenshot(path='artifacts/home-'+str(width)+'.png',full_page=True)
 page.goto('http://localhost:3000/products/daily-moisture-lotion',wait_until='networkidle')
 page.get_by_role('button',name='Increase quantity',exact=True).click()
 page.get_by_role('button',name='Increase quantity',exact=True).click()
 page.get_by_role('button',name='Add Daily moisture lotion to cart').click()
 page.goto('http://localhost:3000/cart',wait_until='networkidle')
 assert page.locator('.quantity span').inner_text()=='5'
 page.evaluate("localStorage.setItem('pharmacy-cart','broken')")
 page.reload(wait_until='networkidle')
 assert page.get_by_text('Saved selections could not be restored.',exact=False).is_visible()
 page.set_viewport_size({'width':390,'height':844})
 page.get_by_role('button',name='Toggle navigation').click()
 assert page.get_by_role('navigation').is_visible()
 page.keyboard.press('Escape')
 assert not errors,errors
 browser.close()
 print('Browser checks passed: catalogue, filtering, cart persistence, checkout, restricted items, 404 and 27 responsive page checks.');
