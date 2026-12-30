import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

function control(props={}){
  return {...props,
    addEventListener(name,callback){this[name]=callback},
    setAttribute(name,value){this[name]=value}
  }
}
const views=['normal','gap','gap-restart']
const buttons=views.map(trace=>control({dataset:{trace}}))
const runs=views.map(run=>control({dataset:{run}}))
const nodes=Object.fromEntries(['clock','cycles','clock-text','cycle-text','latency','restore'].map(id=>[id,control()]))
nodes.clock.value=100
nodes.cycles.value=32
const document={
  getElementById: id=>nodes[id],
  querySelectorAll: query=>({'[data-trace]':buttons,'[data-run]':runs})[query]
}
const test=file=>runInNewContext(readFileSync('dist/assets/'+file+'.js','utf8'),{document})
test('trace')
for(const [i,btn] of buttons.entries()){
  btn.click()
  assert.deepEqual(runs.filter(run=>!run.hidden),[runs[i]])
  assert.deepEqual(buttons.filter(b=>b['aria-pressed']==='true'),[btn])
}
test('timing')
assert.equal(nodes.latency.value,'320 ns')
nodes.cycles.value=24
nodes.cycles.input()
assert.equal(nodes.latency.value,'240 ns')
nodes.clock.value=75
nodes.clock.input()
assert.equal(nodes.latency.value,'320 ns')
nodes.restore.click()
assert.equal(nodes.clock.value,100)
assert.equal(nodes.cycles.value,32)
assert.equal(nodes.latency.value,'320 ns')
console.log('Capture switching and timing controls passed.')
