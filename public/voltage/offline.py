"""Bundle the same game and media for local playback without a server."""
from pathlib import Path
import base64, mimetypes, sys
root = Path(__file__).parent
html = (root/'index.html').read_text()
css = (root/'css/game.css').read_text()
script = (root/'js/game.js').read_text()
audio = []
for path in sorted((root/'assets').glob('*/*')):
    name = path.relative_to(root).as_posix()
    data = base64.b64encode(path.read_bytes()).decode('ascii')
    if path.parent.name == 'audio':
        audio.append(f'<script type="application/octet-stream" id="mp3-{path.stem}">{data}</script>')
    else:
        uri = f'data:{mimetypes.guess_type(name)[0]};base64,{data}'
        css = css.replace('../'+name, uri)
        script = script.replace(name, uri)
        html = html.replace(name, uri)
html = html.replace('<link rel="stylesheet" href="css/game.css">','<style>'+css+'</style>')
html = html.replace('<script src="js/game.js"></script>', ''.join(audio)+'<script>'+script+'</script>')
Path(sys.argv[1]).write_text(html)
