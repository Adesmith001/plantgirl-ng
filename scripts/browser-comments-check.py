from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=r'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 page=browser.new_page()
 errors=[]
 page.on('pageerror',lambda error:errors.append(str(error)))
 Path('artifacts').mkdir(exist_ok=True)
 for width in [390,640,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.goto('http://localhost:3000/',wait_until='networkidle')
  assert page.locator('.hero-service').count()==0
  panels=page.locator('.promotion-stack > a')
  first,second=panels.nth(0).bounding_box(),panels.nth(1).bounding_box()
  assert abs(first['y']-second['y'])<2
  assert second['x']>first['x']+first['width']
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('.promotion-stack').screenshot(path=f'artifacts/promotions-{width}.png')
  page.goto('http://localhost:3000/products/calming-bath-soak',wait_until='networkidle')
  assert page.get_by_text('Select your preferred quantity',exact=True).count()==0
  assert page.get_by_role('button',name='Decrease quantity',exact=True).is_disabled()
  page.get_by_role('button',name='Increase quantity',exact=True).click()
  page.get_by_role('button',name='Increase quantity',exact=True).click()
  assert page.locator('.product-quantity output').inner_text()=='3'
  page.get_by_role('button',name='Decrease quantity',exact=True).click()
  assert page.locator('.product-quantity output').inner_text()=='2'
  button=page.get_by_role('button',name='Add Calming bath soak to cart',exact=True)
  area=page.locator('.product-purchase-actions').bounding_box()
  box=button.bounding_box()
  stepper=page.locator('.product-quantity').bounding_box()
  assert abs(box['y']+box['height']/2-stepper['y']-stepper['height']/2)<2
  assert box['x']>stepper['x']+stepper['width']
  assert abs((stepper['x']+box['x']+box['width'])/2-area['x']-area['width']/2)<2
  page.locator('.product-purchase-actions').screenshot(path=f'artifacts/quantity-{width}.png')
  page.evaluate("localStorage.removeItem('pharmacy-cart')")
  page.reload(wait_until='networkidle')
  page.get_by_role('button',name='Increase quantity',exact=True).click()
  page.get_by_role('button',name='Add Calming bath soak to cart',exact=True).click()
  page.goto('http://localhost:3000/cart',wait_until='networkidle')
  assert page.locator('.quantity span').inner_text()=='2'
 assert not errors,errors
 browser.close()
 print('All five browser comments verified at 390, 640 and 1440px, including quantity selection and cart handoff.')
