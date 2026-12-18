from pathlib import Path
from base64 import b64encode
p=Path('public')
def read(f):return (p/f).read_text()
css=read('style.css').replace('font.woff2','data:font/woff2;base64,'+b64encode((p/'font.woff2').read_bytes()).decode())
icons=read('i.svg').replace('<svg ','<svg style="position:absolute;width:0;height:0" ').replace('id="','id="ico-')
js=read('app.js').replace('i.svg#','#ico-')
licenses=read('icons-license.txt')+read('font-license.txt')
Path('Aislewise.html').write_text(read('index.html').replace('i.svg#','#ico-').replace('<link rel="stylesheet" href="style.css" />','<style>'+css+'</style>').replace('<script src="app.js"></script>',icons+'<script>'+js+'</script><!--'+licenses+'-->'))
