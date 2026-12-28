#!/usr/bin/env python3
"""Builds v15. Run: python3 src/build.py  (v14 is only read, never changed).
From v14: the page heads, the hero, the audit form, the plans, the estimator, the FAQ and the legal text.
Everything else (header, sections, footer, styles, demos) is written here, in site.css and in site.js."""
import re,os,shutil,json,math
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);O=os.path.join(os.path.dirname(R),'rankio-v28-glass-v14-staging');V='15f'
rd=lambda p:open(p,encoding='utf-8').read()
def wr(p,s):
    os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w',encoding='utf-8').write(s)
shutil.rmtree(f'{R}/assets',ignore_errors=True);os.makedirs(f'{R}/assets/file')
for f in('favicon.svg','og-share.png','rankio-seo-checklist.pdf','js-1.js'):shutil.copy(f'{O}/assets/{f}',f'{R}/assets/{f}')
shutil.copytree(f'{O}/assets/photo',f'{R}/assets/photo');shutil.copy(f'{H}/font/dm-sans-latin-wght-normal.woff2',f'{R}/assets/file/dm-sans.woff2')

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
HC=re.search(r'--hero-cheetah:[^;}]+',old)[0];AN,MA=face('Anton'),face('Manrope')
HERO=hero(old)
css=rd(f'{H}/site.css').replace('/*HERO*/',f':root{{{HC};--x-ink:#1f140b;--x-white:#fffdf9;--x-honey-ink:#7d4f05}}\n{AN}\n{MA}\n{HERO}')
css=re.sub(r'/\*.*?\*/','',css,flags=re.S);css=re.sub(r'\n\s*\n+','\n',css);wr(f'{R}/assets/rankio.css',css)
shutil.copy(f'{H}/site.js',f'{R}/assets/site.js')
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
def win(title,body,tabs=(),cls='',note='Example'):
    T=''.join(f'<span{" class=on" if i==0 else ""}>{t}</span>' for i,t in enumerate(tabs))
    return f'<div class="win {cls}"><div class="win-h"><b>{title}</b>{f"<div class=win-t>{T}</div>" if T else ""}<small>{note}</small></div><div class="win-b">{body}</div></div>'
def rows(L):return '<ul class="rws">'+''.join(f'<li><span>{a}</span><i class="{c}">{b}</i></li>' for a,b,c in L)+'</ul>'
def res(c,ini,who,url,title,snip):return f'<li class="{c}"><span class="fv">{ini}</span><div><p class="u">{who}<small>{url}</small></p><p class="t">{title}</p><p class="s">{snip}</p></div></li>'
def serp(cls=''):
    return f'''<div class="serp {cls}" data-demo="serp" role="img" aria-label="Example search page. Your business climbs from the bottom of the list to the top."><div class="bar">{I("search",2)}<span data-f="q">dinner for two tonight</span><em></em></div><ol>{res("me","<span data-ini>Y</span>","<b data-name>Your business</b>","yourwebsite.com","<span data-name>Your business</span>: <span data-f=title>Book a table</span>","<span data-f=snip>See the menu, the wine list and tonight’s free tables.</span>")}{res("","A","<b data-f=r1>A booking app</b>","Listed on page one","<span data-f=t1>Tables near you, sorted by time</span>","Many places on one page, and no reason to pick yours.")}{res("","B","<b data-f=r2>The place next door</b>","Listed on page one","<span data-f=t2>Our menu and opening times</span>","A thin page that still ranks, because it answers the search.")}</ol></div>'''
def chat():
    return f'''<div class="chat" data-demo="chat" role="img" aria-label="Example AI chat. The assistant answers with your business and names its sources."><p class="ask" data-f="ask">Where should we eat tonight?</p><p class="rep" data-reply><b data-name>Your business</b> is a good place to start. <span data-f="why">Its menu, prices and opening hours are easy to check.</span></p><p class="src"><span>Sources</span><i class="on" data-name>Your business</i><i data-f="r1">A booking app</i></p><div class="bar ghost">Ask a follow-up</div></div>'''
def ads(b):
    return f'''<div class="ads"><figure class="ad" data-demo="ad"><figcaption><span class="fv" data-ini>Y</span><b data-name>Your business</b><small>Sponsored</small></figcaption><div class="ph" data-k="food"><img data-photo src="{b}assets/photo/food.webp" width="960" height="720" loading="lazy" decoding="async" alt=""></div><p class="cta"><span data-f="cta">Book now</span>{I("next",2.400)}</p></figure>{rows([("Product in use","Keep","ok"),("Long caption","Pause","hot"),("New opening line","Test next",""),("Past customers","Keep","ok")])}</div>'''
AUDITW=win('Your audit',rows([('Home page title does not say what you sell','Fix first','hot'),('Purchase is counted twice in Meta','Fix first','hot'),('Service pages are slow on phones','Next',''),('Two pages compete for the same search','Later',''),('No page answers “how much does it cost”','Next','')]),('All','SEO','Meta Ads','Tracking'))
TRACK=win('Tracking check','<ol class="trk" data-demo="track">'+''.join(f'<li class="{c}"><span>{I("ok",2.600)}</span><b>{a}</b><small>{d}</small></li>' for a,d,c in(('Product viewed','Received once',''),('Added to cart','Received once',''),('Checkout started','Received once',''),('Purchase','Was counted twice, now fixed','fix')))+'</ol>',('Website','Meta','Analytics'))
REPORT=win('Monthly report','<div class="rep-d"><section><h4>What we did</h4><p>Rewrote three service pages and replaced the ad with the long caption.</p></section><section><h4>What changed</h4><p>Which pages moved, which ads brought enquiries, and what each one cost.</p></section><section><h4>What happens next</h4><p>One new page, one new ad, and the budget limit you agreed.</p></section></div>',('Summary','SEO','Meta Ads'))
def zig(L):
    o='<div class="zig">'
    for k,(h,p,a,w) in enumerate(L):
        o+=f'<article class="zr"><div class="zt"><h3>{h}</h3><p>{p}</p>{a}</div><div class="zw">{w}</div></article>'
        if k<len(L)-1:o+=f'<svg class="wire{" b" if k%2 else ""}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M66 0C62 62 47 88 36 100"/></svg>'
    return o+'</div>'
KINDS=[('food','Restaurant'),('store','Online store'),('fashion','Fashion brand'),('clinic','Clinic or dentist'),('estate','Real estate'),('saas','Software'),('coach','Coach'),('home','Home services')]
def try_card():
    k=''.join(f'<label><input type="radio" name="rk-kind" value="{v}"{" checked" if i==0 else ""}><span>{t}</span></label>' for i,(v,t) in enumerate(KINDS))
    return f'''<section class="wrap try" id="try"><div class="try-c"><div class="try-l"><h2>See your name on page one</h2><p>Type it, pick your kind of business, and watch the search.</p><label class="lb" for="xName">Your business name</label><input id="xName" data-in-name type="text" maxlength="32" autocomplete="organization" placeholder="Type it here"><fieldset class="kinds"><legend>What do you do?</legend>{k}</fieldset></div><div class="try-r">{serp("lite")}<p class="nt">An illustration, not a client result. The name you type stays in your browser.</p></div></div></section>'''

# ---- the card grid
SEG='<div class="seg" data-seg><span class="on">SEO</span><span>Meta Ads</span><span>AEO</span></div>'
def lines():
    o=''
    for n in range(9):
        r=26+n*4.600;pts=[]
        for t in range(0,361,6):
            a=math.radians(t);q=r*(1+.16*math.sin(5*a+n*.100));pts.append(f'{80+q*math.cos(a):.1f} {80+q*math.sin(a):.1f}')
        o+=f'<path d="M{"L".join(pts)}Z"/>'
    return f'<svg class="rose" viewBox="0 0 160 160" aria-hidden="true">{o}</svg>'
def contour():
    o=''
    for n in range(20):
        r=62+n*7.200;pts=[]
        for t in range(0,361,4):
            a=math.radians(t);q=r*(1+.20*math.sin(2*a+.900)*(1-n*.020)+.110*math.sin(3*a+2+n*.040));pts.append(f'{260+q*math.cos(a):.1f} {260+q*math.sin(a):.1f}')
        o+=f'<path d="M{"L".join(pts)}Z" style="opacity:{1-n*.041:.2f}"/>'
    return f'<svg class="contour" viewBox="0 0 520 520" aria-hidden="true">{o}</svg>'
def cards():
    C=[('w5 v-plan',f'<div class="slab"><small>Your plan</small><b>90 days</b></div><ul class="tags"><li>{I("doc")}Month 1: fix</li><li>{I("horn")}Month 2: build</li><li>{I("chart")}Month 3: expand</li></ul>','One plan for three months','Priorities, budgets and reporting are agreed with you before anything launches.'),
    ('w3 v-rose',lines()+SEG,'One team, not three','The people who plan your strategy are the people who do the work.'),
    ('w4 v-orb',f'<svg class="orb" viewBox="0 0 320 180" aria-hidden="true"><ellipse cx="160" cy="90" rx="132" ry="62"/><ellipse cx="160" cy="90" rx="88" ry="38" stroke-dasharray="3 5"/></svg><b class="hub">You</b><i style="left:8%;top:18%">{I("horn")}Ad account</i><i style="right:6%;top:40%">{I("chart")}Data</i><i style="left:20%;bottom:10%">{I("doc")}Content</i>','Your accounts stay yours','Set up in your name, and yours to keep if you ever leave.'),
    ('w4 v-48','<div class="big"><small>Delivered within</small><b>48<span>hours</span></b></div><div class="grid">'+'<i></i>'*48+'</div>','Your audit, in two days','A recorded review with the first fixes in order. You keep it either way.'),
    ('w5 v-step','<div><small>Start with</small><b>$349</b><span>SEO Foundations</span></div><svg viewBox="0 0 120 12" aria-hidden="true"><path d="M2 6h112m-6-5 6 5-6 5"/></svg><div><small>Add ads for</small><b class="g">$749</b><span>SEO + Meta Ads</span></div>','Grow when it makes sense','Prices are a month, and indicative. Your exact quote follows the free audit.'),
    ('w3 v-pass',f'<div class="pass"><b>Month<br>to month</b><small>After day 90</small>{I("lock")}</div>','No lock-in','After 90 days you can pause or stop.')]
    return '<div class="grid6">'+''.join(f'<article class="fc {c}"><div class="fv-b">{v}</div><h3>{h}</h3><p>{p}</p></article>' for c,v,h,p in C)+'</div>'

# ---- the wall of questions
Q=[('dinner for two tonight','food','Restaurant','s'),('Where can I buy a good leather bag?','store','Online store','a'),('dentist near me','clinic','Clinic','s'),('Which invoicing tool suits a small team?','saas','Software','a'),('homes for sale near me','estate','Real estate','s'),('Who can fix my lights today?','home','Home services','a'),('black evening heels','fashion','Fashion brand','s'),('How do I find a trainer for a beginner?','coach','Coach','a'),('best invoicing software','saas','Software','s'),('Can you suggest a dentist for a nervous patient?','clinic','Clinic','a'),('electrician near me','home','Home services','s'),('Who should I talk to about buying a house here?','estate','Real estate','a')]
def wall():
    def card(q,k,t,w):return f'<li><p>{q}</p><span>{I("search" if w=="s" else "chat")}{t}, {"typed into search" if w=="s" else "asked to an AI tool"}</span></li>'
    o=''
    for c in range(3):
        L=''.join(card(*x) for x in Q[c::3]);o+=f'<div class="col"><ul>{L}</ul><ul aria-hidden="true">{L}</ul></div>'
    return f'<section class="wrap wall-s"><h2 class="mid">What your customers ask</h2><div class="wall" data-wall>{o}</div></section>'
def code(b,h='Built to be quoted',link=True):
    a=btn(f'{b}services/aeo-geo/','Explore AEO and GEO','wh') if link else btn(f'{b}audit/',AUDIT,'wh')
    return f'''<section class="wrap split"><div><h2 class="xl">{h}</h2><p class="ld">AI tools name the businesses they can read clearly. We put your facts where a machine can find them, and in words a person would trust.</p>{a}</div><div class="code"><header><small>Example change</small><b>Say when you are open, so nobody has to guess.</b></header><p class="fn">{I("code",2)}your-website.html</p><pre><code><span>  "@type": "Restaurant",</span><span>  "name": "<i data-name>Your business</i>",</span><span class="del">- "hours": "Open late, call us"</span><span class="add">+ "openingHours": "Mo-Su 17:00-23:00",</span><span class="add">+ "priceRange": "$$"</span></code></pre></div></section>'''
def tiles():
    N=['search','horn','pin','chart','cart','cal','chat','mail','doc','code','link','img','tag','user','phone','star','play','lock','bolt','heart','globe','ig']
    return '<div class="tiles" aria-hidden="true">'+''.join('<div>'+''.join(f'<i>{I(N[(c*4+r*3)%len(N)],1.600)}</i>' for r in range(5))+'</div>' for c in range(7))+'</div>'
def bring(b):
    pl=''.join(f'<li><a href="{b}plans/">{n}<b>{p}</b></a></li>' for n,p in(('SEO Foundations','$349'),('SEO + Meta Ads','$749'),('Growth Partner','$1,899')))
    return f'''<section class="wrap split rule"><div><h2>Bring RANKIO to your website</h2><p class="ld">Send us your address. Within 48 hours you get a recorded review of your SEO, Meta Ads and tracking.</p>{btn(f"{b}audit/",AUDIT)}<div class="pl"><p><span>Plans, a month</span><a href="{b}plans/">Compare plans</a></p><ul>{pl}</ul></div></div>{tiles()}</section>'''
fq=rd(f'{O}/faq/index.html');FQ=re.findall(r'<div class="faq rv"><button class="q"[^>]*>(.*?)<span.*?<div class="a"[^>]*><p>(.*?)</p></div></div>',fq,re.S);assert len(FQ)==6
FQ=[(q,a.replace(' — ',', ')) for q,a in FQ]
def faq(b,find=False):
    L=''.join(f'<div class="faq"><h3><button class="q" aria-expanded="false" aria-controls="faq-a{i}"><small>0{i}</small>{q}<span class="plus" aria-hidden="true"></span></button></h3><div class="a" id="faq-a{i}"><p>{a.replace("../",b)}</p></div></div>' for i,(q,a) in enumerate(FQ,1))
    f=f'<form class="find" role="search">{I("search",2)}<label class="sr" for="faqFind">Search the questions</label><input id="faqFind" type="search" autocomplete="off" placeholder="Try: contract, cost, results"></form><p class="hits" id="faqHits" role="status" aria-live="polite"></p>' if find else ''
    return f'''<section class="wrap faqs rule" id="faq"><div class="fq-l"><h2>Questions clients ask first</h2><p>Contracts, ownership, results and cost.</p>{f}{contour()}</div><div class="fq-r">{L}<p class="fq-m"><span>More questions? <a href="mailto:hello@rankio.agency">hello@rankio.agency</a></span></p></div></section>'''
def ask(b):
    k=''.join(f'<label><input type="radio" name="help" value="{v}"{" checked" if i==0 else ""}><span>{v}</span></label>' for i,v in enumerate(('SEO + Meta Ads','SEO only','Meta Ads only','Not sure yet')))
    return f'''<section class="wrap enq rule"><h2 class="mid">Tell us about your website</h2><p class="ld">Free, recorded, and yours to keep, whether you hire us or not.</p><form action="{b}audit/" method="get"><div class="pill"><label class="sr" for="xSite">Your website address</label><input id="xSite" name="site" type="text" inputmode="url" autocomplete="url" placeholder="yourwebsite.com"><button class="btn wh" type="submit">{AUDIT}</button></div><fieldset class="kinds c"><legend class="sr">What do you need help with?</legend>{k}</fieldset></form><p class="nt">Next, we ask for your name and email.</p></section>'''
def op(h,p,a,extra=''):
    return f'<section class="top-h"><div class="wrap"><h1>{h}</h1><p class="ld">{p}</p><div class="acts">{a}</div>{extra}</div><div class="arc" aria-hidden="true"></div></section>'
def lst(L,w=False):
    return '<ol class="ls">'+''.join(f'<li><small>0{i}</small><div><h3>{x[0]}</h3><p>{x[-1]}</p></div>{f"<b>{x[1]}</b>" if w else ""}</li>' for i,x in enumerate(L,1))+'</ol>'

# ---- pages
S_AUDIT=('Your site, checked','A recorded review of your SEO, ads and tracking. It says what is broken, what is missing and what to fix first.')
S_SEO=('Higher on Google','Technical fixes, pages written for buyers, and links earned through real editorial placements.')
S_AD=('Ads that keep learning','Facebook and Instagram campaigns with structured testing. We keep what works and pause what does not, every week.')
S_AI=('Named in the answer','People now ask ChatGPT, Perplexity and Gemini first. We make your facts easy for them to find and cite.')
S_TR=('Sales you can trace','We set up and check your tracking before spend begins, so a sale is counted once and in the right place.')
S_RE=('Reports in plain words','You see what was done, what changed and what happens next. No screenshots to decode.')
def home():return try_card()+f'<section class="wrap" id="services"><h2 class="mid">Inside RANKIO</h2>{zig([(*S_AUDIT,more("audit/",AUDIT),AUDITW),(*S_SEO,more("services/","Explore SEO"),win("Search",serp(),("All","Maps","Images"))),(*S_AD,more("services/#ads","Explore Meta Ads"),win("Ad test",ads(""),("Creative","Audience"))),(*S_AI,more("services/aeo-geo/","Explore AEO and GEO"),win("AI answer",chat())),(*S_TR,more("process/","See the process"),TRACK),(*S_RE,more("plans/","See what each plan includes"),REPORT)])}</section><section class="wrap"><h2 class="mid">How the work runs</h2>{cards()}</section>'+wall()+code('')+bring('')+faq('')+ask('')
KR=[('store','Leather clutch bag','Online stores','For stores that need product pages found on Google and ads managed against margin, not just clicks.',['Product and category page SEO','Meta prospecting and retargeting','Creative testing for best sellers','Tracking checked across checkout']),
('saas','Computer keyboard','SaaS and software','For software businesses that need to be found on the pages that lead to trials, demos and sign-ups.',['Content clusters around buyer intent','Comparison and alternatives pages','Technical fixes for large sites','Reporting tied to sign-up pages']),
('home','Table lamp','Local services','For clinics, trades and local services that need enquiries they can count, at a cost they can see.',['Google Business Profile optimisation','Location-targeted Meta campaigns','Lead forms with clear follow-up','Call and form tracking set up'])]
SERV=op('Get found. Get chosen.','SEO, Meta Ads and AI search, run as one growth system.',btn('../audit/',AUDIT)+btn('../plans/','See plans','ln'))+f'<section class="wrap"><h2 class="mid">What we do</h2>{zig([(*S_SEO,more("../audit/",AUDIT),win("Search",serp(),("All","Maps","Images"))),(*S_AD,more("../plans/","See plans"),win("Ad test",ads("../"),("Creative","Audience"))),(*S_AI,more("aeo-geo/","Explore AEO and GEO"),win("AI answer",chat())),(*S_TR,more("../process/","See the process"),TRACK)])}</section><section class="wrap" id="results"><h2 class="mid">Built for your kind of business</h2><div class="kr">'+''.join(f'<article class="fc"><div class="tone"><img src="../assets/photo/{k}.webp" width="960" height="720" loading="lazy" decoding="async" alt="{a}"></div><h3>{t}</h3><p>{p}</p><ul>'+''.join(f'<li>{x}</li>' for x in L)+'</ul></article>' for k,a,t,p,L in KR)+'</div></section><section class="wrap split top rule"><div><h2>What we control, and what we don’t</h2><p class="ld">We will always say plainly which is which.</p></div><div class="two"><div><h3>Ours to deliver</h3><ul><li>The audit, the plan and the tasks we agree with you</li><li>Technical fixes, content and campaign builds</li><li>Weekly optimisation and clear reporting on every task</li></ul></div><div><h3>Depends on more than us</h3><ul><li>Your budget, your offer and how quickly you approve work</li><li>Competitor activity and search or platform changes</li><li>Demand in your market at the time</li></ul></div></div></section>'+ask('../')
SERV=SERV.replace('<article class="zr"><div class="zt"><h3>Ads that keep','<article class="zr" id="ads"><div class="zt"><h3>Ads that keep')
INC=[('Schema markup','Structured data that helps search engines and AI tools read your pages correctly.'),('Entity SEO','Your brand, services and expertise connected clearly, so AI tools know what you do.'),('Semantic content structure','Pages written and structured so answers can be found, quoted and cited.'),('Citation-ready answers','Clear, factual answers on your site that AI tools can quote with confidence.'),('AI-visibility reporting','Regular reporting on where and how AI tools mention your brand.')]
HOW=[('AI-visibility audit','We check where AI tools already mention you, and where they don’t.'),('Entity and schema setup','Structured data and clear brand entities, fixed first.'),('Answer-ready content','Pages written so AI tools can find, quote and cite them.'),('Report and refine','AI mentions, traffic and next steps in one dashboard.')]
AEO=op('Be the answer','Answer Engine and Generative Engine Optimisation: work that helps AI tools find, understand and cite your brand.',btn('../../audit/',AUDIT)+btn('#how-h','See how it works','ln'))+f'<section class="wrap"><h2 class="mid">AEO and GEO, side by side</h2>{zig([("Answer Engine Optimisation","Work that helps your answers show up in Google AI Overviews and featured snippets, above the blue links.",more("../../audit/",AUDIT),win("Search",serp(),("All","Maps","Images"))),("Generative Engine Optimisation","Work that helps ChatGPT, Perplexity and Gemini cite your brand when your customers ask them first.",more("#how-h","See how it works"),win("AI answer",chat()))])}</section>'+code('../../',link=False)+f'<section class="wrap split top rule"><div><h2>What’s included</h2><p class="ld">Your quote is confirmed after the free audit, based on your site and market.</p></div>{lst(INC)}</section><section class="wrap split top rule"><div><h2 id="how-h">How it works</h2><p class="ld">Four steps, in this order.</p></div>{lst(HOW)}</section>'+ask('../../')
def dw(t,L,n):return win(t,rows(L),(n,))
PROC=op('Always know what’s next','Five steps, agreed in advance and reported in plain language.',btn('../audit/',AUDIT))+f'<section class="wrap" id="process"><h2 class="mid">From audit to scale</h2>'+zig([
('Free audit','We review your SEO, ads and tracking, and record what is broken, what is missing and what to fix first.','<p class="wn">Within 48 hours</p>',AUDITW),
('Growth plan','A 90-day plan with priorities, budgets and reporting agreed with you before anything launches.','<p class="wn">Week 1</p>',dw('Your 90-day plan',[('Technical fixes and tracking','Month 1',''),('Service pages and first ad set','Month 1',''),('Content programme and new creative','Month 2',''),('Expand what the data supports','Month 3','')],'Timeline')),
('Fix and build','Technical fixes, tracking setup, campaign builds and the first content and creative batch go live.','<p class="wn">Weeks 2 to 3</p>',dw('Your build list',[('Titles and page structure corrected','Done','ok'),('Meta Pixel and Conversions API verified','Done','ok'),('First three service pages published','Done','ok'),('First ad creative batch','In review','')],'Tasks')),
('Optimise','Test, measure, pause what underperforms and improve what works. All reported on your dashboard.','<p class="wn">Every week</p>',win('Ad test',ads('../'),('Creative','Audience'))),
('Scale carefully','Where the data supports it, we expand keywords, audiences and budgets, with clear limits agreed in advance.','<p class="wn">From month 2</p>',dw('Your growth limits',[('Monthly ad budget ceiling','You set it',''),('Cost per sale we stop at','Agreed first',''),('New keywords','After pages rank',''),('New audiences','One at a time','')],'Limits'))])+'''</section><section class="wrap" id="team"><h2 class="mid">The roles on your account</h2><p class="ld ce">You deal with the people doing the work, not an account-manager relay.</p><div class="kr">'''+''.join(f'<article class="fc tx">{I(i,1.600)}<h3>{t}</h3><p>{p}</p><ul>'+''.join(f'<li>{x}</li>' for x in L)+'</ul></article>' for i,t,p,L in(('search','SEO','Your audit, keyword plan and content programme, plus the technical health of your site.',['Technical SEO','Content strategy','E-commerce SEO']),('horn','Meta Ads','Facebook and Instagram campaigns built and optimised, with tracking verified before spend begins.',['Meta Ads','Creative testing','Conversion tracking']),('chart','Strategy and reporting','SEO and paid media connected into one 90-day plan, with your dashboard and monthly strategy calls.',['Strategy','Analytics','Reporting'])))+'</div></section><section class="wrap split top rule" id="why"><div><h2>Four commitments, in writing</h2><p class="ld">Before any work begins.</p></div>'+lst([('Specialist-led work','The people who plan your strategy are the people who do the work. Your account is not handed down a chain.'),('Transparent reporting','A dashboard and a monthly report on every plan, with weekly progress updates on Growth and Scale plans. You can see every task, link and budget decision.'),('No lock-in after 90 days','After the first 90 days, plans run month to month. We would rather keep clients with good work than with paperwork.'),('Account ownership','Ad accounts, content, data and dashboards are set up in your name and stay yours if you ever leave.')])+'</section>'+ask('../')
# plans: names, prices and lists are read from v14
pg=rd(f'{O}/plans/index.html');PL=re.findall(r'<div class="plan[^"]*">.*?<h3>(.*?)</h3><p class="who">(.*?)</p><p class="plan-price">(.*?)<span>.*?<p class="quote-note">(.*?)</p>\s*<ul>(.*?)</ul>\s*<p class="plan-report">(.*?)</p>',pg,re.S);assert len(PL)==3
nd=lambda s:re.sub(r'\s—\s',', ',s)
def plan(i,x):
    n,w,p,q,u,r=x;L=re.findall(r'<li([^>]*)>(.*?)</li>',u,re.S);o=''
    for a,t in L:
        t=re.sub(r'<span class="sr-only">.*?</span>|<svg.*?</svg>|<[^>]+>','',t,flags=re.S).strip();off=bool(re.search(r'off|no|not|mute|dim',a));o+=f'<li{" class=off" if off else ""}>{I("no" if off else "ok",2.200)}{"<span class=sr>Not included: </span>" if off else ""}{t}</li>'
    return f'<article class="plan{" top" if i==1 else ""}"><h3>{n}</h3><p>{nd(w)}</p><p class="pr">{p}<small>a month</small></p><p class="nt">{nd(q)}</p>{btn("../audit/",AUDIT,"" if i==1 else "ln")}<ul>{o}</ul><p class="rp">{r}</p></article>'
QF=[(a,nd(b)) for a,b in re.findall(r'<div class="qf-item"><b>(.*?)</b><span>(.*?)</span>',pg,re.S)];assert len(QF)==4
cz=pg[pg.index('<div class="calc">'):pg.index('</section>',pg.index('<div class="calc">'))];SL=re.findall(r'<div class="slider-row">.*?</div>',cz,re.S);assert len(SL)==6
CO=cz[cz.index('<div class="calc-rows">'):cz.index('<a class="btn')]
PLAN=op('Clear plans. No surprises.','Pick the level that matches where you are today. Your exact quote is confirmed after your free audit.',btn('../audit/',AUDIT)+btn('#pricing','See the plans','ln'))+f'<section class="wrap" id="pricing"><h2 class="mid">Pick the level that fits</h2><p class="ld ce">Prices are indicative and quoted after your free audit. You pay your ad spend directly to Meta, and we never mark it up.</p><div class="plans">{"".join(plan(i,x) for i,x in enumerate(PL))}</div></section><section class="wrap split top rule"><div><h2>What affects your quote</h2><p class="ld">Four things, and you see the full breakdown before you commit to anything.</p></div>{lst(QF)}</section><section class="wrap rule est"><h2>Model your own scenario</h2><p class="ld">Set every number yourself. This is a planning tool, not a promise or a forecast.</p><div class="calc-g"><div class="calc">{"".join(SL)}</div><div class="calc-out"><p>A modelled month, from the numbers you set</p><b class="tot" id="calcTotal">$2,760 – $4,600</b>{CO}<p class="nt">Real outcomes vary by market, offer and budget. Your free audit replaces these assumptions with your own account data.</p>{btn("../audit/",AUDIT)}</div></div></section>'+ask('../')
FAQP=op('Ask the hard questions','Contracts, ownership, results and cost, answered before you commit.',btn('../audit/',AUDIT))+faq('../',True)+ask('../')
ag=rd(f'{O}/audit/index.html');F=ag[ag.index('<form class="audit'):ag.index('</form>',ag.index('<form class="audit'))+7];FS=re.search(r"<script>\(function\(\)\{\['fService'.*?</script>",ag,re.S)[0]
F=re.sub(r'<h3>.*?</h3>.*?(?=<div class="form-summary")','<h2>Your request</h2><p class="nt">Takes about a minute.</p>',F,count=1,flags=re.S);F=re.sub(r'(Send My Audit Request)\s*<span class="arr".*?</span>','Send my audit request',F,flags=re.S).replace(' rv rv-d1','').replace(' — ',', ').replace('class="btn btn-green"','class="btn"').replace('class="btn btn-copy"','class="btn ln"').replace(' style="flex:1;justify-content:center"','')
AUD=op('See what’s holding you back','A recorded review of your SEO, Meta Ads and tracking within 48 hours. Yours to keep either way.','')+f'<section class="wrap split top aud" id="audit"><div><h2>What you get</h2>{lst([("A recorded video","A specialist goes through your site, not an automated report."),("Fixes in order","The first things to repair, ranked by likely impact."),("No sales call","Unless you ask for one.")])}{AUDITW}</div>{F}</section>{FS}'

MAIN={'services':SERV,'services/aeo-geo':AEO,'process':PROC,'plans':PLAN,'faq':FAQP,'audit':AUD}
NAV=[('','Home'),('services/','Services'),('plans/','Plans'),('process/','Process'),('faq/','FAQ')]
LOGO=re.search(r'file/[\w.]+',re.search(r'logo-mark.*?src="([^"]+)',rd(f'{O}/index.html'),re.S)[1])[0]
def head(b,p):
    sec=p.split('/')[0];N=''.join(f'<a href="{b+h or "./"}"{" aria-current=page class=active" if h.strip("/")==sec else ""}>{t}</a>' for h,t in NAV)
    lg=f'<a class="logo" href="{b or "./"}" aria-label="RANKIO home"><img src="{b}assets/{LOGO}" width="34" height="34" alt=""><span>RANKIO<small>Be Seen. Be Chosen.</small></span></a>'
    return f'''<a class="skip" href="#main">Skip to content</a><header id="nav">{lg}<nav aria-label="Main navigation">{N}</nav><a class="btn sm" href="{b}audit/"{" aria-current=page" if p=="audit" else ""}><span class="lg">{AUDIT}</span><span class="mn">Free audit</span></a><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">{I("menu",2)}</button></header><div class="menu" id="mobileMenu"><nav aria-label="Mobile navigation">{N}<a href="{b}audit/">{AUDIT}</a></nav></div>'''
def foot(b):
    C=[('Pages',[(b or './','Home'),(b+'services/','Services'),(b+'plans/','Plans'),(b+'process/','Process'),(b+'faq/','FAQ')]),('Services',[(b+'services/','SEO'),(b+'services/#ads','Meta Ads'),(b+'services/aeo-geo/','AEO and GEO'),(b+'audit/','Free audit')]),('Support',[(b+'faq/','Questions'),('mailto:hello@rankio.agency','Email us'),('https://www.instagram.com/getrankio/','Instagram')]),('Legal',[(b+'privacy/','Privacy'),(b+'terms/','Terms'),(b+'cookies/','Cookies'),(b+'credits/','Photo credits')])]
    x=lambda h:' target="_blank" rel="noopener"' if h.startswith('http') else ''
    cols=''.join(f'<nav aria-label="{t}"><h2>{t}</h2>'+''.join(f'<a href="{h}"{x(h)}>{n}</a>' for h,n in L)+'</nav>' for t,L in C)
    return f'''<footer><div class="wrap"><div class="ft"><a class="logo" href="{b or "./"}" aria-label="RANKIO home"><img src="{b}assets/{LOGO}" width="38" height="38" loading="lazy" alt=""><span>RANKIO</span></a><form id="newsForm" novalidate><label for="newsEmail">SEO and Meta Ads tips, once a month</label><div class="pill"><input id="newsEmail" type="email" autocomplete="email" placeholder="you@company.com" required aria-describedby="err-newsEmail"><button type="submit" class="btn wh" id="newsSubmit">Subscribe</button></div><p class="err" id="err-newsEmail" hidden></p><div class="ok" id="newsOk" role="status" aria-live="polite"></div><p class="nt">Opens your email app. By subscribing you agree to our <a href="{b}privacy/">Privacy Policy</a>.</p></form></div><div class="fcols">{cols}</div><p class="cr">© 2026 RANKIO. All rights reserved.</p></div><canvas id="land" aria-hidden="true"></canvas></footer>'''

for p in('','services','services/aeo-geo','plans','process','faq','audit','privacy','terms','cookies','credits'):
    s=rd(f'{O}/{p+"/" if p else ""}index.html');b='../'*(p.count('/')+1 if p else 0)
    h=s[:s.index('<body')];h=re.sub(r'<link rel="preload"[^>]*>|<link rel="stylesheet"[^>]*>\s*','',h).replace('name="color-scheme" content="light"','name="color-scheme" content="dark"').replace('name="theme-color" content="#C48A06"','name="theme-color" content="#120e0a"')
    pre=f'<link rel="preload" as="font" type="font/woff2" crossorigin href="{b}assets/file/dm-sans.woff2">'
    if not p:pre+=f'<link rel="preload" as="font" type="font/woff2" crossorigin href="assets/{FA}"><link rel="preload" as="image" href="assets/{CAT}" fetchpriority="high">'
    h=h.replace('</head>',f'{pre}<link rel="stylesheet" href="{b}assets/rankio.css?v={V}">\n</head>')
    if not p:
        a=s.index('<div class="ghero"');m=s[a:s.index('<div class="x-prom"')]+home()
    elif p in MAIN:m=MAIN[p]
    else:
        ar=re.search(r'<article class="legal-card">(.*?)</article>',s,re.S)[1];m=f'<section class="wrap legal">{ar}</section>'
    wr(f'{R}/{p+"/" if p else ""}index.html',h+f'<body{"" if p else " class=home"}>\n{head(b,p)}\n<main id="main">{m}</main>\n{foot(b)}\n<script src="{b}assets/js-1.js?v={V}" defer></script><script src="{b}assets/site.js?v={V}" data-base="{b}assets/photo/" defer></script>\n</body>\n</html>\n')
allc=css+''.join(rd(os.path.join(d,f)) for d,_,F in os.walk(R) for f in F if f=='index.html')
for f in used(allc)|{LOGO,'file/dm-sans.woff2'}:
    if not os.path.exists(f'{R}/assets/{f}') and os.path.exists(f'{O}/assets/{f}'):shutil.copy(f'{O}/assets/{f}',f'{R}/assets/{f}')
print('built',V,len(css)//1024,'KB css, hero rules',len(HERO)//1024,'KB')
