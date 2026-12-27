// Copies ../index.html into app/ and swaps every web address for a bundled file.
const fs=require('fs'),path=require('path');
const here=f=>path.join(__dirname,f),mod=f=>here('node_modules/'+f),out=f=>here('app/'+f);
fs.rmSync(here('app'),{recursive:true,force:true});
fs.mkdirSync(out('fonts'),{recursive:true});fs.mkdirSync(out('licenses'));

let html=fs.readFileSync(here('../index.html'),'utf8');
const swap=(from,to)=>{if(html.split(from).length!==2)throw Error('Expected exactly one match in index.html for '+from);html=html.replace(from,()=>to)};
swap(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/,'<link href="fonts.css" rel="stylesheet">');
swap('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','three.min.js');
swap('https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js','peerjs.min.js');
const left=html.match(/(?:src|href)\s*=\s*["']https?:[^"']*/g);
if(left)throw Error('The desktop app would still load from the web: '+left.join(', '));
fs.writeFileSync(out('index.html'),html);
fs.copyFileSync(mod('three/build/three.min.js'),out('three.min.js'));
fs.copyFileSync(mod('peerjs/dist/peerjs.min.js'),out('peerjs.min.js'));

const fonts=[['reggae-one','Reggae One',400],...[500,700,900].map(w=>['zen-kaku-gothic-new','Zen Kaku Gothic New',w])];
fs.writeFileSync(out('fonts.css'),fonts.map(([id,name,w])=>{
  const f=`${id}-latin-${w}-normal.woff2`;fs.copyFileSync(mod(`@fontsource/${id}/files/${f}`),out('fonts/'+f));
  return `@font-face{font-family:"${name}";font-weight:${w};font-display:block;src:url(fonts/${f}) format("woff2")}`;
}).join('\n'));
for(const [n,d]of [['three','three'],['peerjs','peerjs'],['reggae-one','@fontsource/reggae-one'],['zen-kaku-gothic-new','@fontsource/zen-kaku-gothic-new']])fs.copyFileSync(mod(d+'/LICENSE'),out(`licenses/${n}.txt`));
console.log('app/ is ready');
