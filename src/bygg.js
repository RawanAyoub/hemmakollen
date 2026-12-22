// Bygger public/index.html från src/index.html.
// Typsnitt och bilder bakas in, och koden skrivs om så att den fungerar i äldre Safari.
// Kör i mappen src: npm install && npm run bygg
const fs = require('fs'), path = require('path');
const babel = require('@babel/core'), esbuild = require('esbuild');

const fil = n => path.join(__dirname, n);
const data = (n, typ) => 'data:' + typ + ';base64,' + fs.readFileSync(fil('tillgangar/' + n)).toString('base64');
const omvandla = kod => babel.transformSync(kod, {
  babelrc: false, configFile: false, compact: false, sourceType: 'script',
  presets: [[require.resolve('@babel/preset-env'), { forceAllTransforms: true, modules: false }]]
}).code;

(async () => {
let sida = fs.readFileSync(fil('index.html'), 'utf8')
  .replace('%%FONT%%', data('montserrat.woff2', 'font/woff2'))
  .replace('%%GRAIN%%', data('korn.png', 'image/png'))
  .replace('%%ICON%%', data('ikon.png', 'image/png'));

const skript = sida.match(/<script>([\s\S]*)<\/script>/);
const paket = (await esbuild.build({
  stdin: { contents: "import 'core-js/stable';import 'whatwg-fetch';import './app.js';", resolveDir: __dirname },
  bundle: true, write: false, format: 'iife', target: 'es2020', minifyWhitespace: true, charset: 'utf8', logLevel: 'error',
  plugins: [{
    name: 'app',
    setup(b) {
      b.onResolve({ filter: /^\.\/app\.js$/ }, () => ({ path: 'app', namespace: 'app' }));
      b.onLoad({ filter: /.*/, namespace: 'app' }, () => ({ contents: omvandla(skript[1]) }));
    }
  }]
})).outputFiles[0].text;
const kod = omvandla(paket).replace(/<\/script/g, '<\\/script');

// Syns medan appen startar. Om något går fel visas felet i stället för en tom sida.
const start = `<div id="boot" style="position:fixed;left:0;top:0;right:0;bottom:0;background:#020726;color:#fff;padding:60px 30px;font:18px/1.5 sans-serif;z-index:99">Appen startar…</div><script>
window.onerror=function(m,f,l,c){var b=document.getElementById('boot');if(b){b.innerHTML='';b.appendChild(document.createTextNode('Appen kunde inte starta: '+m+' (rad '+l+':'+c+') '+navigator.userAgent))}};
</script>`;

const reservCss = `
/* reserv för webbläsare utan grid */
@supports not (display:grid){.two>*{margin-bottom:18px}.month,.week,.lamps,.scenes,.pair,.notes,.tms,.homes{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap}.month>*{width:13.4%}.month>span:nth-child(8n+1){width:6%}.week>*{width:13.4%;margin:0 .4%}.lamps>*,.scenes>*,.homes>*,.notes>*{width:48%;margin:1%}.tms>*{width:31%;margin:1%}.pair>*{width:49%}.pair>*+*{margin-left:2%}}
#veil{cursor:pointer}#sheet{cursor:auto}
</style>`;

sida = sida
  .replace(skript[0], () => '<script>' + kod + '\n;(function(){var b=document.getElementById("boot");if(b)b.parentNode.removeChild(b)})()</script>')
  .replace('</style>', () => reservCss)
  .replace('<body>', () => '<body>\n' + start);

fs.mkdirSync(fil('../public'), { recursive: true });
fs.writeFileSync(fil('../public/index.html'), sida);
console.log('Klart: public/index.html, ' + Math.round(sida.length / 1024) + ' kB');
})().catch(fel => { console.error(fel); process.exit(1); });
