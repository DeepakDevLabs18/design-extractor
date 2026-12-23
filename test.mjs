import assert from 'node:assert/strict'
import fs from 'node:fs'
function load(name){
 const source=fs.readFileSync(new URL('./tool.js',import.meta.url),'utf8')
 return Function(source+';return tool')()
}
async function sample(name){
 const t=load(name)
 return t.run(t.sample,[],[])
}
const palette=Function(fs.readFileSync(new URL('./tool.js',import.meta.url),'utf8')+';return palette')()
assert.deepEqual(palette([255,0,0,255,0,0,0,255],1,2).edges,[1])
assert.equal(palette([255,0,0,255],1,1).colors[0].hex,'#ff0000')
console.log('design-extractor tests passed')
