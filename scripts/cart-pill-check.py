from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=r'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 page=browser.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 for width in [390,522,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.goto('http://localhost:3000/products',wait_until='networkidle')
  page.evaluate('localStorage.clear()')
  page.reload(wait_until='networkidle')
  assert page.locator('.shop-range-links').count()==0
  assert page.get_by_label('Category',exact=True).locator('option').count()==7
  page.get_by_label('Category',exact=True).select_option('Skin & Body')
  page.wait_for_function('document.querySelectorAll(".product-card").length===6')
  page.get_by_role('button',name='Add Daily moisture lotion to cart',exact=True).click()
  pill=page.locator('.cart-confirmation')
  assert pill.is_visible()
  assert pill.get_by_role('status').inner_text().strip()=='Added to bag'
  box=pill.bounding_box()
  assert box['x']>=0 and box['x']+box['width']<=width
  assert pill.evaluate('e=>getComputedStyle(e).borderRadius')=='999px'
  pill.screenshot(path=f'artifacts/cart-pill-{width}.png')
  pill.get_by_role('link',name='View cart',exact=True).click()
  page.wait_for_url('**/cart')
  assert page.locator('.cart-row').count()==1
  assert page.locator('.cart-confirmation').count()==0
  page.reload(wait_until='networkidle')
  assert page.locator('.cart-confirmation').count()==0
 page.goto('http://localhost:3000/products/daily-moisture-lotion',wait_until='networkidle')
 page.get_by_role('button',name='Increase quantity',exact=True).click()
 page.get_by_role('button',name='Add Daily moisture lotion to cart',exact=True).click()
 assert page.locator('.cart-confirmation').is_visible()
 page.get_by_role('button',name='Dismiss cart confirmation',exact=True).click()
 assert page.locator('.cart-confirmation').count()==0
 page.get_by_role('button',name='Add Daily moisture lotion to cart',exact=True).click()
 page.locator('.cart-confirmation').wait_for(state='hidden',timeout=11000)
 page.evaluate("localStorage.setItem('pharmacy-cart',JSON.stringify([{id:'P001',quantity:99}]))")
 page.reload(wait_until='networkidle')
 page.get_by_role('button',name='Add Daily moisture lotion to cart',exact=True).click()
 assert page.locator('.cart-confirmation').count()==0
 assert not errors,errors
 browser.close()
 print('Category dropdown and rounded cart confirmation verified at three widths: card/detail additions, cart link, dismissal, timeout, persistence and quantity cap.')
