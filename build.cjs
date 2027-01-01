// Single file distribution, using the included React runtime.
const fs=require('node:fs'),ts=require(process.env.MATHLAB_TS||'typescript')
const read=name=>fs.readFileSync(name,'utf8').replace(/^\uFEFF/,'')
let js=read('react-runtime.js')+'\nconst cache={"react":React,"react-dom/client":ReactDOM,"./style.css":{},"./gear.css":{}};const modules={};function require(key){if(!cache[key]){cache[key]={};modules[key](cache[key],require)}return cache[key]}\n'
for(const file of fs.readdirSync('src').filter(f=>/\.tsx?$/.test(f))){
 const r=ts.transpileModule(read('src/'+file),{fileName:file,reportDiagnostics:true,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.React,esModuleInterop:true}})
 if(r.diagnostics.length)throw Error(JSON.stringify(r.diagnostics.map(x=>x.messageText)))
 js+='modules["./'+file.split('.')[0]+'"]=function(exports,require){\n'+r.outputText+'\n};\n'
}
js+='require("./main");'
new Function(js)
fs.mkdirSync('dist',{recursive:true})
const html=read('index.html').replace('</head>',()=>'<style>'+read('src/style.css')+read('src/gear.css')+'</style></head>').replace('<script src="./three.min.js"></script>','').replace(/<script.*?<\/script>/,()=>'<script>(()=>{'+js.replace(/<\/script/gi,'<\\/script')+'})();</script>')
const three='/*\n'+read('public/three.LICENSE.txt')+'*/\n'+read('public/three.min.js')
fs.writeFileSync('dist/index.html',html.replace('<body',()=>'<script>'+three+'</script><body'))
// Keep the portable copy and the GitHub Pages entry point identical.
fs.mkdirSync('docs',{recursive:true})
fs.copyFileSync('dist/index.html','docs/index.html')
fs.writeFileSync('docs/.nojekyll','')

