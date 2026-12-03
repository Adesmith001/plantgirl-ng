from playwright.sync_api import sync_playwright
from urllib.parse import unquote
import re
from pathlib import Path
css=Path('app/globals.css').read_text()
assert set(x[:6].lower() for x in re.findall(r'#([0-9a-fA-F]{6,8})',css))=={'234b36','f4f5ef','ffffff'}
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=r'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless=True)
 page=browser.new_page()
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 for width in [390,640,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.goto('http://localhost:3000/',wait_until='networkidle')
  strip=page.locator('.story-strip')
  assert strip.evaluate('e=>e.scrollWidth>e.clientWidth')
  assert page.locator('.story-preview').count()==3
  for i in range(3):
   story=page.locator('.story-preview').nth(i)
   text=story.locator('.story-preview-text').bounding_box()
   image=story.locator('img').bounding_box()
   assert image['x']>text['x']+text['width']
  stories=page.locator('.story-preview').evaluate_all('(els)=>els.map(e=>({url:e.href,image:e.querySelector("img").getAttribute("src")}))')
  strip.evaluate('e=>e.scrollBy({left:e.clientWidth,behavior:"instant"})')
  assert strip.evaluate('e=>e.scrollLeft>0')
  strip.screenshot(path=f'artifacts/stories-horizontal-{width}.png')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  for story in stories:
   page.goto(story['url'],wait_until='networkidle')
   img=page.locator('article>.article-image')
   assert unquote(story['image']).split('&')[0]==unquote(img.get_attribute('src')).split('&')[0]
   assert img.evaluate('e=>e.complete && e.naturalWidth>0')
   assert img.bounding_box()['y']<page.locator('article h1').bounding_box()['y']
  page.goto('http://localhost:3000',wait_until='networkidle')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  page.screenshot(path=f'artifacts/simple-home-{width}.png',full_page=True)
 assert not errors,errors
 browser.close()
 print('Three-colour palette, horizontal scrolling, right-side story images, matching article hero images and responsive layouts passed.')
