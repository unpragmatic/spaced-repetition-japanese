import {build} from 'esbuild';
import {readFile, writeFile} from 'node:fs/promises';
const js = await build({entryPoints:['app.js'],bundle:true,format:'iife',minify:true,write:false});
const template = await readFile('template.html','utf8');
const license = await readFile('node_modules/ts-fsrs/LICENSE','utf8');
await writeFile('fieldbook.html',template.replace('/* APP */',()=>js.outputFiles[0].text)
  .replace('<!-- LICENSE -->',()=>`<!-- ts-fsrs license:\n${license}\n-->`));
