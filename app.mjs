import {defaults,roles,solve,replay,sequence} from './draft.mjs'
const $=x=>document.querySelector(x), dialog=$('dialog')
let s=structuredClone(defaults), model=solve(s), pick='Vi', pair=['Gnar','Rell'], step=2, idx=0
const selected=()=>model.options.find(x=>x.pick===pick)
const branch=o=>o.rows.find(x=>x.bans.join()===pair.join())
const action=(a,t,cls='')=>'<button class="'+cls+'" data-act="'+a+'">'+t+'</button>'
function art(count){
 const color=count?'#73ceff':'#ff8e62'

 return `<svg viewBox="0 0 380 290" role="img" aria-label="${count} valid lineups"><g fill="none" stroke="${color}">
 ${Array.from({length:27},(_,i)=>`<rect x="${95-i*1.3}" y="${50-i*1.3}" width="${190+i*2.6}" height="${190+i*2.6}" rx="${24+i*2}" opacity="${.42-i*.013}" transform="rotate(${45+i*2.7} 190 145)"/>`).join('')}
 <path d="M20 145h62m216 0h62M190 12v31m0 204v31" stroke-dasharray="3 5"/>
 <circle cx="190" cy="145" r="92" fill="#0c111c" stroke-opacity=".6"/><circle cx="190" cy="145" r="86" stroke-width="4" stroke-dasharray="1 8" opacity=".55"/>
 <path d="M100 128v34m180-34v34" stroke-width="5"/></g>
 <g text-anchor="middle" font-family="Consolas,monospace" fill="${color}" font-size="12" letter-spacing="2"><text x="190" y="99">VALID FIVES</text>
 <text x="190" y="173" fill="white" font-family="Impact, sans-serif" font-size="${count>99?54:78}">${count}</text><text x="190" y="202">LINEUPS</text></g></svg>`
}
function refresh(next=s){
 const result=solve(next)
 s=next;model=result
 const o=selected()||model.options[0]
 pick=o.pick
 pair=(branch(o)||o.rows[0]).bans
 idx=0;render()
}
function counter(o){
 for(const alt of model.options){
  if(!pair.includes(alt.pick))continue
  const bans=pair.map(x=>x===alt.pick?o.pick:x)
  const reply=alt.rows.find(r=>r.bans.join()===bans.join())
  if(reply?.lines.length)return {alt,bans,n:reply.lines.length}
 }
}
function render(){
 const o=selected(),r=branch(o),{lines,left,conflict:c}=replay(s,o,r,step),line=lines[idx]||lines[0]
 const name=c?.ids.map(i=>roles[i]).join(' + ')
 const fixed=!!lines.length
 const rescue=model.options.filter(x=>branch(x)?.lines.length).sort((a,b)=>a.bad-b.bad)
 const best=rescue[0], swap=counter(o)

 const chips=(p,i)=>p.map(x=>{
 const gone=!left[i].includes(x),locked=o.locks.includes(x),shared=c?.ids.includes(i)&&!gone
 return '<span class="'+(gone?'gone':shared?'clash':locked?'lock':'')+'" title="'+(gone?model.used.includes(x)?'Earlier game':r.bans.slice(0,step).includes(x)?'Opponent ban':'Fixed script':locked?'Secured':shared?'Bottleneck':'In pool')+'">'+(locked?'◆ ':'')+x+'</span>'
 }).join('')
 const title=fixed?'Five roles covered':c?.names.length===1&&c.ids.length===2?'One pick.<br>Two roles.':c?'Pool exhausted':'Lock conflict'
 const desc=fixed?'One valid assignment in role order. '+line.join(' / ')+'.':c?name+' '+(c.names.length?'need '+c.ids.length+' distinct picks. Only '+c.names.join(', ')+' remain'+(c.names.length===1?'s':'')+'.':'has no remaining option.'):'The available roles cannot fit all three secured picks.'
 $('#desk').innerHTML=`<div class="row head"><div><small><em>BLUE SIDE</em>　/　PRE-MATCH REHEARSAL</small><h1>Who gets the third pick?</h1></div>
 <div class="tools"><select aria-label="Series game" id="game">${[1,2,3,4,5].map(g=>'<option '+(s.game===g?'selected':'')+' value="'+g+'">Game '+g+'</option>').join('')}</select>
 ${action('mode',s.fearless?'Fearless on':'Fearless off',s.fearless?'on':'')}${action('history',model.used.length+' out ↗')}${action('reset','Reset')}</div></div>
 <div class="layout"><div class="box"><div class="top row"><div class="tools"><small>B1</small> Orianna　<small>B2</small> Jinx</div><div class="tools"><small><em>B3</em></small><select id="pick" aria-label="Third blue pick">${model.options.map(x=>'<option '+(x===o?'selected':'')+'>'+x.pick+'</option>').join('')}</select>${action('replies','Red bans ↗')}</div></div>
 <div class="stage ${fixed?'safe':''}"><div class="story"><div class="badge">${fixed?'DRAFT VIABLE':'NO VALID FIVE'}　 /　${step} OF 2 BANS</div><h2>${title}</h2><p>${desc}</p></div>${art(lines.length)}</div>
 <div class="bottom"><div class="tabs">${['B3 locked','Red ban 4','Red ban 5'].map((x,i)=>action('step'+i,'<small>'+x+'</small>'+(i?r.bans[i-1]:o.pick),i===step?fixed?'on':'hot':'')).join('')}</div>
 ${s.pools.map((p,i)=>'<div class="lane"><b class="'+(c?.ids.includes(i)?'red':'')+'">'+roles[i]+'</b><div>'+chips(p,i)+'</div></div>').join('')}
 <div class="row note"><span>◆ Secured　 /　 Crossed out = unavailable</span>${lines.length>1?action('next','Lineup '+(idx+1)+' of '+lines.length+' →'):''}</div></div></div>
 <aside class="box rank"><div class="row"><h2>Pick exposure</h2><small> B3 </small></div><p>Orange ticks mark broken replies. Fewer is better.</p>
 ${model.options.map(x=>action('pick'+model.options.indexOf(x),'<span>'+x.pick+'</span><span class="meter">'+x.rows.map(z=>'<i class="'+(z.lines.length?'survive':'loss')+'"></i>').join('')+'</span><b>'+x.bad+'/'+x.rows.length+'</b>','item '+(x===o?'chosen':''))).join('')}
 <div class="cut"><small><em>${!r.lines.length&&!best?'SWAP THE BAN TARGET':'REPLAY THE SAME BANS'}</em></small>
 ${!r.lines.length&&best?`<h2>Try ${best.pick} at B3</h2><p>${r.bans.join(' → ')} still leaves ${branch(best).lines.length} valid lineup${branch(best).lines.length===1?'':'s'}. Across all pairs, ${best.bad} still break this pick.</p>${action('try'+model.options.indexOf(best),'Rewind & lock '+best.pick+' →','cta')}`:r.lines.length?`<h3>Survives both bans</h3><p>Inspect another reply to test the limits of this pick.</p>${action('replies','Explore all replies →','cta')}`:swap?`<h3>Secure ${swap.alt.pick} instead</h3><p>Red can no longer ban ${swap.alt.pick}. Test ${swap.bans.join(' → ')} instead. That leaves ${swap.n} lineup${swap.n===1?'':'s'}. Other replies can still break it.</p>${action('swap','Rewind & lock '+swap.alt.pick+' →','cta')}`:'<p>No direct rescue. Expand the pool or try different bans.</p>' }
 <p>Fastest collapse · ${o.min?o.min+' ban'+(o.min===1?'':'s'):'none in two'}<br>Scenario counts, not win odds.</p></div></aside></div>
 <div class="box wide scan"><div><small><em>REPLY MAP　/　${o.rows.length} SCENARIOS</em></small><h2>Where does it break?</h2><p>Read ban 4 down the left, then ban 5 across the top. Select a cell to replay both bans.</p><div class="selected">${r.bans.join('　→　')}</div><p class="path">${o.start.length} <span>→</span> ${r.first} <span>→</span> <em class="${r.lines.length?'':'red'}">${r.lines.length}</em></p><small>Lineups · start / first ban / both</small></div>${matrix(o,r)}</div>
 <div class="box wide"><div class="row"><h2>Draft script</h2>${action('copy','Copy coach note')}</div>
 <p>Fixed red picks and blue bans. ${step<2?'Select Red ban 5 for the full sequence.':!fixed?'Blue cannot field five. The draft stops before B4.':'All ten picks and ten bans shown.'}</p>
 <div class="events">${script(o,r,line)}</div><div id="msg" role="status"></div></div>`
}

function modal(html){
 $('#panel').innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function edit(){
 const input=(k,t,v)=>'<label>'+t+'<input id="'+k+'" value="'+v.join(', ')+'"></label>'
 modal(`<h2>Coach's notebook</h2><p>Local session only. Enter 1–6 champions per role, separated by commas. Keep Orianna and Jinx in the pools. The script fixes every other pick except B3, B4 and B5. Names are labels, not patch-validated.</p>
 ${s.pools.map((v,i)=>input('p'+i,roles[i],v)).join('')}
 <details><summary>Series history · ten picks per game</summary>${s.series.map((v,i)=>input('h'+i,'Game '+(i+1),v)).join('')}</details>
 <label>Prior scrims · one B3, red ban 4, red ban 5 per row<textarea rows="3" id="notes" placeholder="Vi, Gnar, Rell">${s.notes.map(n=>n.join(', ')).join('\n')}</textarea></label>
 <p>Use only earlier observations from this scenario. Exact counts break ties and never change feasibility. Clear notes if the context changes.</p><div role="alert" class="status"></div>${action('apply','Apply & recalculate','cta')}`)
}
function list(){
 const o=selected()
 modal('<h2>Red replies to '+o.pick+'</h2><p>All ordered pairs in the active target pool. Sorted by surviving lineups, then prior observations. Blue bans Bard between the two red bans.</p><div class="pairs">'+o.rows.map((x,i)=>action('row'+i,x.bans.join(' → ')+'<span class="'+(x.lines.length?'edge':'red')+'">'+(x.seen?x.seen+' seen · ':'')+x.lines.length+' left</span>')).join('')+'</div>')
}
function rules(){
 modal(`<h2>Why the last flex matters</h2><p>This is a scripted blue-side coaching exercise. All pools and previous games are invented. Try Game 3, Vi, then Gnar → Rell. Top and Support both need Poppy. One champion can fill only one role.</p>
 <h3>Change one decision</h3><p>Rewind changes B3 and keeps the same two bans whenever possible. If you secure a ban target, choose another pair from Red bans. The list defaults to a worst case when a reply becomes unavailable.</p>
 <h3>What is counted?</h3><p>Each distinct five-role assignment must contain all three blue locks. The solver filters earlier picks on both sides in Fearless. It enumerates ordered pairs from the remaining active pool, excluding every scripted pick and ban. This does not model all possible red picks, off-pool bans or opponent adaptation.</p>
 <p>Rank by fewer failed pairs, then more lineups in the worst reply, then more initial assignments. Rewind only compares picks against the same pair. No estimated probabilities. No match telemetry.</p>`)
}
function change(next){
 try{refresh(next);dialog.close()}catch(e){
 if(dialog.open&&$('.status'))$('.status').textContent=e.message
 else{render();modal('<h2>Check this scenario</h2><p id="err"></p>'+action('edit','Edit pools'));$('#err').textContent=e.message}
 }}
document.addEventListener('change',e=>{
 if(e.target.id==='game')change({...s,game:Number(e.target.value),notes:[]})
 if(e.target.id==='pick'){pick=e.target.value;step=2;refresh()}
})
document.addEventListener('click',async e=>{
 const a=e.target.closest('button')?.dataset.act
 if(!a)return
 const o=selected(),r=branch(o)
 if(a==='close')return dialog.close()
 if(a==='rules')return rules()
 if(a==='edit')return edit()
 if(a==='replies')return list()
 if(a==='history')return modal('<h2>Earlier picks · both teams</h2><p>'+(s.fearless?'Each prior pick leaves the pool. Earlier bans do not carry over.':'Fearless off. All earlier picks are reusable.')+'</p>'+s.series.slice(0,s.game-1).map((v,i)=>'<h3>Game '+(i+1)+'</h3><p>'+v.join(' · ')+'</p>').join('')+(s.game===1?'<p>No prior games.</p>':'')+action('edit','Edit notebook'))
 if(a==='apply'){
 const split=x=>x.split(',').map(z=>z.trim()),get=id=>split($('#'+id).value)
 return change({...s,pools:roles.map((_,i)=>get('p'+i)),series:s.series.map((_,i)=>get('h'+i)),notes:$('#notes').value.split(/\r?\n/).filter(x=>x.trim()).map(split)})
 }
 if(a==='mode')return change({...s,fearless:!s.fearless,notes:[]})
 if(a==='reset')return modal('<h2>Restore the sample?</h2><p>Replaces the current local pools, games and notes.</p>'+action('restore','Restore Game 3','cta'))
 if(a==='restore'){pick='Vi';pair=['Gnar','Rell'];step=2;return change(structuredClone(defaults))}
 if(a==='copy'){
 const note=['LAST FLEX · G'+s.game+' · Fearless '+(s.fearless?'on':'off'),'B3 '+pick+' · '+r.bans.join(' → '),r.lines.length+' final lineups · '+o.bad+'/'+o.rows.length+' broken pairs',r.lines[0]?.join(' / ')||'No valid five','Scripted drill, not win odds.'].join('\n')
 try{await navigator.clipboard.writeText(note);$('#msg').textContent='Final branch copied.'}catch{modal('<h2>Copy manually</h2><textarea rows="6" readonly>'+note+'</textarea>')}
 return
 }
 const previous=idx
 idx=0
 if(a.startsWith('row')){pair=o.rows[Number(a.slice(3))].bans;step=2;dialog.close()}
 if(a.startsWith('step'))step=Number(a.slice(4))
 if(a.startsWith('try')||a.startsWith('pick')){pick=model.options[Number(a.replace(/\D/g,''))].pick;step=2;refresh();$('.top').scrollIntoView({block:'nearest'});return}
 if(a==='swap'){const alt=counter(o);pick=alt.alt.pick;pair=alt.bans;step=2;refresh();$('.top').scrollIntoView({block:'nearest'});return}
 if(a.startsWith('cell')){pair=o.rows[Number(a.slice(4))].bans;step=2;render();$('.top').scrollIntoView({block:'start'});return}
 if(a==='next')idx=(previous+1)%replay(s,o,r,step).lines.length
 render()
})
render()
function matrix(o,r){
 const targets=model.picks.filter(x=>x!==o.pick)
 const heads=targets.map((x,i)=>'<b title="'+x+'">'+(i+1)+'</b>').join('')
 return `<div class="mapscroll"><div class="map" style="--cols:${targets.length}"><small>4th ↓ / 5th →</small>${heads}
 ${targets.map((x,i)=>'<label>'+(i+1)+'　'+x+'</label>'+targets.map(y=>{
 if(y===x)return '<span>—</span>'
 const j=o.rows.findIndex(z=>z.bans[0]===x&&z.bans[1]===y), z=o.rows[j]
 return '<button aria-label="'+x+' then '+y+', '+z.lines.length+' lineups" title="'+x+' → '+y+'" class="'+(z.lines.length?'ok':'fail')+(z===r?' focus':'')+'" data-act="cell'+j+'">'+z.lines.length+'</button>'
 }).join('')).join('')}</div></div>`
}
function script(o,r,line){
 const seq=sequence(o,r,line).slice(0,[12,14,20][step])
 return ['Opening bans','First picks','Pressure bans','Closing picks'].map((title,i)=>{
 const a=[0,6,12,16][i],b=[6,12,16,20][i]
 return '<section class="phase"><small>0'+(i+1)+'　'+title+'</small>'+Array.from({length:b-a},(_,k)=>{
 const n=k+a,entry=seq[n]
 if(!entry)return '<div class="waiting">'+String(n+1).padStart(2,'0')+'　'+(step===2?'Blocked':'Pending')+'</div>'
 const [team,t,x]=entry
 return '<div class="'+(team==='R'?'enemy ':'')+(t==='Ban'?'ban ':'')+([10,12,14].includes(n)?'key':'')+'"><small>'+String(n+1).padStart(2,'0')+'</small><b>'+(t==='Ban'?team+' ×':t)+'</b><span>'+x+'</span></div>'
 }).join('')+'</section>'
 }).join('')
}
