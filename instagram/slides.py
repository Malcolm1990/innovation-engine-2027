# usage: python3 -I slides.py lumen.html product.json outdir  -> slide1.jpg .. slideN.jpg (1080x1350)
import sys,json,re
from playwright.sync_api import sync_playwright
src=open(sys.argv[1],encoding='utf8').read();p=json.load(open(sys.argv[2]));out=sys.argv[3]
lines=src.split('\n')
def grab(start,end=None):
    i=next(n for n,l in enumerate(lines) if l.startswith(start))
    if end is None:return lines[i]
    j=next(n for n in range(i,len(lines)) if lines[n].startswith(end));return '\n'.join(lines[i:j+1])
code='\n'.join([grab('const SIGN='),grab('const INK=','const WHO='),grab('const COL='),grab('const shape=',' return \'\'};')])
JS=r'''([src,code,p])=>{
const doc=new DOMParser().parseFromString(src,'text/html');const $=i=>doc.getElementById(i);
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const shape=new Function('$','esc',code+'\n;return shape;')($,esc);
const settled=s=>{const cmds=String(s).split('@').slice(1).map(x=>x.trim().split(/\s+/));if(cmds.some(c=>c[0]==='hide'))return '';
 let x=0,y=0;for(const c of cmds)if(c[0]==='to'){x+=+c[1]||0;y+=+c[2]||0}return `<g transform="translate(${x} ${y})">${shape(s)}</g>`};
const F=p.view.frames.slice(0,4);
document.head.innerHTML=`<style>*{box-sizing:border-box;margin:0}body{width:1080px;font-family:Outfit,Inter,sans-serif;color:#10223a}
.s{width:1080px;height:1350px;background:#fff6dc;padding:64px;display:flex;flex-direction:column}
.b{display:flex;justify-content:space-between;font-size:34px;font-weight:600}.b i{font-style:normal;font-weight:400}
h1{font-size:92px;line-height:1.02;font-weight:700;margin:44px 0 36px}
.a{background:#e3f3fc;border:6px solid #10223a;border-radius:36px;overflow:hidden;width:952px;height:637px;flex:none}.a svg{width:940px;height:625px;display:block}.a text{font:600 20px Outfit,Inter,sans-serif}
.c{font-size:54px;line-height:1.2;font-weight:600;margin-top:44px;flex:1}.d{display:flex;gap:16px}.d u{width:64px;height:14px;border-radius:7px;background:#10223a33}.d u.on{background:#ff7a1a}</style>`;
document.body.innerHTML=F.map((f,i)=>`<div class="s"><div class="b"><span>Lumen</span><i>Where ideas light up.</i></div><h1>${esc(p.name)}</h1><div class="a"><svg viewBox="0 0 240 160">${f.shapes.map(settled).join('')}</svg></div><div class="c">${esc(f.cap)}</div><div class="d">${F.map((_,j)=>`<u class="${i===j?'on':''}"></u>`).join('')}</div></div>`).join('');
return [...document.querySelectorAll('.s')].map(s=>{const c=s.querySelector('.c');return s.scrollHeight<=1350&&c.scrollHeight<=c.clientHeight+2})}'''
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1080,'height':1350})
    g.route('**/*',lambda r:r.abort());g.set_content('<html><head></head><body></body></html>')
    print('fits:',g.evaluate(JS,[src,code,p]))
    for i,e in enumerate(g.query_selector_all('.s'),1):e.screenshot(path=f'{out}/slide{i}.jpg',type='jpeg',quality=92)
    b.close()
