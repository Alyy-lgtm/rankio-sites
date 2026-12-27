#!/usr/bin/env python3
"""Builds v14 from v11. Run: python3 src/build.py  (v11 is only read, never changed).
Keeps v11's header, hero, forms, plans, estimator, FAQ and legal text; moves embedded images and fonts into files;
drops the smooth-scroll and scroll-effect libraries; replaces the sections below the hero."""
import re,os,base64,hashlib,glob,shutil,json
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);O=os.path.join(os.path.dirname(R),'rankio-v28-glass-v11-staging');V='14g'
for d in('assets','services','plans','process','faq','audit','privacy','terms','cookies','credits'):shutil.rmtree(f'{R}/{d}',ignore_errors=True)
for d in('assets/photo','assets/file'):os.makedirs(f'{R}/{d}')
rd=lambda p:open(p,encoding='utf8').read()
def wr(p,s):
    os.makedirs(os.path.dirname(p) or R,exist_ok=True);open(p,'w',encoding='utf8').write(s)
EXT={'image/webp':'webp','image/png':'png','image/jpeg':'jpg','font/woff2':'woff2','image/svg+xml':'svg'}
def files(s,pre):
    def f(m):
        b=base64.b64decode(m[2]);n=hashlib.sha1(b).hexdigest()[:8]+'.'+EXT[m[1]];open(f'{R}/assets/file/{n}','wb').write(b);return pre+'file/'+n
    return re.sub(r'data:([a-z]+/[a-z0-9+]+);base64,([A-Za-z0-9+/=]{800,})',f,s)
for f in('favicon.svg','og-share.png','rankio-seo-checklist.pdf','js-1.js','glass.js'):shutil.copy(f'{O}/assets/{f}',f'{R}/assets/{f}')
for f in glob.glob(f'{H}/photo/*.webp'):shutil.copy(f,f'{R}/assets/photo/')
home=rd(f'{O}/index.html')
anton=re.search(r"<style>(@font-face\{font-family:'Anton'.*?)</style>",home,re.S)[1]
css=anton+'\n'+'\n'.join(rd(f'{O}/assets/{c}.css') for c in('fonts','site','footer-v2','live','enh','glass','v11'))+'\n'+rd(f'{H}/x.css')
css=files(css,'');css=re.sub(r'/\*.*?\*/','',css,flags=re.S);css=re.sub(r'\n\s*\n+','\n',css);wr(f'{R}/assets/rankio.css',css)
face=lambda fam:re.search(r"@font-face\{[^}]*font-family:\s*['\"]?%s['\"]?[^}]*?url\(['\"]?(file/[^'\")]+)"%fam,css)
FONT={k:face(k)[1] for k in('Anton','Manrope','Sora')};CAT=re.search(r'--hero-cheetah:url\("?([^")]+)',css)[1]
# the hero mascot with its eye repaired, plus the two parts that let it look around (made by src/eyes.py)
OLDCAT=CAT;CAT='hero/mascot.webp';os.makedirs(f'{R}/assets/hero',exist_ok=True)
for f in glob.glob(f'{H}/hero/*.webp'):shutil.copy(f,f'{R}/assets/hero/')
css=css.replace(OLDCAT,CAT);wr(f'{R}/assets/rankio.css',css);os.remove(f'{R}/assets/{OLDCAT}')
shutil.copy(f'{H}/x.js',f'{R}/assets/x.js')

I=lambda d,w=2:f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
LENS=I('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>');GLOBE=I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',1.8)
NEXT=I('<path d="m9 6 6 6-6 6"/>',2.4)
ICONS=I('<path d="M20.5 5.9a5 5 0 0 0-7.4 0L12 7l-1.1-1.1a5 5 0 0 0-7.4 6.9L12 21l8.500-8.200a5 5 0 0 0 0-6.900z"/>',1.8)+I('<path d="M21 11.500a8.500 8.500 0 0 1-12.500 7.500L3 20.500l1.700-5A8.500 8.500 0 1 1 21 11.500z"/>',1.8)+I('<path d="m21 3-7 18-4-8-8-4z"/>',1.8)+I('<path d="M6 3h12v18l-6-5-6 5z"/>',1.8)
N='<span data-name>Your business</span>';BIZ=[('food','Restaurant'),('store','Online store'),('fashion','Fashion brand'),('clinic','Clinic or dentist'),('estate','Real estate'),('saas','Software'),('coach','Coach'),('home','Home services')]
bar=lambda f,t:f'<div class="bar">{LENS}<span class="q"><span data-f="{f}">{t}</span><i></i></span></div>'
row=lambda n,i,u:f'<li><span class="fav">{i}</span><span class="u"><b data-f="{n}">{u}</b>Listed on page one</span><span class="t" data-f="title">Book a table</span><span class="s">One more option on a long list.</span></li>'
SERP=f'''<div class="serp" data-demo="serp" role="img" aria-label="Example of a search results page. Your business climbs from the bottom of the list to the top.">{bar('q','dinner for two tonight')}
<div class="tabs-s"><span>All</span><span>Maps</span><span>Images</span><span>News</span></div>
<ol class="rows"><li class="me"><span class="fav" data-ini>Y</span><span class="u"><b data-name>Your business</b>yourwebsite.com</span><span class="t">{N}: <span data-f="title">Book a table</span></span><span class="s" data-f="snip">See the menu, the wine list and tonight’s free tables.</span></li>{row('r1','A','A booking app')}{row('r2','B','The place next door')}</ol></div>'''
def AD(b):return f'''<div class="ad" data-demo="ad" role="img" aria-label="Example of an Instagram ad with your business name on it."><div class="hd"><span class="av" data-ini>Y</span><span><b data-name>Your business</b><small>Sponsored</small></span>{I('<path d="M12 5h.01M12 12h.01M12 19h.01"/>',3)}</div>
<div class="ph" data-k="food"><img data-photo src="{b}assets/photo/food.webp" width="960" height="720" loading="lazy" decoding="async" alt=""></div><div class="go"><span data-f="cta">Book now</span>{NEXT}</div><div class="ic">{ICONS}</div><p class="cp" style="color:#111"><b data-name>Your business</b><span data-f="line">Save room for this.</span></p></div>'''
CHAT=f'''<div class="chat" data-demo="chat" role="img" aria-label="Example of an AI assistant recommending your business."><div class="you" data-f="ask">Where should we eat tonight?</div><div class="rep" data-reply><b data-name>Your business</b> is a good place to start. <span data-f="why">Its menu, prices and opening hours are easy to check.</span></div><div class="src"><span data-name>Your business</span><span data-f="r1">A booking app</span></div><div class="bar">Ask a follow-up</div></div>'''
OVER=f'''<div class="serp" data-demo="serp" role="img" aria-label="Example of an AI answer above the search results, with your business as a source.">{bar('ask','Where should we eat tonight?')}<div class="ovw"><b>AI overview</b>Start with somewhere that shows you what to expect. {N} does. <span data-f="why">Its menu, prices and opening hours are easy to check.</span><div class="src"><span data-name>Your business</span><span data-f="r1">A booking app</span></div></div><ol class="rows">{row("r1","A","A booking app")}{row("r2","B","The place next door")}</ol></div>'''
def LAND(b):return f'''<div class="land" role="img" aria-label="Example of a landing page for your business with one clear action."><div class="im"><img data-photo src="{b}assets/photo/food.webp" width="960" height="720" loading="lazy" decoding="async" alt=""></div><div class="tx"><b data-name>Your business</b><strong data-f="line">Save room for this.</strong><p data-f="snip">See the menu, the wine list and tonight’s free tables.</p><span class="fk" data-f="cta">Book now</span></div></div>'''
KINDS='<fieldset class="kinds"><legend>Built for businesses that sell online or book customers. Pick yours.</legend>'+''.join(f'<label><input type="radio" name="rk-kind" value="{k}"{" checked" if k=="food" else ""}>{t}</label>' for k,t in BIZ)+'</fieldset>'
NAME='<div class="nm"><label for="xName">Your business name</label><input id="xName" data-in-name type="text" maxlength="32" autocomplete="organization" placeholder="Type it here"></div>'
def sheet(t,w,why,rows,i='',hid=False):
    return f'<div class="sheet"{i}{" hidden" if hid else ""}><header><h3>{t}</h3><span>{w}</span></header><p class="sh-why">{why}</p><dl>'+''.join(f'<div><dt>{a}</dt><dd{" class="+chr(34)+c+chr(34) if c else ""}>{b}</dd></div>' for a,b,c in rows)+'</dl></div>'
DOC=[('Audit','Within 48 hours','Your audit','We review your SEO, ads and tracking, and record what is broken, what is missing and what to fix first.',[('Home page title does not say what you sell','Fix first','hot'),('Purchase is counted twice in Meta','Fix first','hot'),('Service pages are slow on phones','Next',''),('Two pages compete for the same search','Later','')]),
('Plan','Week 1','Your 90-day plan','Priorities, budgets and reporting agreed with you before anything launches.',[('Technical fixes and tracking','Month 1',''),('Service pages and first ad set','Month 1',''),('Content programme and new creative','Month 2',''),('Expand what the data supports','Month 3','')]),
('Build','Weeks 2 to 3','Your build list','Technical fixes, tracking setup, campaign builds and the first content and creative batch go live.',[('Titles and page structure corrected','Done','ok'),('Meta Pixel and Conversions API verified','Done','ok'),('First three service pages published','Done','ok'),('First ad creative batch','In review','')]),
('Optimise','Every week','Your weekly update','Test, measure, pause what underperforms and improve what works. All reported on your dashboard.',[('Ad with the product in use','Keep','ok'),('Ad with a long caption','Pause','hot'),('Service page, new opening line','Keep','ok'),('Audience built from past customers','Test next','')]),
('Scale','From month 2','Your growth limits','Where the data supports it, we expand keywords, audiences and budgets, with clear limits agreed in advance.',[('Monthly ad budget ceiling','You set it',''),('Cost per sale we stop at','Agreed first',''),('New keywords','After pages rank',''),('New audiences','One at a time','')])]
def hold(tag='h2'):
    T=''.join(f'<button role="tab" id="ht{i}" aria-controls="hp{i}" aria-selected="{str(i==0).lower()}" tabindex="{0 if i==0 else -1}"><b>{d[0]}</b><span>{d[1]}</span></button>' for i,d in enumerate(DOC))
    P=''.join(sheet(d[2],'Sample',d[3],d[4],f' role="tabpanel" id="hp{i}" aria-labelledby="ht{i}" tabindex="0"',i>0) for i,d in enumerate(DOC))
    return f'<div class="hold"><div role="tablist" aria-label="Steps" aria-orientation="vertical">{T}</div><div>{P}</div></div>'
ACR=[('AEO','Answer Engine Optimisation','Work that helps your answers show up in Google AI Overviews and featured snippets, above the blue links.'),('GEO','Generative Engine Optimisation','Work that helps ChatGPT, Perplexity and Gemini cite your brand when your customers ask them first.'),('SXO','Search Experience Optimisation','The page after the click is built to convert, so the traffic you already earn brings more enquiries.')]
def answers(b):
    T=''.join(f'<button role="tab" id="at{i}" aria-controls="ap{i}" aria-selected="{str(i==0).lower()}" tabindex="{0 if i==0 else -1}"><b><strong>{a}</strong>{t}</b>{p}</button>' for i,(a,t,p) in enumerate(ACR))
    P=''.join(f'<div class="shot" role="tabpanel" id="ap{i}" aria-labelledby="at{i}"{" hidden" if i else ""}>{x}</div>' for i,x in enumerate((OVER,CHAT,LAND(b))))
    return f'<div class="ans"><div role="tablist" aria-label="AEO, GEO and SXO" aria-orientation="vertical">{T}</div><div>{P}</div></div>'
NOTE='<p class="x-note">These are illustrations, not client results. The name you type stays in your browser.</p>'
def call(b):return f'''<section class="x gold"><div class="xw"><h2>See what’s holding {'<span data-name>your business</span>' if 0 else 'your website'} back</h2><form class="site" action="{b}audit/" method="get">{GLOBE}<label class="sr-only" for="xSite">Your website address</label><input id="xSite" name="site" type="text" inputmode="url" autocomplete="url" placeholder="yourwebsite.com"><button class="x-btn" type="submit">Get your free audit</button></form><p>Free, recorded, and yours to keep, whether you hire us or not.</p></div></section>'''
def op(h,l,art='',acts=None,b='../'):
    acts=f'<a class="x-btn" href="{b}audit/">Get your free audit</a>' if acts is None else acts
    return f'<section class="x night op{"" if art else " solo"}"><div class="xw"><div><h1>{h}</h1><p class="lead">{l}</p><div class="acts">{acts}</div></div>{"<div>"+art+"</div>" if art else ""}</div></section>'

HOME=f'''<div class="x-prom" aria-label="RANKIO commitments"><div class="xw"><p class="say">Specialist-led SEO and Meta Ads, with every result in one dashboard.</p><ul><li>48-hour audit</li><li>No lock-in after 90 days</li><li>You own your accounts</li><li>Tracking checked before spend</li></ul></div></div>
<section class="x"><div class="xw pain"><h2>Sound familiar?</h2><ul>
<li><b>Customers search.<span>They find someone else.</span></b><p>We fix the pages, content and authority that decide who gets seen.</p></li>
<li><b>Money goes into ads.<span>Sales are a guess.</span></b><p>We set up and verify your tracking before spend begins.</p></li>
<li><b>Reports arrive.<span>Nothing changes.</span></b><p>You see what was done, what changed and what happens next.</p></li></ul></div></section>
<section class="x night" id="engines"><div class="xw"><div class="try"><h2>Two engines, one plan</h2>{NAME}</div>{KINDS}
<div class="duo"><figure>{SERP}<figcaption><h3>SEO that builds</h3><p>Technical fixes, buyer-focused content and links earned through real editorial placements.</p></figcaption></figure><figure>{AD('')}<figcaption><h3>Meta Ads that learn</h3><p>Facebook and Instagram campaigns with structured testing and weekly optimisation.</p></figcaption></figure></div>
<div class="foot-row">{NOTE}<a class="x-link" href="services/">Explore services</a></div></div></section>
<section class="x"><div class="xw"><div class="steps-h"><h2>From audit to growth</h2><p class="lead">Five steps, and something in your hands at the end of each one. Open a step to see what it looks like.</p></div>{hold()}<div class="foot-row"><p class="x-note">Sample documents, written to show the format.</p><a class="x-link" href="plans/">Plans from $349 a month</a></div></div></section>
<section class="x night"><div class="xw"><h2>Be found where answers are given</h2>{answers('')}<div class="foot-row">{NOTE}<a class="x-link" href="services/aeo-geo/">Explore AEO and GEO</a></div></div></section>'''+call('')

SERV=op('Get found. <em>Get chosen.</em>','SEO, Meta Ads and AI search, run as one growth system.',SERP)+f'''
<section class="x"><div class="xw engines"><div><h2>SEO that builds</h2><p class="lead">Technical fixes, buyer-focused content and links earned through real editorial placements.</p><h2>Meta Ads that learn</h2><p class="lead">Facebook and Instagram campaigns with structured testing and weekly optimisation.</p></div><div>{AD('../')}</div></div></section>
<section class="x night" id="services"><div class="xw"><div class="steps-h" style="margin-bottom:0"><h2>AEO &amp; GEO. <em>One growth system.</em></h2><p class="lead">Search no longer ends at ten blue links. We work to make your brand the answer AI tools cite, and make the page after the click convert.</p></div>{answers('../')}<div class="foot-row">{NOTE}<a class="x-link" href="aeo-geo/">Learn about AEO and GEO</a></div></div></section>
<section class="x" id="results"><div class="xw"><h2>Built for your kind of business</h2><p class="lead" style="margin-top:20px">Where we focus depends on how you sell. Your exact plan is set after your free audit, from your site, your market and your numbers.</p>'''+''.join(f'<article class="kindrow"><div class="pic {c}"><img src="../assets/photo/{k}.webp" width="960" height="720" loading="lazy" decoding="async" alt="{alt}"></div><div><h3>{t}</h3><p>{p}</p><ul>'+''.join(f'<li>{x}</li>' for x in L)+'</ul></div></article>' for k,c,alt,t,p,L in[
('store','cut','A brown leather clutch bag','Online stores','For stores that need product pages found on Google and ads managed against margin, not just clicks.',['Product and category page SEO','Meta prospecting and retargeting structure','Creative testing for best-selling products','Tracking checked across checkout']),
('saas','fit','A computer keyboard','SaaS and software','For software businesses that need search visibility on the pages that lead to trials, demos and sign-ups.',['Content clusters around buyer intent','Comparison and alternatives pages','Technical fixes for large sites','Reporting tied to sign-up pages']),
('home','','A lit table lamp','Local services','For clinics, trades and local services that need enquiries they can count, and a cost per lead they can see.',['Google Business Profile optimisation','Location-targeted Meta campaigns','Lead forms with clear follow-up steps','Call and form tracking set up for you'])])+'''</div></section>
<section class="x sand"><div class="xw two"><div class="st"><h2>What we control, and what we don’t</h2><p>We will always say plainly which is which.</p></div><div class="cols c2" style="margin-top:0"><div><h3>Ours to deliver</h3><ul><li>The audit, the plan and the tasks we agree with you</li><li>Technical fixes, content and campaign builds</li><li>Weekly optimisation and clear reporting on every task</li></ul></div><div><h3>Depends on more than us</h3><ul><li>Your budget, your offer and how quickly you approve work</li><li>Competitor activity and search or platform changes</li><li>Demand in your market at the time</li></ul></div></div></div></section>'''+call('../')

INC=[('Schema markup','Structured data that helps search engines and AI tools read your pages correctly.'),('Entity SEO','Your brand, services and expertise connected clearly, so AI tools know what you do.'),('Semantic content structure','Pages written and structured so answers can be found, quoted and cited.'),('Citation-ready answers','Clear, factual answers on your site that AI tools can quote with confidence.'),('AI-visibility reporting','Regular reporting on where and how AI tools mention your brand.'),('Post-click experience fixes','Speed, clarity and calls to action on the pages AI traffic lands on.')]
HOW=[('AI-visibility audit','We check where AI tools already mention you, and where they don’t.'),('Entity and schema setup','Structured data and clear brand entities, fixed first.'),('Answer-ready content','Pages written so AI tools can find, quote and cite them.'),('Experience fixes','Post-click pages made fast, clear and easy to act on.'),('Report and refine','AI mentions, traffic and next steps in one dashboard.')]
li=lambda L:''.join(f'<li><h3>{a}</h3><p>{b}</p></li>' for a,b in L)
AEO=op('AEO &amp; GEO <em>Be the answer.</em>','Answer Engine, Generative Engine and Search Experience Optimisation: work that helps AI tools cite your brand, and turns the clicks they send into clients.',CHAT,'<a class="x-btn" href="../../audit/">Get your free audit</a><a class="x-link" href="#how-h">See how it works</a>','../../')+f'''
<section class="x"><div class="xw two"><div class="st"><h2>What’s included</h2></div><ul class="lst">{li(INC)}</ul></div></section>
<section class="x night"><div class="xw"><div class="try"><h2 id="what-h">See it with your name</h2>{NAME}</div>{KINDS}{answers('../../')}<div class="foot-row">{NOTE}</div></div></section>
<section class="x sand"><div class="xw two"><div class="st"><h2 id="how-h">How it works</h2><p>Your quote is confirmed after the free audit, based on your site and market.</p></div><ul class="lst">{li(HOW)}</ul></div></section>'''+call('../../')

WHEN=[('Free audit','Within 48 hours','We review your SEO, ads and tracking, and record what is broken, what is missing and what to fix first.'),('Growth plan','Week 1','A 90-day plan with priorities, budgets and reporting agreed with you before anything launches.'),('Fix and build','Weeks 2 to 3','Technical fixes, tracking setup, campaign builds and the first content and creative batch go live.'),('Optimise','Every week','Test, measure, pause what underperforms and improve what works. All reported on your dashboard.'),('Scale carefully','From month 2','Where the data supports it, we expand keywords, audiences and budgets, with clear limits agreed in advance.')]
PROC=op('Always know <em>what’s next.</em>','Five steps, agreed in advance and reported in plain language.',sheet('Your 90-day plan','Sample',DOC[1][3],DOC[1][4]))+f'''
<section class="x" id="process"><div class="xw two"><div class="st"><h2>From audit to scale, in five moves</h2><p>You always know what happens this week, why it matters, and how it will be reported.</p></div><ul class="lst wh">'''+''.join(f'<li><h3>{a}</h3><span>{w}</span><p>{p}</p></li>' for a,w,p in WHEN)+'''</ul></div></section>
<section class="x night" id="team"><div class="xw"><h2>The roles on your account</h2><p class="lead" style="margin-top:20px">You deal with the people doing the work, not an account-manager relay.</p><div class="cols"><div><h3>SEO</h3><p>Your audit, keyword plan and content programme, plus the technical health of your site.</p><ul><li>Technical SEO</li><li>Content strategy</li><li>E-commerce SEO</li></ul></div><div><h3>Meta Ads</h3><p>Facebook and Instagram campaigns built and optimised, with tracking verified before spend begins.</p><ul><li>Meta Ads</li><li>Creative testing</li><li>Conversion tracking</li></ul></div><div><h3>Strategy and reporting</h3><p>SEO and paid media connected into one 90-day plan, with your dashboard and monthly strategy calls.</p><ul><li>Strategy</li><li>Analytics</li><li>Reporting</li></ul></div></div></div></section>
<section class="x sand" id="why"><div class="xw two"><div class="st"><h2>Four commitments, in writing</h2><p>Before any work begins.</p></div><ul class="lst">'''+li([('Specialist-led work','The people who plan your strategy are the people who do the work. Your account is not handed down a chain.'),('Transparent reporting','A dashboard and a monthly report on every plan, with weekly progress updates on Growth and Scale plans. You can see every task, link and budget decision.'),('No lock-in after 90 days','After the first 90 days, plans run month to month. We would rather keep clients with good work than with paperwork.'),('Account ownership','Ad accounts, content, data and dashboards are set up in your name and stay yours if you ever leave.')])+'</ul></div></section>'+call('../')

PLAN=op('Clear plans. <em>No surprises.</em>','Pick the level that matches where you are today. Your exact quote is confirmed after your free audit.','<ul class="rates">'+''.join(f'<li><a href="#pricing"><span>{n}</span><span><b>{p}</b> <small>a month</small></span></a></li>' for n,p in(('SEO Foundations','$349'),('SEO + Meta Ads','$749'),('Growth Partner','$1,899')))+'</ul>')
FAQ=op('Ask the hard <em>questions.</em>','Contracts, ownership, results and cost, answered before you commit.','',f'<form class="find" role="search">{LENS}<label class="sr-only" for="faqFind">Search the questions</label><input id="faqFind" type="search" autocomplete="off" placeholder="Try: contract, cost, results"></form>').replace('</form></div>','</form></div><p class="hits" id="faqHits" role="status" aria-live="polite"></p>')
AUD=op('See what’s <em>holding you back.</em>','A recorded review of your SEO, Meta Ads and tracking within 48 hours. Yours to keep either way.',sheet('Your audit','Sample',DOC[0][3],DOC[0][4]),'<a class="x-btn" href="#audit">Start your request</a>')

MAIN={'services':SERV,'services/aeo-geo':AEO,'process':PROC}
CR=[c for c in json.loads(rd(f'{H}/photo-credits.json')) if 'example' in c['use']]
for p in('','services','services/aeo-geo','plans','process','faq','audit','privacy','terms','cookies','credits'):
    s=rd(f'{O}/{p+"/" if p else ""}index.html') if p!='credits' else rd(f'{O}/cookies/index.html')
    b='../'*(p.count('/')+1 if p else 0);s=files(s,b+'assets/')
    s=re.sub(r"<style>@font-face\{font-family:'Anton'.*?</style>",'',s,flags=re.S)
    s=re.sub(r'<style[^>]*>.*?</style>','',s,flags=re.S) if p=='services/aeo-geo' else s
    s=re.sub(r'<link rel="stylesheet"[^>]*>\s*','',s)
    pre=''.join(f'<link rel="preload" as="font" type="font/woff2" crossorigin href="{b}assets/{FONT[f]}">' for f in('Anton','Manrope'))+(f'<link rel="preload" as="image" href="assets/{CAT}" fetchpriority="high">' if not p else '')
    s=s.replace('</head>',f'{pre}<link rel="stylesheet" href="{b}assets/rankio.css?v={V}"/>\n</head>',1)
    s=re.sub(r'<script[^>]*src="[^"]*"[^>]*></script>\s*','',s)
    s=s.replace('</body>',f'<script src="{b}assets/js-1.js?v={V}" defer></script><script src="{b}assets/glass.js?v={V}" defer></script><script src="{b}assets/x.js?v={V}" data-base="{b}assets/photo/" defer></script>\n</body>',1)
    a=s.index('<main id="main">')+16;z=s.index('</main>');m=s[a:z]
    if not p:
        m=m[:m.index('<div class="trust-strip"')]+HOME
        m=m.replace('SEO &amp; Meta Ads — every result','SEO &amp; Meta Ads, with every result')
    elif p in MAIN:m=MAIN[p]
    elif p in('plans','faq','audit'):
        i=m.index('</section>')+10;m={'plans':PLAN,'faq':FAQ,'audit':AUD}[p]+m[i:]
        if p!='audit':
            j=m.rfind('<section class="ban"');m=m[:j]+call('../') if j>0 else m+call('../')
    elif p=='credits':
        m=re.sub(r'<h1>.*?</article>','<h1>Photo credits</h1><p class="legal-updated">Photographs used in the examples on this site</p>'+''.join(f'<h3>{c["use"].replace(" example","")}</h3><p>“{c["title"]}” by {c["author"]}, <a href="{c["url"]}" rel="noopener">original on Flickr</a>, licensed under <a href="https://creativecommons.org/licenses/by/2.0/" rel="noopener">CC BY 2.0</a>. Cropped and colour adjusted.</p>' for c in CR)+'</article>',m,flags=re.S)
    s=s[:a]+m+s[z:]
    if p=='credits':s=re.sub(r'<title>.*?</title>','<title>Photo credits | RANKIO</title>',s);s=re.sub(r'(<meta name="description" content=")[^"]*','\\1Credits for the photographs used on the RANKIO website.',s);s=s.replace('getrankio.com/cookies','getrankio.com/credits').replace('rankio-final/cookies','rankio-final/credits')
    if p=='services/aeo-geo':
        q=files(rd(f'{O}/services/index.html'),'../assets/')
        for pat in(r'<nav class="nav-links".*?</nav>',r'<div class="mobile-menu".*?</div>'):
            nav=re.sub(r'href="((?!https?:|mailto:|#)[^"]*)"',lambda m:'href="../'+m[1]+'"',re.search(pat,q,re.S)[0]);s=re.sub(pat,lambda m:nav,s,count=1,flags=re.S)
    s=s.replace('class="nav-audit" href="'+b+'audit/">Get Your Free Audit ↗','class="nav-audit" href="'+b+'audit/">Get your free audit')
    s=re.sub(r'(<a href="[^"]*cookies/">Cookies</a>)(</div></nav></div><div class="lf-meta">)',rf'\1<a href="{b}credits/">Photo credits</a>\2',s)
    s=s.replace('Get Your Free Audit ↗','Get your free audit').replace('>Get Your Free Audit<','>Get your free audit<').replace('>Get Your Free Audit <','>Get your free audit <')
    s=s.replace('<span class="lf-word-sm">RANKIO</span>','')
    wr(f'{R}/{p+"/" if p else ""}index.html',s)
print('built',V,os.path.getsize(f'{R}/assets/rankio.css')//1024,'KB css',FONT,CAT)
