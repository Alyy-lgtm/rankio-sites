"""Add the theme switcher to a COPY of the site: python3 make.py <copied folder>"""
import sys,glob,os,re
R=sys.argv[1];h=os.path.dirname(os.path.abspath(__file__))
for n in('themes.css','themes.js'):open(f'{R}/assets/{n}','w').write(open(f'{h}/{n}').read())
for f in glob.glob(R+'/**/*.html',recursive=True):
    s=open(f).read();m=re.search(r'<link[^>]*href="([^"]*)assets/rankio\.css[^"]*"[^>]*>',s)
    s=s.replace(m[0],m[0]+f'<link rel="stylesheet" href="{m[1]}assets/themes.css"><script src="{m[1]}assets/themes.js"></script>',1);open(f,'w').write(s)
print('ok')
