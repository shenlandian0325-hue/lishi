import fs from 'node:fs'

const path = 'src/data/culture.js'
let s = fs.readFileSync(path, 'utf8')
s = s.replace(/\?v=3`/, '?v=4`')
s = s.replace(/asset\('([^']+)\.svg'\)/g, "asset('$1.jpg')")
fs.writeFileSync(path, s)
const assets = [...s.matchAll(/asset\('([^']+)'\)/g)].map((m) => m[1])
console.log(assets.join('\n'))
console.log('count', assets.length)
