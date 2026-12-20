import {stats,valid} from './core.mjs'
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),status=$('#statusText')
const map=await fetch('./roadmap.json').then(r=>r.json()), all=map.stages.flatMap(s=>s.skills)
const key=location.pathname.replace(/index.html$/,'')+'rynex1'
const repo={read:()=>JSON.parse(localStorage.getItem(key)),write:d=>localStorage.setItem(key,JSON.stringify(d))}
let d=repo.read()??{schema:1,values:{},history:[],mode:0}
d.version=map.version
let v=d.values,page=0,opened=null
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const steps='コンセプト決定 リファレンス選定 コード・メロディ制作 ドラム制作 ベース制作 ドロップ制作 アレンジ ミキシング マスタリング 完成・書き出し'.split(' ')
const groups={'VRChat':['ワールドBGMの観察','クラブワールドで楽曲展開を観察','気になる音色の記録','楽曲の世界観を考える'],'バイク・ドライブ':['出発前や休憩中のリファレンス鑑賞','景色から楽曲の着想を得る','停車中のアイデア記録'],'ゲーム':['BGMの観察','効果音の観察','世界観のアイデア収集'],'アニメ':['OP・EDの観察','劇伴音楽の観察','視聴後の短時間座学']}
const songs=[1,2,3],title=i=>v['title'+i]||'Hypertrance 第'+i+'曲',count=i=>steps.filter((_,j)=>v['song'+i+'-'+j]).length
const ready=s=>v[s.id+'.t']&&!v[s.id+'.p'],done=s=>v[s.id+'.t']&&v[s.id+'.p']
function save(){
 try{repo.write(d);status.textContent='● 保存済み';return true}
 catch{status.textContent='保存失敗';alert('端末に保存できません。設定からJSONを保存してください。');return false}
}
const bar=(a,n)=>`<progress max="${n}" value="${a}"></progress>`
const toggle=(k,label,name=label)=>`<label>${esc(label)}<input type="checkbox" role="switch" aria-label="${esc(name)}" data-key="${k}" ${v[k]?'checked':''}></label>`
const switches=s=>`<div class="pair">${toggle(s.id+'.t','座学',s.name+' 座学')}

${toggle(s.id+'.p','実践',s.name+' 実践')}</div>`
const link=s=>`<button class="link" data-id="${s.id}">${done(s)?'✓ ':''}${esc(s.name)} <b>›</b></button>`
const history=()=>d.history.slice(0,10).map(x=>`<p>${esc(x)}</p>`).join('')||'<p>ここに学習や制作の記録が残ります。</p>'
function home(){
 const {t,p,n,percent,done:total}=stats(all,v),stage=map.stages.find(g=>!g.skills.every(done))
 const meter=(a,name)=>`<div>${name}　<b>${Math.round(a/n*100)}%</b>${bar(a,n)}</div>`
 const next=(label,s)=>`<article><small>${label}</small>${s?link(s):'<p>すべて完了</p>'}</article>`
 return `<section class="hero"><small>PLAYER　 /　 RYNΞX</small><h1>${map.genre}</h1><strong>${stage?'STAGE '+stage.id+'　'+stage.name:'全ステージ習得'}</strong>
 <div class="wave">${Array.from({length:96},(_,i)=>`<i style="height:${5+90*Math.abs(Math.sin(i*.21)*Math.cos(i*.74))}%"></i>`).join('')}</div>
 <div class="row">総合学習達成率 <em>${percent}%</em></div>${bar(t+p,n*2)}
 <div class="grid">${meter(t,'座学')}${meter(p,'実践')}<div>習得技能　<b>${total} / ${n}</b></div><div>楽曲完成　<b>${songs.filter(i=>count(i)===10).length} / 3</b></div></div></section>
 <h2>次のクエスト</h2><div class="grid next">${next('座学　 /　 10分',all.find(s=>!v[s.id+'.t']))}${next('休日の実践',all.find(ready)||all.find(s=>!v[s.id+'.p']))}</div>
 <h2>最近の活動</h2><article>${history()}</article><p>目標　Trance・Dubstep・Melodic Bassを融合した独自ジャンルの確立</p>`
}
function card(s){
 return `<article>${link(s)}${d.mode===2?`<p>${ready(s)?'休日の実践候補 ・ ':''}${esc(s.tools)}<br>${esc(s.practice)}</p>`:d.mode===1?`<p>約10分 ・ ${esc(s.content)}<br>詳細でメモ・資料を確認</p>`:''}${switches(s)}</article>`
}
function learn(){
 const focus=map.stages.find(g=>!g.skills.every(done))
 return `<h1>スキルツリー</h1><div class="tabs">${['全体','座学','実践'].map((x,i)=>`<button class="${i===d.mode?'active':''}" data-mode="${i}">${x}</button>`).join('')}</div>`+
 (d.mode?(all.filter(s=>!v[s.id+(d.mode===1?'.t':'.p')]).sort((a,b)=>d.mode===2?Number(!!ready(b))-Number(!!ready(a)):0).map(card).join('')||'すべて完了'):
 map.stages.map(g=>{
 const a=stats(g.skills,v)
 return `<details id="g${g.id}" ${g===focus?'open':''}><summary><small>STAGE ${g.id}　 /　 ${a.percent}%　 習得 ${a.done}/${a.n}</small><br>${g.name}${bar(a.t+a.p,a.n*2)}</summary><p>成果物　${g.output}</p>${g.skills.map(card).join('')}</details>`+(g.id==='07'?`<button class="boss" data-page="2">BOSS QUEST　 第1曲完成　${count(1)}/10 ›</button>`:'')
 }).join(''))
}
function music(){
 return '<h1>楽曲制作</h1><p>どの曲からでも、好きなときに始められます。</p>'+songs.map(i=>`<details id="m${i}" ${i===1?'open':''}><summary><small>${i===1?'BOSS QUEST':'TRACK 0'+i}　 /　 ${count(i)}/10</small><br>${esc(title(i))}${bar(count(i),10)}</summary><input data-field="title${i}" aria-label="楽曲名" value="${esc(title(i))}">${steps.map((s,j)=>toggle('song'+i+'-'+j,s,'第'+i+'曲 '+s)).join('')}</details>`).join('')
}
function side(){
 let i=0
 return '<h1>サブクエスト</h1><p>気が向いたときだけ。運転中は運転に集中し、操作や記録は安全な場所に停車してから。</p>'+Object.entries(groups).map(([g,a])=>`<h2>${g}</h2><article>${a.map(x=>toggle('side'+i++,x)).join('')}</article>`).join('')+'<h2>活動履歴</h2>'+d.history.map(x=>'<p>'+esc(x)+'</p>').join('')
}
function settings(){
 return `<h1>設定とデータ</h1><article>RYNΞX QUEST　v1.0<p>Ableton Live 12 Suite<br>ロードマップ　${map.genre} v${map.version}</p>端末内のみ保存。ブラウザのデータ削除などで消える場合があります。定期的にファイルに保存してください。</article><button data-out="json">JSONバックアップを保存</button><button id="import">JSONから復元</button><input hidden type="file" accept=".json,application/json">${localStorage.getItem(key+'old')?'<button data-out="old">復元前のJSONを保存</button>':''}<button data-out="md">進捗レポートを保存（Markdown）</button><p>Safariの共有 → ホーム画面に追加 → アイコンから起動後に復元してください。</p>`
}
function detail(s){
 const id=s.id,url=v[id+'.u']||''
 modal.innerHTML=`<button id="close">閉じる ×</button><h2>${esc(s.name)}</h2>${switches(s)}${[['目的',s.purpose],['学習内容',s.content],['使用ツール',s.tools],['座学の修了条件',s.theory],['実践の修了条件',s.practice],['前提の目安',all.filter(a=>s.requires.includes(a.id)).map(a=>a.name).join('、')||'なし']].map(([a,b])=>`<small>${a}</small><p>${esc(b)}</p>`).join('')}
 ${['t','p'].map(k=>`<p>${k==='t'?'座学':'実践'}完了　${v[id+'.'+k]?new Date(v[id+'.'+k]).toLocaleString('ja-JP'):'未完了'}</p>`).join('')}
 学習メモ<textarea data-field="${id}.n">${esc(v[id+'.n'])}</textarea>参考資料URL<input type="url" data-field="${id}.u" value="${esc(url)}" placeholder="https://…"><a target="_blank" rel="noopener noreferrer">資料を開く ↗</a>`
 setURL(url)
 if(!modal.open)modal.showModal()
}
function setURL(url){const a=$('dialog a');a.hidden=!/^https?:\/\/[^\s]+$/i.test(url);if(!a.hidden)a.href=url}
function render(keep=false){
 const ids=keep?[...document.querySelectorAll('details[open]')].map(e=>e.id):null
 main.innerHTML=[home,learn,music,side,settings][page]()
 if(ids)document.querySelectorAll('details').forEach(e=>e.open=ids.includes(e.id))
 $('nav').innerHTML=['ホーム','学習','制作','サブ','設定'].map((x,i)=>`<button data-page="${i}" class="${page===i?'active':''}"><span>${['⌂','◇','♫','☆','⚙︎'][i]}</span>${x}</button>`).join('')
}
document.oninput=e=>{
 const x=e.target,k=x.dataset.field
 if(!k)return
 v[k]=x.value;save()
 if(k.endsWith('.u'))setURL(x.value)
 if(k.startsWith('title'))x.previousElementSibling.childNodes[2].textContent=title(+k.at(-1))
}
document.onchange=async e=>{
 const x=e.target,k=x.dataset.key
 if(k){
 const now=new Date(),stamp=x.checked?now.toISOString():''
 v[k]=stamp
 if(/^song[23]/.test(k)){const i=+k[4];v['ht'+(44+i)+'.p']=count(i)===10?now.toISOString():''}
 d.history.unshift(now.toLocaleString('ja-JP')+'　'+x.getAttribute('aria-label')+(stamp?' 完了':' 解除'))
 save();render(true)
 if(modal.open)detail(opened)
 }else if(x.files?.length){
 try{
 const data=JSON.parse(await x.files[0].text())
 if(!valid(data))throw Error()
 if(!confirm('現在の進捗を端末内に退避して上書きしますか？'))return
 localStorage.setItem(key+'old',JSON.stringify(d))
 data.version=map.version;repo.write(data);location.reload()
 }catch{alert('復元できません。JSON形式と端末の空き容量を確認してください。')}finally{x.value=''}
 }
}
function report(){
 return ['# RYNΞX QUEST　'+stats(all,v).percent+'%',...map.stages.flatMap(g=>['## '+g.name,...g.skills.map(s=>'- '+s.name+'　座学 '+(v[s.id+'.t']||'未')+' / 実践 '+(v[s.id+'.p']||'未')+' '+(v[s.id+'.n']||''))]),'## 楽曲',...songs.map(i=>'- '+title(i)+' '+count(i)+'/10')].join('\n')
}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const {id,mode,page:p,out}=b.dataset
 if(id)detail(opened=all.find(s=>s.id===id))
 if(b.id==='close')modal.close()
 if(mode!=null){d.mode=+mode;save();render()}
 if(p!=null){page=+p;render();scrollTo(0,0)}
 if(b.id==='import')$('input[type=file]').click()
 if(out){
 const a=document.createElement('a'),md=out==='md'
 a.download='RYNEX-'+out+'-'+Date.now()+(md?'.md':'.json')
 a.href=URL.createObjectURL(new Blob([md?report():out==='old'?localStorage.getItem(key+'old'):JSON.stringify(d,null,2)],{type:md?'text/markdown':'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
}
save();render()
if('serviceWorker' in navigator){
 const sw=navigator.serviceWorker
 sw.register('./sw.js',{type:'classic'}).then(r=>{
 function promptUpdate(){if(!r.waiting||!sw.controller)return
 $('#update').hidden=false;$('#update').onclick=()=>r.waiting?.postMessage('activate')}
 promptUpdate();r.onupdatefound=()=>r.installing.onstatechange=promptUpdate
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})
 })
 sw.oncontrollerchange=()=>location.reload()
}
