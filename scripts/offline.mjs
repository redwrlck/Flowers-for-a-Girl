import {readFileSync,writeFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
const read = path => readFileSync(path,'utf8')
const css=read('src/style.css').replace(/\.\/(Spectral-\w+\.ttf)/g,(_,file)=>
  'data:font/ttf;base64,'+readFileSync('src/'+file).toString('base64'))
const code = ['engine','flowers','wildlife','scene','atmosphere','profiles','garden'].map(name=>
  stripTypeScriptTypes(read('src/'+name+'.ts')).replace(/^import .*$/gm,'').replace(/^export /gm,'')
).join('\n')
writeFileSync('Flowers-for-a-Girl.html',read('index.html')
.replace('</head>', ()=>'<style>'+css+'</style><!--'+read('src/Spectral-OFL.txt')+'--></head>')
.replace('</div>',read('src/layout.html')+'</div>')
.replace(/<script.*<\/script>/,()=>'<script>'+code+'\nmount(document.querySelector("#root"))</script>'))
