#!/usr/bin/env python3
"""Builds v16. Run: python3 src/build.py  (v14 is only read, never changed).
From v14: the page heads, the hero, the audit form, the plans, the estimator, the FAQ and the legal text.
Everything else (header, sections, footer, styles, demos) is written here, in site.css and in site.js."""
import re,os,shutil,json,math
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);O=os.path.join(os.path.dirname(R),'rankio-v28-glass-v14-staging');V='16v'
rd=lambda p:open(p,encoding='utf-8').read()
def wr(p,s):
    os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w',encoding='utf-8').write(s)
shutil.rmtree(f'{R}/assets',ignore_errors=True);os.makedirs(f'{R}/assets/file')
for f in('favicon.svg','og-share.png','rankio-seo-checklist.pdf'):shutil.copy(f'{O}/assets/{f}',f'{R}/assets/{f}')
shutil.copytree(f'{H}/logo',f'{R}/assets/logo');shutil.copytree(f'{H}/img',f'{R}/assets/img')

# ---- styles: only the hero's own rules come from the old stylesheet
old=rd(f'{O}/assets/rankio.css')
def blocks(s):
    i=0
    while True:
        a=s.find('{',i)
        if a<0:return
        d=1;j=a+1
        while d and j<len(s):d+=(s[j]=='{')-(s[j]=='}');j+=1
        yield s[i:a].strip(),s[a+1:j-1];i=j
def hero(s):
    o=''
    for sel,body in blocks(s):
        sel=sel.split(';')[-1].strip()
        if sel.startswith('@keyframes'):
            if re.match(r'@keyframes gh',sel):o+=sel+'{'+body+'}\n'
        elif re.match(r'@(media|container|supports)',sel):
            b=hero(body);o+=sel+'{\n'+b+'}\n' if b else ''
        else:
            sel=','.join(x for x in re.split(r',(?![^(]*\))',sel) if re.search(r'\.gh-|\.ghero',re.sub(r':not\([^)]*\)','',x)))
            if sel:o+=sel+'{'+body+'}\n'
    return o
face=lambda fam:next(m for m in re.findall(r'@font-face\{[^}]*\}',old) if fam in m)
used=lambda s:set(re.findall(r'file/[\w.]+',s))
HC=re.search(r'--hero-cheetah:[^;}]+',old)[0];HA='--hero-cheetah:image-set(url(img/cheetah.avif) type("image/avif"),url('+re.search(r'file/[\w.]+',HC)[0]+') type("image/webp"))';AN,MA=face('Anton'),face('Manrope')
HERO=hero(old)
FM=re.search(r'file/[\w.]+woff2',MA)[0]
css=rd(f'{H}/site.css').replace('/*HERO*/',f':root{{{HC};{HA};--x-ink:#1f140b;--x-white:#fffdf9;--x-honey-ink:#7d4f05}}\n{AN}\n{MA}\n{HERO}')
css=re.sub(r'/\*.*?\*/','',css,flags=re.S);css=re.sub(r'\n\s*\n+','\n',css);css=re.sub(r'\s*\n\s*','',css);inl=lambda b:re.sub(r'url\(("?)(file|img)/',lambda m:f'url({m[1]}{b}assets/{m[2]}/',css)
wr(f'{R}/assets/site.js',re.sub(r'(?m)^\s*/\*.*?\*/\s*?\n|^\s+','',rd(f'{H}/base.js')+'\n'+rd(f'{H}/site.js'),flags=re.S))
CAT=re.search(r'file/[\w.]+',HC)[0];FA,FM=(re.search(r'file/[\w.]+',x)[0] for x in(AN,MA))

# ---- small parts
def ic(d,w=1.8,c=''):return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"{c}>{d}</svg>'
P={'search':'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>','globe':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>','go':'<path d="M4 12h15M13 6l6 6-6 6"/>','next':'<path d="m9 6 6 6-6 6"/>','ok':'<path d="m5 12.500 4.500 4.500L19 7"/>','no':'<path d="M7 7l10 10M17 7 7 17"/>','menu':'<path d="M4 7h16M4 12h16M4 17h16"/>',
'chart':'<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>','pin':'<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>','horn':'<path d="M4 10v4h3l8 4.500v-13L7 10H4ZM18.500 9a4 4 0 0 1 0 6"/>','cart':'<path d="M3 4h2.500l2.200 11h10l2-8H6.500"/><circle cx="9" cy="19.500" r="1.300"/><circle cx="17" cy="19.500" r="1.300"/>','cal':'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>','chat':'<path d="M20 12a7.500 7.500 0 0 1-11 6.600L4 20l1.400-4.700A7.500 7.500 0 1 1 20 12Z"/>','mail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>','doc':'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>','code':'<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>','link':'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>','img':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 17 5-5 4 4 3-3 4 4"/><circle cx="15.500" cy="9.500" r="1.200"/>','tag':'<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.500" cy="8.500" r="1.200"/>','user':'<circle cx="12" cy="8" r="4"/><path d="M5 20c1-4 4-5.500 7-5.500s6 1.500 7 5.500"/>','phone':'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>','star':'<path d="m12 4 2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z"/>','play':'<path d="M8 5.500v13l10.500-6.500z"/>','lock':'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>','bolt':'<path d="M13 3 5 13.500h6L10 21l9-11h-6z"/>','heart':'<path d="M12 20 4.500 12.500a4.700 4.700 0 0 1 7.500-5.500 4.700 4.700 0 0 1 7.500 5.500z"/>','ig':'<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.600"/><path d="M16.800 7.200h.01"/>'}
I=lambda n,w=1.8:ic(P[n],w)
more=lambda h,t:f'<a class="more" href="{h}">{t}{I("go",2.200)}</a>'
btn=lambda h,t,c='':f'<a class="btn {c}" href="{h}">{t}</a>'
AUDIT='Get your free audit'

# ---- demo panels. They show the format of the work and are labelled as examples
def rows(L):return '<ul class="rws">'+''.join(f'<li><span>{a}</span><i class="{c}">{b}</i></li>' for a,b,c in L)+'</ul>'
LG={'google':'Google','maps':'Google Maps','instagram':'Instagram','facebook':'Facebook','openai':'ChatGPT','gemini':'Gemini','perplexity':'Perplexity','meta':'Meta','analytics':'Google Analytics'}
def lg(b,n):return f'<img src="{b}assets/logo/{n}.svg" width="40" height="40" alt="" decoding="async">'
# 3D parts: width and height in em, then the resting place, which is also what a visitor without scripts sees
def o3(c,w,h,t,body,x=''):x=x.replace(' data-i style="','" data-s="');z=re.search(r'z-index:\d',x);x='' if z else x;return f'<div class="o slab {c}" style="--w:{w};--h:{h};--t:{t}{";"+z[0] if z else ""}"{x}><div class="f">{body}</div></div>'
def tile(b,n,t):return o3('tile',7.6,7.6,t,lg(b,n),f' data-tile')
def pic(b,n,w,h,c='',lazy=True,alt=''):return f'<picture class="{c}"><source srcset="{b}assets/img/{n}.avif" type="image/avif"><img src="{b}assets/img/{n}.webp" width="{w}" height="{h}" {"loading=lazy" if lazy else "fetchpriority=high"} decoding="async" alt="{alt}"></picture>'
def art(n,b='../'):return pic(b,n,900,760,'art',False)
def scene(k,label,body):return f'<div class="sc sc-{k}" data-scene="{k}" role="img" aria-label="{label}"><div class="cam"><div class="rig">{body}</div></div></div>'
def s_seo(b):
    r=lambda c,i,u,t,s,y,z:o3('row '+c,35,8.2,f'translate3d(0,{y}em,{z}em)',f'<b class="fv">{i}</b><div><p class="u">{u}</p><p class="t">{t}</p><p class="s">{s}</p></div>')
    return scene('seo','A Google search page in 3D. Your business climbs from the bottom of the list to the top.',
      o3('board',42,50,'translateZ(0)','')+o3('gbar',35,6,'translate3d(0,-19em,3em)',lg(b,'google')+'<span class="q" data-f="q">dinner for two tonight</span><em></em>'+I('search',2.2))
      +r('','A','<span data-f="r1">A booking app</span>','<span data-f="t1">Tables near you, sorted by time</span>','Many places on one page.',-.7,1.6)+r('','B','<span data-f="r2">The place next door</span>','<span data-f="t2">Our menu and opening times</span>','A thin page that still ranks.',8.5,1.6)+r('gh','C','Another result','&nbsp;','&nbsp;',17.7,1.6)
      +r('me','<span data-ini>Y</span>','<span data-name>Your business</span>','<span data-f="title">Book a table</span>','<span data-f="snip">Menu, wine list and free tables.</span>',-9.9,5).replace('</div></div></div>','</div>'+pic(b,'thumb',240,240,'th')+'</div></div>')+tile(b,'maps','translate3d(24em,12em,9em)'))
ADS=[('burger','Keep','ok'),('tables','Testing',''),('drink','Pause','hot'),('cloche','Testing',''),('coffee','Pause','hot'),('skate','Testing','')]
AH={'burger':'Tonight’s menu','drink':'Tables outside','coffee':'Fresh every morning'}
GL={'like':'<path d="M7 11v9H3.500v-9zM7 11l4-8c1.700 0 2.800 1.200 2.500 2.900L13 9h5.500a2 2 0 0 1 2 2.400l-1.300 7A2 2 0 0 1 17.200 20H7"/>','talk':'<path d="M20.500 11.500a8.300 8.300 0 0 1-12 7.400L3.500 20.500l1.600-5a8.300 8.300 0 1 1 15.400-4z"/>','share':'<path d="M13 5l8 7-8 7v-4.200C8 14.800 5 16.300 3 19.500 3.500 13.500 7 9.700 13 9.200z"/>','heart':'<path d="M12 20.500S3 15.300 3 8.900A4.900 4.900 0 0 1 12 6.200a4.900 4.900 0 0 1 9 2.700c0 6.400-9 11.600-9 11.600z"/>','send':'<path d="M21 3.500 3 9.200l7.300 3.600 3.700 7.700zM21 3.500 10.300 12.800"/>','save':'<path d="M5.500 3.500h13v17L12 15.700l-6.500 4.800z"/>','globe':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18"/>'}
gl=lambda n:f'<svg class="gl" viewBox="0 0 24 24" aria-hidden="true">{GL[n]}</svg>'
def s_ads(b):
    # the ring alternates a Facebook post and an Instagram post, each drawn the way that app shows an ad
    def card(i,k,v,c):
        fb=i%2==0;ct='<span data-f=cta>Book now</span>' if i==0 else '<span>Learn more</span>'
        top=f'<div class="ah"><b class="fv" data-ini>Y</b><p><span data-name>Your business</span><small>Sponsored{gl("globe") if fb else ""}</small></p>{lg(b,"facebook" if fb else "instagram")}</div>'
        ph=f'<picture class="ph"><source srcset="{b}assets/img/ad-{k}.avif" type="image/avif"><img src="{b}assets/img/ad-{k}.webp" width="720" height="720" loading="lazy" decoding="async" alt=""></picture><i class="vd {c}">{v}</i>'
        end=f'<div class="ac"><p><small>yourbusiness.com</small><b>{AH[k]}</b></p>{ct}</div><p class="re"><span>{gl("like")}Like</span><span>{gl("talk")}Comment</span><span>{gl("share")}Share</span></p>' if fb else f'<p class="ac">{ct}{I("next",2.4)}</p><p class="re">{gl("heart")}{gl("talk")}{gl("send")}{gl("save")}</p>'
        return o3(('adc first ' if i==0 else 'adc ')+('fb' if fb else 'ig'),20,34,f'rotateY({i*60}deg) translateZ(19em)',top+ph+end,f' data-i style="z-index:{[5,3,1,1,1,3][i]}"')
    o=''.join(card(i,*x) for i,x in enumerate(ADS))
    return scene('ads','Facebook and Instagram ads turning in 3D. The one that works comes to the front and is marked Keep.',o+tile(b,'meta','translate3d(-24em,-15em,2em)')+tile(b,'facebook','translate3d(-23em,14em,6em)')+tile(b,'instagram','translate3d(24em,-9em,4em)'))
def s_ai(b):
    T=''.join(tile(b,n,f'translate3d({x}em,{y}em,{z}em)') for n,x,y,z in(('openai',-23,-9,9),('gemini',23,-13,-6),('perplexity',23,11,9),('google',-22,13,-4)))
    return scene('ai','An AI answer that names your business, with the ChatGPT, Gemini, Perplexity and Google logos circling it.',o3('ans',37,34,'translateZ(0)',pic(b,'answer',960,420,'ap')+'<p class="aq" data-f="ask">Where should we eat tonight?</p><p class="aa"><b data-name>Your business</b> is a good place to start. <span data-f="why">Its menu, prices and opening hours are easy to check.</span></p><p class="as"><span>Sources</span><i data-name>Your business</i><i data-f="r1">A booking app</i></p>')+T)
SV=[('SEO','Get found on Google','We fix what slows your site down, write the pages buyers look for, and earn links from real publications.',['Technical fixes','Pages written for buyers','Google Maps profile']),
('Meta Ads','Ads that earn their place','We test several designs on Facebook and Instagram, keep the ones that bring sales and pause the rest, every week.',['Creative testing','Tracking checked first','You own the ad account']),
('AEO and GEO','Be the name AI gives','People now ask ChatGPT, Gemini and Perplexity first. We make your facts easy for them to find, trust and cite.',['Schema markup','Answer-ready pages','AI mentions report'])]
def stage(b,on=''):
    H=['services/','services/','services/aeo-geo/'];H=[b+h for h in H]
    if on:H=[b+'audit/',b+'audit/',b+'services/aeo-geo/']
    F=[s_seo,s_ads,s_ai]
    A=''.join(f'<article class="sv" id="{x}"><div class="st"><h3>{h}</h3><p>{p}</p><ul>'+''.join(f'<li>{I("ok",2.400)}{l}</li>' for l in L)+f'</ul><a class="btn" href="{H[i]}">{"Explore "+n if not on or i==2 else AUDIT}</a></div>{F[i](b)}</article>' for i,((n,h,p,L),x) in enumerate(zip(SV,('seo','ads','ai'))))
    return f'''<section class="sv-in" id="services"><div class="wrap"><div class="hd"><h2>One team for search, ads and AI answers</h2><p class="ld">The same people plan it, run it and report it, all in one dashboard.</p></div></div></section>
<section class="stage" data-stage aria-label="Our three services"><div class="pin"><div class="wrap"><div class="sv-n" hidden>'''+''.join(f'<button type="button"><span>{x[0]}</span><i></i></button>' for x in SV)+f'</div><div class="svs">{A}</div><p class="ex">Example screens, not client results.</p></div></div></section>'
def places(b):
    return '<section class="places"><div class="wrap"><h2>Where your customers look, we put you there</h2><ul>'+''.join(f'<li>{lg(b,n)}<span>{LG[n]}</span></li>' for n in('google','maps','instagram','facebook','openai','gemini','perplexity'))+'</ul></div></section>'
def dash(b):
    # the dashboard in 3D: one board and five parts. data-z is how high each part rises, in em
    ck='<svg class="tk" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12.500"/><path d="m8.500 14.500 3.800 3.800 7.400-8"/></svg>'
    cv='M4 226C70 220 96 206 150 202S240 190 290 168 380 156 430 124 520 104 570 64 640 42 692 22'
    ch=f'<svg class="ch" viewBox="0 0 700 250" aria-hidden="true"><g><path d="M0 60H700M0 122H700M0 184H700M0 246H700"/></g><path class="ar" d="{cv}V246H4Z"/><path class="ln" pathLength="1" d="{cv}"/></svg>'
    tg=lambda t,c:f'<b class="tg {c}">{t}</b>'
    ly=lambda c,x,y,w,h,z,t:f'<i class="shd" style="left:{x}em;top:{y}em;width:{w}em;height:{h}em"></i><div class="slb ly {c}" data-z="{z}" style="--z:{z};left:{x}em;top:{y}em;width:{w}em;height:{h}em"><div class="f">{t}</div></div>'
    ad=lambda k,t,c:pic(b,'ad-'+k,720,720)+tg(t,c)
    nv=''.join(f'<span{" class=on" if not i else ""}>{x}</span>' for i,x in enumerate(('Overview','SEO','Meta Ads','AI answers','Tasks')))
    ai=''.join(f'<li>{lg(b,k)}<span>{LG[k]}</span>{tg(t,c)}</li>' for k,t,c in(('openai','Names you','k'),('gemini','Names you','k'),('perplexity','Not yet','n')))
    ts=''.join(f'<li>{ck}<span>{t}</span></li>' for t in('Page title rewritten','Meta tracking verified','Menu page published'))
    return f'<section class="x1" id="dashboard"><div class="wrap"><h2>Everything we do, on one screen</h2></div><div class="bx"><div class="w3" data-board role="img" aria-label="An example RANKIO dashboard in 3D: visits from search, AI tools that name you, ads kept or paused, and finished tasks."><div class="bd"><div class="slb base"><div class="f"><div class="nvb"><b>RANKIO</b>{nv}</div></div></div>'+ly('',15,4,27,20.5,7,'<p class="vt">Visits from search</p>'+ch)+ly('',44,4,20,20.5,11,f'<p class="vt">Named in AI answers</p><ul class="wh3">{ai}</ul>')+ly('po',15,27.5,12.5,12.5,13,ad('burger','Keep','k'))+ly('po',29.5,27.5,12.5,12.5,6,ad('drink','Pause','h'))+ly('jobs',44,27.5,20,12.5,8,f'<ul class="ts">{ts}</ul>')+'</div></div></div><div class="wrap"><p class="nt">Example data, not client results.</p></div></section>'
DOC=[('Free audit','Within 48 hours','Your audit','We review your SEO, ads and tracking, and record what is broken, what is missing and what to fix first.',[('Home page title does not say what you sell','Fix first','hot'),('Purchase is counted twice in Meta','Fix first','hot'),('Service pages are slow on phones','Next',''),('Two pages compete for the same search','Later','')]),
('Growth plan','Week 1','Your 90-day plan','Priorities, budgets and reporting agreed with you before anything launches.',[('Technical fixes and tracking','Month 1',''),('Service pages and first ad set','Month 1',''),('Content programme and new creative','Month 2',''),('Expand what the data supports','Month 3','')]),
('Fix and build','Weeks 2 to 3','Your build list','Technical fixes, tracking setup, campaign builds and the first content and creative batch go live.',[('Titles and page structure corrected','Done','ok'),('Meta Pixel and Conversions API verified','Done','ok'),('First three service pages published','Done','ok'),('First ad creative batch','In review','')]),
('Optimise','Every week','Your weekly update','Test, measure, pause what underperforms and improve what works. All reported on your dashboard.',[('Ad with the product in use','Keep','ok'),('Ad with a long caption','Pause','hot'),('Service page, new opening line','Keep','ok'),('Audience built from past customers','Test next','')]),
('Scale carefully','From month 2','Your growth limits','Where the data supports it, we expand keywords, audiences and budgets, with clear limits agreed in advance.',[('Monthly ad budget ceiling','You set it',''),('Cost per sale we stop at','Agreed first',''),('New keywords','After pages rank',''),('New audiences','One at a time','')])]
def sheet(d,x=''):return f'<div class="sheet"{x}><header><h3>{d[2]}</h3><span>Sample</span></header><p>{d[3]}</p>{rows(d[4])}</div>'
def deck(b,h='From audit to growth, in five steps',link=True):
    T=''.join(f'<button role="tab" id="dt{i}" aria-controls="dp{i}" aria-selected="{str(i==0).lower()}"{"" if i==0 else " tabindex=-1"}><b>{d[0]}</b><span>{d[1]}</span></button>' for i,d in enumerate(DOC))
    S=''.join(sheet(d,f' role="tabpanel" id="dp{i}" aria-labelledby="dt{i}" tabindex="0"') for i,d in enumerate(DOC))
    return f'<section class="wh" id="process"><div class="wrap dk"><div><h2>{h}</h2><p class="ld">You hold something real at the end of every step. Pick one to see it.</p><div role="tablist" aria-label="Steps" aria-orientation="vertical">{T}</div>{more(b+"process/","See the full process") if link else ""}</div><div class="deck" data-deck>{S}</div></div></section>'
PR=[('SEO Foundations','$349','For local businesses and newer sites that need to be found on Google.'),('SEO + Meta Ads','$749','Search and paid campaigns, run as one plan.'),('Growth Partner','$1,899','For established brands that need a senior team across SEO and Meta Ads.')]
def prices(b):
    return '<section><div class="wrap"><div class="hd"><h2>Plans that start small</h2><p class="ld">Prices are indicative. Your exact quote follows the free audit, and you pay your ad spend directly to Meta.</p></div><ul class="pl">'+''.join(f'<li><a href="{b}plans/"><h3>{n}</h3><p>{w}</p><b>{p}<small>a month</small></b>{I("go",2)}</a></li>' for n,p,w in PR)+'</ul></div></section>'
def facts(b):
    L=[('Opening hours','Open late, call us','Monday to Sunday, 5pm to 11pm'),('Prices','Great value for everyone','Mains from $14 to $26'),('What you do','A place like no other','Italian restaurant with 60 seats')]
    return '<section class="wh"><div class="wrap"><div class="hd"><h2>Built to be quoted</h2><p class="ld">AI tools name the businesses they can read clearly. We turn vague lines into facts a machine can find and a person can trust.</p></div><ul class="fx">'+''.join(f'<li><h3>{t}</h3><p class="was"><span class="sr">Before: </span><s>{a}</s></p><p class="now"><span class="sr">After: </span>{z}</p></li>' for t,a,z in L)+'</ul><p class="nt fxn">Example wording, not a client.</p></div></section>'
fq=rd(f'{O}/faq/index.html');FQ=re.findall(r'<div class="faq rv"><button class="q"[^>]*>(.*?)<span.*?<div class="a"[^>]*><p>(.*?)</p></div></div>',fq,re.S);assert len(FQ)==6
FQ=[(q,a.replace(' — ',', ').replace('Growth and Scale plans','SEO + Meta Ads and Growth Partner plans')) for q,a in FQ]
def faq(b,find=False):
    L=''.join(f'<div class="faq"><h3><button class="q" aria-expanded="false" aria-controls="faq-a{i}">{q}<span class="plus" aria-hidden="true"></span></button></h3><div class="a" id="faq-a{i}"><p>{a.replace("../",b)}</p></div></div>' for i,(q,a) in enumerate(FQ,1))
    f=f'<form class="find" role="search">{I("search",2)}<label class="sr" for="faqFind">Search the questions</label><input id="faqFind" type="search" autocomplete="off" placeholder="Try: contract, cost, results"></form><p class="hits" id="faqHits" role="status" aria-live="polite"></p>' if find else ''
    L=re.split(r'(?=<div class="faq">)',L)[1:]
    return f'''<section class="wh" id="faq"><div class="wrap"><div class="hd"><h2>Questions clients ask first</h2><div><p class="ld">Contracts, ownership, results and cost. Anything else, write to <a href="mailto:hello@rankio.agency">hello@rankio.agency</a>.</p>{f}</div></div><div class="faqs"><div>{"".join(L[:3])}</div><div>{"".join(L[3:])}</div></div></div></section>'''
def ask(b):
    return f'''<section class="enq"><div class="wrap"><div class="eq"><picture><source srcset="{b}assets/img/mascot.avif" type="image/avif"><img src="{b}assets/img/mascot.webp" width="548" height="426" loading="lazy" decoding="async" alt=""></picture><h2>Get your free audit before your competitors do</h2><p>A recorded review of your SEO, Meta Ads and tracking, with the priority fixes for your business. Free, specific to your site, and yours to keep either way.</p><a class="btn" href="{b}audit/">{AUDIT}{I("go",2)}</a></div></div></section>'''
def op(h,p,a,art=''):
    return f'<section class="top-h{" has" if art else ""}"><div class="wrap"><div><h1>{h}</h1><p class="ld">{p}</p><div class="acts">{a}</div></div>{art}</div></section>'
def lst(L):return '<ul class="ls">'+''.join(f'<li><h3>{x[0]}</h3><p>{x[-1]}</p></li>' for x in L)+'</ul>'
def two(h,p,L,c='',i=''):return f'<section class="{c}"{i}><div class="wrap split top"><div><h2>{h}</h2><p class="ld">{p}</p></div>{lst(L)}</div></section>'

def big(h,p,L,i=''):return f'<section class="big"{i}><div class="wrap"><div class="hd"><h2>{h}</h2><p class="ld">{p}</p></div><ul>'+''.join(f'<li><h3>{a}</h3><p>{z}</p></li>' for a,z in L)+'</ul></div></section>'
def duo(h,p,L):return f'<section class="duo"><div class="wrap"><div class="hd"><h2>{h}</h2><p class="ld">{p}</p></div><ul>'+''.join(f'<li><h3>{a}</h3><p>{z}</p></li>' for a,z in L)+'</ul></div></section>'
def way(h,p,L,i=''):return f'<section class="wh way"{i}><div class="wrap"><div class="hd"><h2>{h}</h2><p class="ld">{p}</p></div><ol>'+''.join(f'<li><b aria-hidden="true">{n}</b><h3>{a}</h3><p>{z}</p></li>' for n,(a,z) in enumerate(L,1))+'</ol></div></section>'
# ---- pages
def home():return places('')+stage('')+dash('')+deck('')+prices('')+faq('')+ask('')
BP=['biz-bag','biz-saas','biz-tooth']
KR=[('leather bag online','Online stores','For stores that need product pages found on Google and ads managed against margin, not just clicks.',['Product and category page SEO','Meta prospecting and retargeting','Creative testing for best sellers','Tracking checked across checkout']),
('best invoicing software','SaaS and software','For software businesses that need to be found on the pages that lead to trials, demos and sign-ups.',['Content clusters around buyer intent','Comparison and alternatives pages','Technical fixes for large sites','Reporting tied to sign-up pages']),
('dentist near me','Local services','For clinics, trades and local services that need enquiries they can count, at a cost they can see.',['Google Business Profile optimisation','Location-targeted Meta campaigns','Lead forms with clear follow-up','Call and form tracking set up'])]
SERV=op('Get found. Get chosen.','SEO, Meta Ads and AI search, run as one growth system.',btn('../audit/',AUDIT)+btn('../plans/','See plans','ln'))+stage('../',1)+'<section class="wh" id="results"><div class="wrap"><h2>Built for your kind of business</h2><ul class="bz">'+''.join(f'<li>{pic("../",BP[i],720,720,"bp")}<div><h3>{t}</h3><p>{p}</p><p class="bq">{lg("../","google")}<span><span class="sr">A search customers make: </span>{q}</span>{I("search",2)}</p><ul>'+''.join(f'<li>{x}</li>' for x in L)+'</ul></div></li>' for i,(q,t,p,L) in enumerate(KR))+'</ul></div></section><section><div class="wrap split top"><div><h2>What we control, and what we don’t</h2><p class="ld">We will always say plainly which is which.</p></div><div class="two"><div><h3>Ours to deliver</h3><ul><li>The audit, the plan and the tasks we agree with you</li><li>Technical fixes, content and campaign builds</li><li>Weekly optimisation and clear reporting on every task</li></ul></div><div><h3>Depends on more than us</h3><ul><li>Your budget, your offer and how quickly you approve work</li><li>Competitor activity and search or platform changes</li><li>Demand in your market at the time</li></ul></div></div></div></section>'+ask('../')
INC=[('Schema markup','Structured data that helps search engines and AI tools read your pages correctly.'),('Entity SEO','Your brand, services and expertise connected clearly, so AI tools know what you do.'),('Semantic content structure','Pages written and structured so answers can be found, quoted and cited.'),('Citation-ready answers','Clear, factual answers on your site that AI tools can quote with confidence.'),('AI-visibility reporting','Regular reporting on where and how AI tools mention your brand.')]
HOW=[('AI-visibility audit','We check where AI tools already mention you, and where they don’t.'),('Entity and schema setup','Structured data and clear brand entities, fixed first.'),('Answer-ready content','Pages written so AI tools can find, quote and cite them.'),('Report and refine','AI mentions, traffic and next steps in one dashboard.')]
AEO=op('Be the answer','Answer Engine and Generative Engine Optimisation: work that helps AI tools find, understand and cite your brand.',btn('../../audit/',AUDIT)+btn('#how-h','See how it works','ln'),s_ai('../../'))+duo('Two jobs, one goal','Search no longer ends at a list of links.',[('Answer Engine Optimisation','Work that helps your answers show up in Google AI Overviews and featured snippets, above the blue links.'),('Generative Engine Optimisation','Work that helps ChatGPT, Perplexity and Gemini cite your brand when your customers ask them first.')])+facts('../../')+two('What’s included','Your quote is confirmed after the free audit, based on your site and market.',INC)+way('How it works','Four steps, in this order.',HOW,' id="how-h"')+ask('../../')
PROC=op('Always know what’s next','Five steps, agreed in advance and reported in plain language.',btn('../audit/',AUDIT))+deck('../','What you hold at each step',False)+'<section id="team"><div class="wrap"><div class="hd"><h2>The roles on your account</h2><p class="ld">You deal with the people doing the work, not an account-manager relay.</p></div><div class="kr">'+''.join(f'<article>{I(i,1.600)}<h3>{t}</h3><p>{p}</p><ul>'+''.join(f'<li>{x}</li>' for x in L)+'</ul></article>' for i,t,p,L in(('search','SEO','Your audit, keyword plan and content programme, plus the technical health of your site.',['Technical SEO','Content strategy','E-commerce SEO']),('horn','Meta Ads','Facebook and Instagram campaigns built and optimised, with tracking verified before spend begins.',['Meta Ads','Creative testing','Conversion tracking']),('chart','Strategy and reporting','SEO and paid media connected into one 90-day plan, with your dashboard and monthly strategy calls.',['Strategy','Analytics','Reporting'])))+'</div></div></section>'+big('Four commitments, in writing','Before any work begins.',[('Specialist-led work','The people who plan your strategy are the people who do the work. Your account is not handed down a chain.'),('Transparent reporting','A dashboard and a monthly report on every plan, with weekly progress updates on SEO + Meta Ads and Growth Partner plans. You can see every task, link and budget decision.'),('No lock-in after 90 days','After the first 90 days, plans run month to month. We would rather keep clients with good work than with paperwork.'),('Account ownership','Ad accounts, content, data and dashboards are set up in your name and stay yours if you ever leave.')],' id="why"')+ask('../')
# plans: names, prices and lists are read from v14
pg=rd(f'{O}/plans/index.html');PL=re.findall(r'<div class="plan[^"]*">.*?<h3>(.*?)</h3><p class="who">(.*?)</p><p class="plan-price">(.*?)<span>.*?<p class="quote-note">(.*?)</p>\s*<ul>(.*?)</ul>\s*<p class="plan-report">(.*?)</p>',pg,re.S);assert len(PL)==3
nd=lambda s:re.sub(r'\s—\s',', ',s)
def plan(i,x):
    n,w,p,q,u,r=x;L=re.findall(r'<li([^>]*)>(.*?)</li>',u,re.S);Z=[]
    for a,t in L:
        t=re.sub(r'<span class="sr-only">.*?</span>|<svg.*?</svg>|<[^>]+>','',t,flags=re.S).strip();off=bool(re.search(r'off|no|not|mute|dim',a));Z.append((off,t))
    X=[t for f,t in Z if not f];N=[t for f,t in Z if f]
    return f'<article class="plan{" top" if i==1 else ""}"><div><h3>{n}</h3><p class="pr">{p}<small>a month</small></p><p>{nd(w)}</p></div><ul>{"".join(f"<li>{I(chr(111)+chr(107),2.2)}{t}</li>" for t in X)}<li>{I("ok",2.2)}{r}</li></ul><div class="pf">{btn("../audit/",AUDIT,"" if i==1 else "ln")}<p class="nt">{"Not included: "+" or ".join(N).replace("Dedicated","dedicated")+". " if N else ""}{nd(q)}</p></div></article>'
QF=[(a,nd(b)) for a,b in re.findall(r'<div class="qf-item"><b>(.*?)</b><span>(.*?)</span>',pg,re.S)];assert len(QF)==4
cz=pg[pg.index('<div class="calc">'):pg.index('</section>',pg.index('<div class="calc">'))];SL=re.findall(r'<div class="slider-row">.*?</div>',cz,re.S);assert len(SL)==6
CO=cz[cz.index('<div class="calc-rows">'):cz.index('<a class="btn')]
PLAN=op('Clear plans. No surprises.','Pick the level that matches where you are today. Your exact quote is confirmed after your free audit.',btn('../audit/',AUDIT)+btn('#pricing','See the plans','ln'))+f'<section id="pricing"><div class="wrap"><div class="hd"><h2>Pick the level that fits</h2><p class="ld">Prices are indicative and quoted after your free audit. You pay your ad spend directly to Meta, and we never mark it up.</p></div><div class="plans">{"".join(plan(i,x) for i,x in enumerate(PL))}</div></div></section>'+two('What affects your quote','Four things, and you see the full breakdown before you commit to anything.',QF,'wh')+f'<section><div class="wrap est"><h2>Model your own scenario</h2><p class="ld">Set every number yourself. This is a planning tool, not a promise or a forecast.</p><div class="calc-g"><div class="calc">{"".join(SL)}</div><div class="calc-out"><p>A modelled month, from the numbers you set</p><b class="tot" id="calcTotal">$2,760 – $4,600</b>{CO}<p class="nt">Real outcomes vary by market, offer and budget. Your free audit replaces these assumptions with your own account data.</p>{btn("../audit/",AUDIT)}</div></div></div></section>'+ask('../')
FAQP=op('Ask the hard questions','Contracts, ownership, results and cost, answered before you commit.',btn('../audit/',AUDIT))+faq('../',True)+ask('../')
ag=rd(f'{O}/audit/index.html');F=ag[ag.index('<form class="audit'):ag.index('</form>',ag.index('<form class="audit'))+7];FS=re.search(r"<script>\(function\(\)\{\['fService'.*?</script>",ag,re.S)[0]
F=re.sub(r'<h3>.*?</h3>.*?(?=<div class="form-summary")','<h2>Your request</h2><p class="nt">Takes about a minute.</p>',F,count=1,flags=re.S);F=re.sub(r'(Send My Audit Request)\s*<span class="arr".*?</span>','Send my audit request',F,flags=re.S).replace(' rv rv-d1','').replace(' — ',', ').replace('class="btn btn-green"','class="btn"').replace('class="btn btn-copy"','class="btn ln"').replace(' style="flex:1;justify-content:center"','')
AUD=op('See what’s holding you back','A recorded review of your SEO, Meta Ads and tracking within 48 hours. Yours to keep either way.','')+f'<section id="audit"><div class="wrap split top aud"><div><h2>What you get</h2>{lst([("A recorded video","A specialist goes through your site, not an automated report."),("Fixes in order","The first things to repair, ranked by likely impact."),("No sales call","Unless you ask for one.")])}{sheet(DOC[0])}</div>{F}</div></section>{FS}'

MAIN={'services':SERV,'services/aeo-geo':AEO,'process':PROC,'plans':PLAN,'faq':FAQP,'audit':AUD}
NAV=[('','Home'),('services/','Services'),('plans/','Plans'),('process/','Process'),('faq/','FAQ')]
LOGO=re.search(r'file/[\w.]+',re.search(r'logo-mark.*?src="([^"]+)',rd(f'{O}/index.html'),re.S)[1])[0]
def head(b,p):
    sec=p.split('/')[0];N=''.join(f'<a href="{b+h or "./"}"{" aria-current=page class=active" if h.strip("/")==sec else ""}>{t}</a>' for h,t in NAV)
    up='<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 8.5l7-7M3.2 1.5h5.3v5.3"/></svg>'
    lg=f'<a class="logo" href="{b or "./"}" aria-label="RANKIO home"><img src="{b}assets/{LOGO}" width="40" height="40" alt=""><span><b>RANKIO</b><small>Be Seen. Be Chosen.</small></span></a>'
    return f'''<a class="skip" href="#main">Skip to content</a><header id="nav"><div class="nav-in">{lg}<nav class="nav-links" aria-label="Main navigation">{N}</nav><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">{I("menu",2)}</button></div></header><div class="menu" id="mobileMenu"><nav aria-label="Mobile navigation">{N}<a href="{b}audit/">{AUDIT}{up}</a></nav><p class="m-mail">Questions? <a href="mailto:hello@rankio.agency">hello@rankio.agency</a></p></div>'''
def foot(b):
    C=[('Pages',[(b+h or './',t) for h,t in NAV]),('Services',[(b+'services/','SEO'),(b+'services/#ads','Meta Ads'),(b+'services/aeo-geo/','AEO and GEO'),(b+'audit/','Free audit')]),('Support',[(b+'process/','How we work'),('mailto:hello@rankio.agency','Contact'),('https://www.instagram.com/getrankio/','Instagram')]),('Legal',[(b+'privacy/','Privacy'),(b+'terms/','Terms'),(b+'cookies/','Cookies')])]
    x=lambda h:' target="_blank" rel="noopener"' if h.startswith('http') else ''
    cols=''.join(f'<nav aria-label="{t}"><h2>{t}</h2>'+''.join(f'<a href="{h}"{x(h)}>{n}</a>' for h,n in L)+'</nav>' for t,L in C)
    return f'''<footer data-foot><div class="wrap"><div class="f-card"><form class="f-news" id="newsForm" novalidate><div><h2>SEO and Meta Ads tips, monthly</h2><p>One short email a month with practical ideas to help your business get seen and chosen. Unsubscribe anytime.</p></div><div><label for="newsEmail">Email address</label><div class="ln-f"><input id="newsEmail" type="email" autocomplete="email" placeholder="you@company.com" required aria-describedby="err-newsEmail"><button type="submit" class="btn" id="newsSubmit">Subscribe</button></div><p class="err" id="err-newsEmail" hidden></p><div class="ok" id="newsOk" role="status" aria-live="polite"></div><p class="nt">Opens your email app, nothing is sent until you press send. By subscribing you agree to our <a href="{b}privacy/">Privacy Policy</a>.</p></div></form><div class="f-mid"><div class="f-id"><a class="logo" href="{b or "./"}" aria-label="RANKIO home"><img src="{b}assets/{LOGO}" width="44" height="44" loading="lazy" alt=""><b>RANKIO</b></a><p>Specialist-led SEO and Meta Ads for growing businesses.</p><div class="soc"><a href="https://www.instagram.com/getrankio/" target="_blank" rel="noopener" aria-label="RANKIO on Instagram">{ic('<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><path d="M16.6 7.4h.01"/>')}</a><a href="mailto:hello@rankio.agency" aria-label="Email RANKIO">{I("mail")}</a></div></div><div class="fcols">{cols}</div></div><div class="f-bot"><p class="cr">© 2026 RANKIO. All rights reserved. Google, Meta, Instagram, Facebook, ChatGPT, Gemini and Perplexity are trademarks of their owners, shown to name the places we work on.</p><a class="totop" href="#main">Back to top{I("go",2)}</a></div></div></div></footer>'''

for p in('','services','services/aeo-geo','plans','process','faq','audit','privacy','terms','cookies'):
    s=rd(f'{O}/{p+"/" if p else ""}index.html');b='../'*(p.count('/')+1 if p else 0)
    h=s[:s.index('<body')];h=re.sub(r'<link rel="preload"[^>]*>|<link rel="stylesheet"[^>]*>\s*','',h).replace('name="color-scheme" content="light"','name="color-scheme" content="light"').replace('name="theme-color" content="#C48A06"','name="theme-color" content="#ffffff"')
    pre=f'<link rel="preload" as="font" type="font/woff2" crossorigin href="{b}assets/{FM}">'
    if not p:pre+=f'<link rel="preload" as="font" type="font/woff2" crossorigin href="assets/{FA}"><link rel="preload" as="image" type="image/avif" href="assets/img/cheetah.avif" fetchpriority="high">'
    h=h.replace('</head>',f'{pre}<style>{inl(b)}</style>\n</head>')
    if not p:
        a=s.index('<div class="ghero"');m=s[a:s.index('<div class="x-prom"')]+home()
    elif p in MAIN:m=MAIN[p]
    else:
        ar=re.search(r'<article class="legal-card">(.*?)</article>',s,re.S)[1];m=f'<section class="legal"><div class="wrap">{ar}</div></section>'
    wr(f'{R}/{p+"/" if p else ""}index.html',h+f'<body{"" if p else " class=home"}>\n{head(b,p)}\n<main id="main">{m}</main>\n{foot(b)}\n<script src="{b}assets/site.js?v={V}" defer></script><script type="speculationrules">{{"prefetch":[{{"where":{{"href_matches":"/*"}},"eagerness":"moderate"}}]}}</script>\n</body>\n</html>\n')
allc=css+''.join(rd(os.path.join(d,f)) for d,_,F in os.walk(R) for f in F if f=='index.html')
for f in('sora-logo','jetbrains-nav'):shutil.copy(f'{H}/font/{f}.woff2',f'{R}/assets/file/')
for f in used(allc)|{LOGO}:
    if not os.path.exists(f'{R}/assets/{f}') and os.path.exists(f'{O}/assets/{f}'):shutil.copy(f'{O}/assets/{f}',f'{R}/assets/{f}')
print('built',V,len(css)//1024,'KB css, hero rules',len(HERO)//1024,'KB')
