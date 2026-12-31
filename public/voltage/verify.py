#!/usr/bin/env python3
"""Verify media integrity, local file references and generated JavaScript."""
from pathlib import Path
import argparse, hashlib, json, re, shutil, subprocess
root=Path(__file__).resolve().parent
parser=argparse.ArgumentParser()
parser.add_argument('--allow-missing-music', action='store_true',help='Use only for the core transfer ZIP before adding the music packs')
parser.add_argument('--decode-audio', action='store_true',help='Check every audio file with FFmpeg (optional)')
args=parser.parse_args()
manifest=json.loads((root/'assets-manifest.json').read_text())
missing=[]
for entry in manifest:
    p=root/entry['path']
    if not p.exists() and args.allow_missing_music and p.suffix=='.mp3':
        missing.append(entry['path']);continue
    data=p.read_bytes()
    assert len(data)==entry['bytes'] and hashlib.sha256(data).hexdigest()==entry['sha256'],entry['path']
    if args.decode_audio and p.suffix in ('.mp3','.wav'):
        subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(p),'-f','null','-'],check=True)
print(f'Asset integrity: {len(manifest)-len(missing)}/{len(manifest)} verified; {len(missing)} intentionally omitted.')
html=(root/'index.html').read_text()
css='\n'.join((root/ref).read_text() for ref in re.findall(r'href="(css/[^"]+\.css)"',html))
js=(root/'js/game.js').read_text()
for ref in re.findall(r'(?:src|href)="([^"]+)"',html):
    if not ref.startswith(('#','https:','http:','mailto:')):
        assert (root/ref).is_file(),ref
for ref in re.findall(r'url\(([^)]+)\)',css):
    ref=ref.strip("'\" ")
    if ref.startswith('../'):
        assert (root/'css'/ref).is_file(),ref
for ref in re.findall(r'"(assets/(?:textures|audio)/[^"]+?\.(?:webp|wav))"',js):
    assert (root/ref).is_file(),ref
assert not re.search(r'data:[^;]+;base64,',html+css+js)
tracks_src=(root/'src/02-tracks-rhythm.js').read_text()
for m in re.finditer(r'\{id:"([^"]+)",title:"([^"]+)"[^\n]+',tracks_src):
    if 'synth:{' in m.group(0): continue
    assert any(e['path']=='assets/audio/'+m.group(1)+'.mp3' for e in manifest),m.group(1)
assert any(e['path']=='assets/audio/menu.mp3' for e in manifest)
before=hashlib.sha256((root/'js/game.js').read_bytes()).hexdigest()
subprocess.run(['python3',str(root/'build.py')],check=True)
assert before==hashlib.sha256((root/'js/game.js').read_bytes()).hexdigest(),'Bundle was stale'
if shutil.which('node'):
    for path in [root/'js/game.js',*sorted((root/'src').glob('*.js'))]:
        subprocess.run(['node','--check',str(path)],check=True)
    print('JavaScript syntax: all 14 source fragments and the bundle passed.')
else:
    print('Node.js unavailable; JS syntax check skipped.')
print('Local paths and reproducible build verified.')
if args.decode_audio: print('Audio decoding passed.')
if missing: print('Add the separate audio ZIPs before playing.')
