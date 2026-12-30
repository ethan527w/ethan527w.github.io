import {existsSync,readdirSync,readFileSync} from 'node:fs'
import {join,dirname,resolve} from 'node:path'
import assert from 'node:assert/strict'
import {writing} from '../site/writing.mjs'
import {projects,publications} from '../site/content.mjs'
const files=readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'))
let links=0
const captions=new Set()
for (const f of files){
  const doc=readFileSync(join('dist',f),'utf8')
  assert(!/undefined|Lorem ipsum|narrow-test|docs\.google\.com|drive\.google\.com|file:\/\//i.test(doc),f)
  if(!f.includes('/') && f!=='404.html'){
    assert.equal((doc.match(/<h1[ >]/g)||[]).length,1,f)
    assert.equal((doc.match(/rel="alternate"/g)||[]).length,2,f)
    const title=doc.match(/<title>(.*?)<\/title>/)[1]
    assert(!captions.has(title+'-'+f.startsWith('zh-')),f)
    captions.add(title+'-'+f.startsWith('zh-'))
  }
  for(const [,href] of doc.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(href.startsWith('https://ethan527w.github.io/')){
      const path=new URL(href).pathname
      assert(existsSync(join('dist',path==='/'?'index.html':path)),f+' '+path)
      continue
    }
    if(/^https:|^mailto:/.test(href))continue
    if(href[0]==='#'){assert(doc.includes('id="'+href.slice(1)+'"'));continue}
    const [path,id]=href.split('#')
    const dest=path[0]==='/'?join('dist',path):join('dist',dirname(f),path)
    if(id)assert(readFileSync(dest,'utf8').includes('id="'+id+'"'),f+' #'+id)
    assert(resolve(dest).startsWith(resolve('dist')) && existsSync(dest),f+' '+href)
    links++
  }
}
const csv=readFileSync('dist/assets/events.csv','utf8').trim().split(/\r?\n/).slice(1).map(row=>row.split(','))
const captures=['normal','gap','gap-restart'].map(id=>csv.filter(r=>r[0]===id&&r[8]).map(r=>+r[8]))
assert.deepEqual(captures.map(r=>r.length),[9,5,5])
assert.deepEqual(captures[1],captures[2])
assert.equal(captures[0][0]-Number(csv[0][4]),235)
assert.equal(captions.size,2*(5+projects.length+writing.length))
assert.equal(new Set(publications.map(p=>p.href)).size,publications.length)
const map=readFileSync('dist/sitemap.xml','utf8')
const urls=[...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1])
assert.equal(new Set(urls).size,captions.size)
for (const link of urls) {
  const html=readFileSync(join('dist',new URL(link).pathname.slice(1)||'index.html'),'utf8')
  assert(html.includes('rel="canonical" href="'+link+'"'))
}
assert(readFileSync('dist/assets/Ethan_Wu_Academic_CV.pdf').subarray(0,5).equals(Buffer.from('%PDF-')))
for(const slug of ['index','studies','bio','zh-index','zh-research','zh-about']){
  assert(readFileSync('dist/'+slug+'.html','utf8').includes('href="assets/Ethan_Wu_Academic_CV.pdf"'))
}
console.log(captions.size+' bilingual content pages, '+links+' local references, '+captures.map(x=>x.length).join('/')+' BBOs. Checks passed.')
