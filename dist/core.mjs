export function stats(list,v){
 const count=k=>list.filter(s=>v[s.id+'.'+k]).length
 const t=count('t'),p=count('p'),n=list.length
 return {t,p,n,done:list.filter(s=>v[s.id+'.t']&&v[s.id+'.p']).length,percent:Math.round(50*(t+p)/n)}
}
export function valid(d){
 return d?.schema===1 && typeof d.version==='string' && [0,1,2].includes(d.mode)
 && Array.isArray(d.history)&&d.history.every(x=>typeof x==='string')
 && d.values?.constructor===Object && Object.entries(d.values).every(([k,v])=>typeof v==='string'&&
 (/^(ht[1-9]\d*\.[nu]|title[123])$/.test(k)||
 (/^(ht[1-9]\d*\.[tp]|song[123]-\d|side([0-9]|1[0-2]))$/.test(k)&&(!v||(/^\d{4}-\d\d-\d\dT/.test(v)&&Number.isFinite(Date.parse(v)))))))
}
