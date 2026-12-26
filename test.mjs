import {defaults,assignments,solve,replay,sequence} from './draft.mjs'
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
let miss=0
for(let m=0;m<512;m++){
 const p=[0,1,2].map(i=>['a','b','c'].filter((_,j)=>m&(1<<(3*i+j))))
 const oracle=p[0].flatMap(x=>p[1].flatMap(y=>p[2].map(z=>[x,y,z]))).filter(l=>new Set(l).size===3)
 assert.deepEqual(assignments(p),oracle)
 if(p.every(a=>a.length)&&!oracle.length)miss++
}
const checks=[]
for(let game=1;game<=5;game++)for(const fearless of [true,false]){
 const s={...defaults,game,fearless}
 for(const o of solve(s).options)for(const r of o.rows){
 const {lines,left}=replay(s,o,r)
 assert.deepEqual(lines,r.lines)
 assert.equal(replay(s,o,r,1).lines.length,r.first)
 const seq=sequence(o,r,lines[0])
 assert.equal(new Set(seq.map(x=>x[2])).size,lines.length?20:17)
 assert.equal(seq.map(x=>x[0]).join(''),lines.length?'BRBRBRBRRBBRRBRBRBBR':'BRBRBRBRRBBRRBRBR')
 checks.push({game,fearless,pick:o.pick,bans:r.bans,lines,left})
 }}
const vi=solve().options.find(o=>o.pick==='Vi')
assert.equal(vi.bad,6)
assert.deepEqual(replay(defaults,vi,vi.rows.find(r=>r.bans.join()==='Gnar,Rell')).conflict,{ids:[0,4],names:['Poppy']})
assert.equal(solve().options.find(o=>o.pick==='Poppy').bad,2)
assert.equal(solve({...defaults,game:5}).options[0].min,1)
for(const change of [{game:0},{pools:[]},{notes:[['x','x','y']]},{notes:[['vi','a','b']]},{notes:[['<script>','a','b']]}])assert.throws(()=>solve({...defaults,...change}))
const noted=solve({...defaults,notes:[['Vi','Gnar','Rell']]}).options.find(o=>o.pick==='Vi')
assert.equal(noted.rows[0].seen,1)
assert.equal(noted.bad,vi.bad)
assert.deepEqual(solve({...defaults,series:[...defaults.series.slice(0,3),defaults.series[0]]}),solve())
console.log({graphs:512,miss,branches:checks.length})
if(process.argv[2])writeFileSync(process.argv[2],JSON.stringify({defaults,checks}))


for(const o of solve().options)for(const r of o.rows){
 const board=replay(defaults,o,r)
 if(board.conflict) assert(board.conflict.names.length<board.conflict.ids.length&&!board.lines.length)
}
assert.deepEqual([0,1,2].map(i=>replay(defaults,vi,vi.rows.find(r=>r.bans.join()==='Gnar,Rell'),i).lines.length),[3,1,0])
assert.equal(solve().options.find(o=>o.pick==='Gnar').rows.find(r=>r.bans.join()==='Vi,Rell').lines.length,3)
