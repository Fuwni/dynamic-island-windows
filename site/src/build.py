import os, subprocess

os.chdir(os.path.dirname(os.path.abspath(__file__)))
read = lambda f: open(f, encoding='utf-8').read()
b = read('atoll.base.js').replace("import * as G from './glsl.js';", "import * as G from './glsl.js';\nimport {POST} from './post.js';").replace(', over = new T.Scene()', '')
b = b[:b.index('/* ---------- капли с функциями ---------- */')].replace('//FLORA', read('flora.js'))
open('world.src.js', 'w', encoding='utf-8').write(b + read('beach.js') + read('main.js').replace('//BED', read('bed.js')))
subprocess.run(['node_modules/.bin/esbuild', 'world.src.js', '--bundle', '--minify', '--format=iife', '--target=es2022', '--legal-comments=none',
                '--banner:js=/* three.js, MIT, threejs.org */try{',
                '--footer:js=}catch(e){console.error(e);document.documentElement.classList.remove("w3","w3on")}',
                '--outfile=../world3d.js', '--log-level=warning'], check=True)
os.remove('world.src.js')
