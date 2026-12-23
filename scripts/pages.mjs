import {copyFileSync,mkdirSync,writeFileSync} from 'node:fs'

mkdirSync('public',{recursive:true})
copyFileSync('Flowers-for-a-Girl.html','public/index.html')
writeFileSync('public/.nojekyll','')
