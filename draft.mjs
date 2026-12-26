export const roles=['Top','Jungle','Mid','Bot','Support']
export const pool=[['Gnar','Poppy'],['Vi','Wukong','Sejuani','Xin Zhao'],['Orianna'],['Jinx'],['Poppy','Rell','Braum']]
export const history=[
 ['Rumble','Jarvan IV','Ahri','Ashe','Braum','Renekton','Lee Sin','Syndra','Varus','Nautilus'],
 ['Aatrox','Maokai','Azir','Ezreal','Leona','Camille','Graves','Akali','Sivir','Thresh'],
 ['K’Sante','Wukong','Vex','Lucian','Nami','Ornn','Nocturne','Ryze','Kai’Sa','Alistar'],
 ['Gnar','Sejuani','Zoe','Smolder','Lulu','Jax','Kindred','Sylas','Zeri','Milio']]
export const priorBans=['Jayce','Caitlyn','Karma','Yone','Draven','Kalista']
export const red=['Kennen','Viego','Xayah','Rakan','Viktor']
export const fixed=[...priorBans,...red,'Orianna','Jinx','Bard','Corki']
export const defaults={pools:pool,game:3,fearless:true,series:history,notes:[]}
export function assignments(pools,excluded=[],locks=[]){
 const result=[]
 function visit(i,line){
 if(i===pools.length){if(locks.every(x=>line.includes(x)))result.push(line);return}
 for(const x of new Set(pools[i]))if(!excluded.includes(x)&&!line.includes(x))visit(i+1,line.concat(x))
 }
 visit(0,[]);return result
}
export function validate(s){
 if(!Number.isInteger(s.game)||s.game<1||s.game>5||typeof s.fearless!=='boolean')throw Error('Choose game 1–5.')
 if(!Array.isArray(s.pools)||s.pools.length!==5||!Array.isArray(s.series)||s.series.length!==4||!Array.isArray(s.notes)||s.notes.length>100)throw Error('Check pools, games and up to 100 notes.')
 const names=new Map()
 for(const [i,r] of [...s.pools,...s.series,...s.notes,[...fixed]].entries()){
 if(!Array.isArray(r)||(i<5?!r.length||r.length>6:i<9?r.length!==10:i<9+s.notes.length?r.length!==3:false)||new Set(r).size!==r.length)throw Error('Use 1–6 unique names per role, 10 per game and 3 per note.')
 for(const x of r){
 if(typeof x!=='string'||!/^\p{L}[\p{L} .’'-]{0,24}$/u.test(x)||x.trim()!==x)throw Error('Check champion spelling. Use names only.')
 const k=x.toLowerCase().replace(/[’' .-]/g,'')
 if(names.has(k)&&names.get(k)!==x)throw Error('Use consistent spelling for '+names.get(k)+'.')
 names.set(k,x)
 }}
 const used=s.fearless?s.series.slice(0,s.game-1).flat():[]
 if(new Set([...fixed,...used]).size!==fixed.length+used.length)throw Error('A prior pick conflicts with another game or the fixed script.')
 return used
}
export function setup(s=defaults){
 const used=validate(s), unavailable=[...fixed,...used]
 const picks=[...new Set(s.pools.flat())].filter(x=>!unavailable.includes(x))
 if(picks.length>14||picks.length<3)throw Error('Keep 3–14 active targets besides fixed picks for this drill.')
 const base=assignments(s.pools,unavailable.filter(x=>!['Orianna','Jinx'].includes(x)),['Orianna','Jinx'])
 if(!base.length)throw Error('No starting lineup. Include Orianna and Jinx and check earlier games.')
 return {used,picks,base}
}
export function solve(s=defaults){
 const {used,picks,base}=setup(s)
 const options=picks.filter(p=>base.some(l=>l.includes(p))).map(pick=>{
 const locks=['Orianna','Jinx',pick], start=base.filter(l=>l.includes(pick))
 const targets=picks.filter(x=>x!==pick),rows=[]
 for(const a of targets){
 const first=start.filter(l=>!l.includes(a))
 for(const b of targets)if(b!==a){
 const lines=first.filter(l=>!l.includes(b))
 const seen=s.notes.filter(n=>n[0]===pick&&n[1]===a&&n[2]===b).length
 rows.push({bans:[a,b],lines,seen,first:first.length,broken:!first.length?1:!lines.length?2:0})
 }}
 rows.sort((a,b)=>a.lines.length-b.lines.length||b.seen-a.seen||a.broken-b.broken)
 const bad=rows.filter(r=>!r.lines.length).length
 return {pick,locks,start,rows,bad,min:bad?Math.min(...rows.filter(r=>r.broken).map(r=>r.broken)):null}
 })
 return {used,picks,base,options:options.sort((a,b)=>a.bad-b.bad||b.rows[0].lines.length-a.rows[0].lines.length||b.start.length-a.start.length)}
}
export function replay(s,o,r,step=2){
 const bans=r.bans.slice(0,step)
 const blocked=[...fixed,...(s.fearless?s.series.slice(0,s.game-1).flat():[]),...bans].filter(x=>!o.locks.includes(x))
 const left=s.pools.map(p=>p.filter(x=>!blocked.includes(x)))
 const lines=o.start.filter(l=>!bans.some(x=>l.includes(x)))
 let conflict
 for(let m=1;m<32;m++){
 const ids=roles.map((_,i)=>i).filter(i=>m>>i&1), names=[...new Set(ids.flatMap(i=>left[i]))]
 if(names.length<ids.length&&(!conflict||ids.length<conflict.ids.length))conflict={ids,names}
 }
 return {left,lines,conflict}
}
export function sequence(o,r,line){
 return [...priorBans.map((x,i)=>[i%2?'R':'B','Ban',x]),['B','B1','Orianna'],['R','R1',red[0]],['R','R2',red[1]],['B','B2','Jinx'],['B','B3',o.pick],['R','R3',red[2]],['R','Ban',r.bans[0]],['B','Ban','Bard'],['R','Ban',r.bans[1]],['B','Ban','Corki'],['R','R4',red[3]],...(line?[...line.filter(x=>!o.locks.includes(x)).map((x,i)=>['B','B'+(i+4),x]),['R','R5',red[4]]]:[])]
}
