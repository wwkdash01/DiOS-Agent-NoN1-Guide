"""Validate built Pages links, image sources and fragment IDs against the real base path."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin,unquote,urlsplit
import sys
class Links(HTMLParser):
 def __init__(self):
  super().__init__()
  self.ids=set()
  self.refs=[]
 def handle_starttag(self,t,attrs):
  d=dict(attrs)
  if 'id' in d:self.ids.add(d['id'])
  if t=='video' and d.get('poster'):self.refs.append(d['poster'])
  if t in ['img','a','script','link','video','source']:
   ref=d.get('href') or d.get('src')
   if ref:self.refs.append(ref)
root=Path('.vitepress/dist')
base='/DiOS-Agent-NoN1-Guide/'
data={}
for f in root.rglob('*.html'):
 p=Links()
 p.feed(f.read_text())
 data[base+f.relative_to(root).as_posix()]=p
assert base+'index.html' in data
bad=[]
total=0
for path,page in data.items():
 for ref in page.refs:
  u=urlsplit(urljoin(path,ref))
  if u.netloc or u.scheme:continue
  dst=unquote(u.path)
  if dst.endswith('/'):dst+='index.html'
  total+=1
  if not dst.startswith(base) or not (root/dst[len(base):]).is_file():
   bad.append((path,ref))
  elif u.fragment and dst in data and unquote(u.fragment) not in data[dst].ids:
   bad.append((path,ref))
# GitHub Markdown links directly to the published case, bypassing VitePress.
product=Path('product')
site='https://wwkdash01.github.io'+base
for story in sorted((product/'M1').glob('US-*.md')):
 anchor=story.stem.lower()
 link=site+'#'+anchor
 for source in (product/'README.md',story):
  total+=1
  if ']('+link+')' not in source.read_text() or anchor not in data[base+'index.html'].ids:
   bad.append((str(source),link))
print(len(data),'pages incl. 404,',total,'references,',len(bad),'errors')
for row in bad[:15]:print(*row)
sys.exit(bool(bad))
