#!/usr/bin/env python3
"""Keep the comics' picture library in order.

    python3 tools/library.py            writes library.js and uses.js, and checks every scene
    python3 tools/library.py --check    only checks

How it works: every cartoon, prop and place is ONE picture in comic/library/. Its file name is its name.
A scene in comic/chN/comic-data.js never holds a copy, it only says who stands where:

    {"cast":"jupiter","x":62,"y":20,"w":18,"h":48,"flip":1,"fx":[]}

x, y, w, h are percent of the page. Extras: flip (looks the other way), rot (turn, in degrees), sh (1 = soft shadow),
cut (hide a part: left, top, right, bottom, from 0 to 1). A layer with "parts" is a small group that moves together.
"""
import os, sys, json, re, collections
C = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'comic'); LIB = os.path.join(C, 'library')
KINDS = [d for d in ('friends', 'props', 'places', 'signs', 'films') if os.path.isdir(os.path.join(LIB, d))]
PIC = ('.webp', '.avif', '.png', '.jpg')
problems = []; names = {}
for k in KINDS:
    for f in sorted(os.listdir(os.path.join(LIB, k))):
        n, e = os.path.splitext(f)
        if e not in PIC: continue
        if n in names: problems.append(f'two pictures are called "{n}": {names[n]} and {k}/{f}')
        names[n] = f'{k}/{f}'
uses = collections.defaultdict(lambda: [0, []]); scenes = 0; own = 0
def key(c): m = re.match(r'ch(\d+)(.*)', c); return int(m[1]), m[2]
for c in sorted((d for d in os.listdir(C) if re.match(r'ch\d', d)), key=key):
    s = open(os.path.join(C, c, 'comic-data.js'), encoding='utf-8').read(); D = json.loads(s[s.index('['):s.rindex(']') + 1]); seen = set()
    for p in D:
        scenes += 1
        for L in p['layers']:
            for q in L.get('parts') or [L]:
                if q.get('cast'):
                    if q['cast'] not in names: problems.append(f"{c} page {p['n']}: nobody in the library is called \"{q['cast']}\"")
                    u = uses[q['cast']]; u[0] += 1
                    if c[2:] not in u[1]: u[1].append(c[2:])
                for t in ('src', 'still'):
                    if q.get(t):
                        f = os.path.normpath(os.path.join(C, q[t]) if q[t].startswith(('../', 'library/')) else os.path.join(C, c, q[t])); seen.add(f)
                        if q[t].startswith('library/'):
                            u = uses[os.path.splitext(os.path.basename(f))[0]]; u[0] += t == 'src'
                            if c[2:] not in u[1]: u[1].append(c[2:])
                        if not os.path.exists(f): problems.append(f"{c} page {p['n']}: missing picture {q[t]}")
    d = os.path.join(C, c, 'img')
    for f in os.listdir(d) if os.path.isdir(d) else []:
        own += 1
        if os.path.normpath(os.path.join(d, f)) not in seen: problems.append(f'{c}/img/{f} is not used by any page')
idle = [n for n in names if n not in uses]
if '--check' not in sys.argv:
    open(os.path.join(LIB, 'library.js'), 'w').write('// The one list of all pictures. Made by tools/library.py: do not edit by hand.\nwindow.LIBRARY = ' + json.dumps(names, indent=1) + ';\n')
    open(os.path.join(LIB, 'uses.js'), 'w').write('window.USES = ' + json.dumps(uses, separators=(',', ':')) + ';\n')
print(f'{len(names)} parent pictures, called {sum(u[0] for u in uses.values())} times in {scenes} scenes; {own} pictures belong to one chapter only')
if idle: print('waiting in the library, not used yet:', ', '.join(idle))
print('\n'.join(problems) if problems else 'everything is in order'); sys.exit(bool(problems))
