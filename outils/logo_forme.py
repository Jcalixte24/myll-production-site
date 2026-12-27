"""Trace le logo (PNG) en contours, pour le monter en 3D. Sortie : assets/logo-forme.js"""
import json, cv2, numpy as np
a = cv2.imread('logos/myll-production.png', cv2.IMREAD_UNCHANGED)
a = cv2.resize(a, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)
plein = a[:, :, 3] > 128
hsv = cv2.cvtColor(a[:, :, :3], cv2.COLOR_BGR2HSV)
orange = plein & (hsv[:, :, 1] > 110) & (hsv[:, :, 2] > 110)
noir = plein & ~orange & (hsv[:, :, 2] < 110)

def formes(masque):
    m = cv2.morphologyEx(masque.astype(np.uint8) * 255, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    cs, h = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    pts = lambda c: [[round(float(x) / 2 - 320, 1), round(230 - float(y) / 2, 1)] for x, y in cv2.approxPolyDP(c, 1.6, True)[:, 0]]
    out = []
    for i, c in enumerate(cs):
        if h[0][i][3] != -1 or cv2.contourArea(c) < 90: continue
        trous = [pts(t) for j, t in enumerate(cs) if h[0][j][3] == i and cv2.contourArea(t) > 40]
        x, y, w, hh = cv2.boundingRect(c)
        out.append({'c': pts(c), 't': trous, 'box': [x / 2, y / 2, w / 2, hh / 2]})
    return out

groupes = {'m': [], 'y': [], 'l': [], 'couronne': [], 'mot': []}
for f in formes(orange):
    x, y, w, h = f['box']; groupes['l' if x + w / 2 > 390 else 'y'].append(f)
for f in formes(noir):
    x, y, w, h = f['box']
    groupes['mot' if y > 415 else 'couronne' if y + h < 100 else 'm'].append(f)
for g in groupes.values():
    for f in g: f.pop('box')
print({k: len(v) for k, v in groupes.items()})
open('assets/logo-forme.js', 'w').write('export default ' + json.dumps(groupes, separators=(',', ':')) + ';\n')
