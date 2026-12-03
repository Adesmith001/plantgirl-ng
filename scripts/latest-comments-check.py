from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=r'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 page=browser.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 for width in [390,522,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.goto('http://localhost:3000',wait_until='networkidle')
  assert page.locator('.hero-shade').count()==0
  assert page.locator('.story-strip').evaluate('e=>e.scrollWidth>e.clientWidth')
  page.goto('http://localhost:3000/products',wait_until='networkidle')
  assert page.locator('.product-card').count()==12
  assert all(x.startswith('₦') for x in page.locator('.product-price').all_inner_texts())
  assert page.get_by_text('Price on enquiry',exact=True).count()==0
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.locator('.product-card').first.screenshot(path=f'artifacts/rounded-product-{width}.png')
  page.get_by_role('button',name='Add Daily moisture lotion to cart',exact=True).click()
  page.goto('http://localhost:3000/cart',wait_until='networkidle')
  assert page.locator('.cart-row').count()==1
  page.evaluate("localStorage.clear()")
  page.goto('http://localhost:3000/products/botanical-infusion-blend',wait_until='networkidle')
  back=page.get_by_role('link',name='Back to the collection',exact=True)
  assert back.locator('svg').count()==1
  assert back.bounding_box()['x']<page.locator('.breadcrumbs').bounding_box()['x']
  assert back.get_attribute('href')=='/products'
  assert page.get_by_text('Back to the collection',exact=True).count()==0
  page.goto('http://localhost:3000/learn',wait_until='networkidle')
  assert page.locator('.story-grid').evaluate('e=>getComputedStyle(e).display')=='grid'
  assert page.locator('.story-preview').count()==3
  assert page.locator('.scroll-hint').count()==0
  story=page.locator('.story-preview').first
  assert story.locator('img').bounding_box()['y']<story.locator('h2').bounding_box()['y']
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.screenshot(path=f'artifacts/story-grid-{width}.png',full_page=True)
  story.click()
  page.wait_for_url('**/learn/a-botanical-way-of-living')
  back=page.get_by_role('link',name='Back to Learn & Explore',exact=True)
  assert back.locator('svg').count()==1
  assert back.bounding_box()['y']<page.locator('.article-image').bounding_box()['y']
 assert not errors,errors
 browser.close()
 print('Rounded priced products, cart actions, both back arrows, vertical story grid, homepage scroll and overlay removal passed at 390, 522 and 1440px.')
