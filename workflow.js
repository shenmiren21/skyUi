// Ferry UI · data-driven workflow controls
(()=>{
const css=`
:host{display:block;container-type:inline-size;font:400 13px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;color:var(--fy-ink,#23262b);--muted:#69727f;--edge:#e9ebef;--wash:#f4f5f7;--dark:var(--fy-accent,#343639);font-variant-numeric:tabular-nums}
*{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
main{background:var(--fy-card,#fff);border:1px solid #1628411a;border-radius:var(--fy-radius,18px);box-shadow:0 2px 5px #17213b05;padding:0 18px 6px}
header,section,footer,.line,.choice,label,button{display:flex;align-items:center;gap:10px}
header{padding:17px 0 14px;flex-wrap:wrap}header b{font-size:15px;letter-spacing:.15px}
section,footer{padding:12px 0;flex-wrap:wrap}section+section,footer{border-top:1px solid var(--edge)}
footer{justify-content:space-between;color:var(--muted);font-size:12px}
.g{flex:1}.line{gap:5px;flex-wrap:wrap}small{font-size:12px;display:block;color:var(--muted);margin-top:2px}
b,strong{font-weight:600}button,input{font:inherit;color:inherit}button{cursor:pointer;justify-content:center;border-radius:10px;border:1px solid #20283921;background:white;box-shadow:0 1px 2px #121d3306;padding:5px 11px;gap:5px;transition:background .14s}
button:hover{background:#f2f3f5}button:disabled{opacity:.4;cursor:default}
button:focus-visible,input:focus-visible{outline:2px solid #737b88;outline-offset:2px}
button.primary{background:var(--dark);color:white}button.primary:hover{filter:brightness(1.2)}
button.bare{background:transparent;border:none;box-shadow:none;text-align:left;padding:3px 0;justify-content:flex-start}
button.bare:hover{color:#426998}button.square{width:31px;height:31px;padding:0}
svg{width:16px;height:16px;flex:none}i{display:grid;place-items:center;width:35px;height:35px;border-radius:11px;background:var(--t,#edf3ff);color:var(--c,#4775bd);flex:none}i svg{width:19px;height:19px}
.choice{border-radius:11px;background:var(--wash);padding:3px;gap:1px;flex-wrap:wrap}.choice button{background:transparent;border-color:transparent;box-shadow:none;padding:3px 10px;color:var(--muted);border-radius:8px;font-size:12px}
.choice button[aria-pressed=true]{background:white;color:inherit;box-shadow:0 1px 3px #151b2a1c;border-color:#20283912}
label{cursor:pointer;gap:6px}input[type=checkbox]{width:16px;height:16px;accent-color:var(--dark);margin:0;cursor:pointer}
.search{background:var(--wash);border-radius:11px;padding:8px 11px;color:var(--muted);margin-bottom:5px}
.search input{flex:1;outline:none;border:none;background:none;color:#23262b}.search:focus-within{box-shadow:inset 0 0 0 1px #858e9b}
.pill{font-size:11px;color:#187759;background:#e9f7ef;padding:3px 8px;border-radius:20px}
.box{background:var(--wash);border-radius:11px;padding:12px;flex-basis:100%;white-space:pre-wrap}
.empty{text-align:center;color:var(--muted);padding:26px 0}
table{border-collapse:collapse;width:100%;table-layout:fixed}th,td{text-align:center;padding:12px 1px;border-top:1px solid var(--edge)}th{font-weight:500;font-size:12px;color:var(--muted)}th:first-child,td:first-child{text-align:left;width:36%}td label{justify-content:center;min-height:28px}
pre{margin:0 0 12px;white-space:pre-wrap;overflow:hidden;border:1px solid var(--edge);border-radius:12px;font:13px/1.8 ui-monospace,monospace}
pre div{padding:5px 10px}pre span{display:inline-block;min-width:32px;color:#777f8b}.add{background:#edf9f2;color:#17674b}.del{background:#fff1ee;color:#a34234}
mark{background:#fff0bd;border-radius:3px}.rank{color:var(--muted);font-size:12px}
@container(max-width:420px){main{padding:0 12px 5px}header,section{gap:7px}.choice button{padding:4px 7px}button{min-height:34px}section>.g{flex-basis:48%}.line{gap:4px}header .choice{margin-left:auto}}
@media(pointer:coarse){button,button.square{min-height:40px}button.square{width:40px}td label{min-height:40px}}
`
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const icons={"chat": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v9A1.5 1.5 0 0118.5 16H9l-5 4z\"/><path d=\"M12 7.5v4\"/><circle cx=\"12\" cy=\"13.8\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></svg>", "search": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/></svg>", "star": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z\"/></svg>", "sparkle": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/><path d=\"M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z\"/></svg>", "sliders": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1\"/><circle cx=\"16\" cy=\"7\" r=\"2.2\"/><circle cx=\"10\" cy=\"12\" r=\"2.2\"/><circle cx=\"18\" cy=\"17\" r=\"2.2\"/></svg>", "folder": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7.5A1.5 1.5 0 014.5 6h4l2 2.5h9A1.5 1.5 0 0121 10v7.5a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5z\"/></svg>", "rotate": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"7\" y=\"3\" width=\"10\" height=\"18\" rx=\"2.5\"/><path d=\"M11 17.8h2\"/></svg>", "chevD": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 9.5L12 16l7-6.5\"/></svg>"}
const icon=(n,i=0)=>'<i style="'+['','--t:#e4f6ef;--c:#198562','--t:#fff2de;--c:#b5751d','--t:#f0edfd;--c:#7759bc'][i%4]+'">'+icons[n]+'</i>'
icons.rotate='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v5h5M3.5 10a9 9 0 1 1 .4 5M12 7v5l3 2"/></svg>'
const btn=(k,t,i=0,c='',attr='')=>'<button type="button" data-id="'+k+i+'" data-action="'+k+'" data-i="'+i+'" class="'+c+'" '+attr+'>'+t+'</button>'
const check=(k,i,v,label)=>'<input type="checkbox" data-id="'+k+i+'" data-action="'+k+'" data-i="'+i+'" aria-label="'+esc(label)+'" '+(v?'checked':'')+'>'
const seg=(labels,v)=>'<div class="choice">'+labels.map((t,i)=>btn('mode',t,i,'','aria-pressed="'+(v===i)+'"')).join('')+'</div>'
const note=t=>'<div class="empty">'+esc(t)+'</div>'
const foot=(a,b='')=>'<footer><span role="status">'+a+'</span>'+b+'</footer>'
const meta=(a,b)=>'<div class="g"><strong>'+esc(a)+'</strong><small>'+esc(b)+'</small></div>'
const clone=x=>JSON.parse(JSON.stringify(x))
class Control extends HTMLElement{
 constructor(){
  super();this.r=this.attachShadow({mode:'open'})
  this.r.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(b)this.run(b.dataset.action,+b.dataset.i,b.dataset.id)})
  this.r.addEventListener('compositionend',e=>e.target.dispatchEvent(new Event('input',{bubbles:true})))
  this.r.addEventListener('input',e=>{if(!e.isComposing&&e.target.type==='search'){this.q=e.target.value;this.draw('q')}})
 }
 connectedCallback(){if(!this.d)this.data=JSON.parse(this.getAttribute('config')||'{}')}
 set data(d){
  this.d=clone(d);this.rows=this.d.items??=[];this.kind=this.localName.slice(3);this.mode=d.mode||0;this.q='';this.open=-1;this.msg='';this.draw()
 }
 get data(){return clone(this.d)}
 run(action,i,id){
  const a=this.rows,x=a[i],d=this.d
  this.msg=''
  switch(action){
   case 'mode':d.mode=this.mode=i;this.open=-1;break
   case 'open':this.open=this.open===i?-1:i;break
   case 'pin':x.pinned=!x.pinned;break
   case 'toggle':x.selected=!x.selected;break
   case 'column':{const on=!a.every(r=>r.values[i]);a.forEach(r=>r.values[i]=on);break}
   case 'cell':{const n=d.columns.length,r=a[Math.floor(i/n)];r.values[i%n]=!r.values[i%n];break}
   case 'up':case 'down':{const j=i+(action==='up'?-1:1);if(!a[j])return;[a[i],a[j]]=[a[j],a[i]];id=(j===0?'down':j===a.length-1?'up':action)+j;break}
   case 'accept':case 'skip':case 'undo':x.status=action==='undo'?'':action;break
   case 'choose':d.active=i;break
   case 'restore':d.active=i;this.open=-1;id='open'+i;break
  }
  this.draw(id)
  this.dispatchEvent(new CustomEvent('fy-change',{bubbles:true,composed:true,detail:{action,index:i,data:this.data}}))
 }
 draw(id){
  const d=this.d,a=this.rows
  this.r.innerHTML='<style>'+css+'</style><main><header><b class="g">'+esc(d.title)+'</b>'+this.tools()+'</header>'+(a.length?this[this.kind]():note(d.empty||'暂无内容'))+'</main>'
  this.r.querySelectorAll('[data-action=column]').forEach((b,i)=>{b.indeterminate=!b.checked&&a.some(x=>x.values[i])});if(id){let el=this.r.querySelector('[data-id="'+id+'"]')||this.r.querySelector('button:not(:disabled)');el?.focus({preventScroll:true});if(id==='q'&&el)el.setSelectionRange(this.q.length,this.q.length)}
 }
 tools(){
  const labels={finder:['全部','已收藏'],compare:['完整','仅变更'],review:['待处理','已处理'],transfer:['可选','已选']}[this.kind]
  return labels?seg(labels,this.mode):'<small>'+this.rows.length+' 项</small>'
 }
 finder(){
  const q=this.q.toLowerCase().trim()
  const hit=t=>{t=String(t??'');let p=t.toLowerCase().indexOf(q);return !q||p<0?esc(t):esc(t.slice(0,p))+'<mark>'+esc(t.slice(p,p+q.length))+'</mark>'+esc(t.slice(p+q.length))}
  return '<label class="search">'+icons.search+'<input type="search" data-id="q" aria-label="搜索" placeholder="搜索标题或正文" value="'+esc(this.q)+'"></label>'+(this.rows.map((x,i)=>{
   if((this.mode&&!x.pinned)||![x.name,x.text,x.detail].some(t=>String(t??'').toLowerCase().includes(q)))return ''
   return '<section>'+icon('chat',i)+'<div class="g">'+btn('open','<b>'+hit(x.name)+'</b>',i,'bare','aria-expanded="'+(this.open===i)+'"')+'<small>'+hit(x.text)+'</small></div><small>'+esc(x.time)+'</small>'+btn('pin',icons.star,i,'square','aria-label="收藏 '+esc(x.name)+'" aria-pressed="'+!!x.pinned+'" style="'+(x.pinned?'color:#b37315;background:#fff6de;border-color:transparent':'')+'"')+(this.open===i?'<div class="box">'+hit(x.detail||x.text)+'</div>':'')+'</section>'
  }).join('')||note('没有匹配的记录'))
 }
 matrix(){
  const a=this.rows,c=this.d.columns||[],n=c.length
  return '<div style="overflow:auto"><table style="min-width:'+Math.max(0,n*66+80)+'px"><thead><tr><th>项目</th>'+c.map((v,i)=>'<th><label style="justify-content:center">'+check('column',i,a.every(x=>x.values[i]),'全选 '+v)+esc(v)+'</label></th>').join('')+'</tr></thead><tbody>'+a.map((x,i)=>'<tr><td>'+esc(x.name)+'</td>'+c.map((v,j)=>'<td><label>'+check('cell',i*n+j,x.values[j],x.name+' '+v)+'</label></td>').join('')+'</tr>').join('')+'</tbody></table></div>'+foot('已选 '+a.reduce((t,x)=>t+x.values.filter(Boolean).length,0)+' / '+n*a.length,'按列全选')
 }
 compare(){
  let plus=0,minus=0
  const lines=this.rows.map((x,i)=>{let k=x.type==='add'?'+':x.type==='del'?'−':' ';if(k==='+')plus++;else if(k==='−')minus++;else if(this.mode)return ''
   return '<div class="'+(k==='+'?'add':k==='−'?'del':'')+'"><span>'+(i+1)+'</span>'+k+' '+esc(x.text)+'</div>'
  }).join('')
  return (lines?'<pre>'+lines+'</pre>':note('没有差异'))+foot('新增 '+plus+' 行　删除 '+minus+' 行',esc(this.d.caption))
 }
 review(){
  return this.rows.map((x,i)=>!!x.status!==!!this.mode?'':'<section>'+icon('sparkle',i)+meta(x.name,x.text)+'<div class="line">'+(x.status?'<small>'+(x.status==='accept'?'已采纳':'已忽略')+'</small>'+btn('undo','撤销',i):btn('skip','忽略',i)+btn('accept','采纳',i,'primary'))+'</div></section>').join('')||note('暂无此类记录')
 }
 profiles(){
  return this.rows.map((x,i)=>'<section>'+icon('sliders',i)+meta(x.name,x.text)+(this.d.active===i?'<span class="pill">使用中</span>':btn('choose','切换',i))+'</section>').join('')
 }
 snapshots(){
  return this.rows.map((x,i)=>'<section>'+icon('rotate',i)+meta(x.name,x.text)+(this.d.active===i?'<span class="pill">当前</span>':btn('open',this.open===i?'取消':'查看',i))+(this.open===i?'<div class="box">'+esc(x.detail)+'<div style="margin-top:10px">'+btn('restore','选择此版本',i,'primary')+'</div></div>':'')+'</section>').join('')
 }
 priority(){
  return this.rows.map((x,i)=>'<section><span class="rank">'+String(i+1).padStart(2,'0')+'</span>'+meta(x.name,x.text)+'<div class="line">'+['up','down'].map((k,j)=>btn(k,'<span style="display:flex;transform:rotate('+(j?0:180)+'deg)">'+icons.chevD+'</span>',i,'square','aria-label="'+(j?'下移':'上移')+esc(x.name)+'" '+(i===(j?this.rows.length-1:0)?'disabled':''))).join('')+'</div></section>').join('')
 }
 transfer(){
  return (this.rows.map((x,i)=>!!x.selected!==!!this.mode?'':'<section>'+icon('folder',i)+meta(x.name,x.text)+btn('toggle',x.selected?'移出':'加入',i)+'</section>').join('')||note('暂无项目'))+foot('已选 '+this.rows.filter(x=>x.selected).length+' / '+this.rows.length)
 }
}
for(const k of ['finder','matrix','compare','review','profiles','snapshots','priority','transfer']){
 if(!customElements.get('fy-'+k))customElements.define('fy-'+k,class extends Control{})
}
})()
