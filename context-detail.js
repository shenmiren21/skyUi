// Ferry UI · context accounting detail
(()=>{
const tag='fy-context-detail'
if(customElements.get(tag))return
const sample={
 capacity:486400, compressions:0, speed:32.6,
 parts:[['消息',152180],['系统提示',12180],['系统工具',8080],['技能',2080],['规则',2080],['MCP 工具',1780],['未分类',12020]],
 threads:[['主线程',21100000,11.97394],['子智能体',1726336,1.151436]],
 cached:22529040,uncached:243065,output:54231,
 costs:[1.94452,9.011616,2.16924]
}
const css=`
:host{display:block;min-width:0;font:13px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:var(--fy-ink,#202126);font-variant-numeric:tabular-nums;--muted:#696b72;--line:#e9eaec}
*{box-sizing:border-box;min-width:0}
article{width:100%;background:var(--fy-card,#fff);border:1px solid #20253111;border-radius:var(--fy-radius,16px);box-shadow:0 12px 32px #19233912,0 2px 7px #14203209;container-type:inline-size}
.inner{padding:16px 17px 14px}
header,footer,.summary,summary,.launch{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
header{font-size:15px;font-weight:600;letter-spacing:.15px}
.badge{border-radius:20px;padding:3px 9px;font-size:12px;font-weight:400;background:#f5f5f6;color:var(--muted)}
.summary{margin-top:13px;color:var(--muted)}
strong{font-weight:600;color:var(--fy-ink,#202126)}
.summary strong{font-size:15px}
.track{display:flex;overflow:hidden;height:8px;border-radius:20px;background:#e4e5e8;margin:10px 0}
.track span{background:var(--color)}
.row{display:grid;align-items:center;grid-template-columns:minmax(0,1fr) auto minmax(53px,auto);gap:10px;padding:4px 0}
.row>span:first-child{display:flex;align-items:center;gap:8px;overflow-wrap:anywhere}
.row>span:first-child:before{content:"";width:10px;height:10px;border-radius:3px;background:var(--color);flex:none}
.row>span+span{text-align:right;color:var(--muted);white-space:nowrap}
.row b{color:var(--fy-ink,#202126);font-weight:550}
details,footer{border-top:1px solid var(--line);margin-top:12px;padding-top:12px}
summary{cursor:pointer;font-size:12px;color:var(--muted);list-style:none}
summary::-webkit-details-marker{display:none}
summary strong{font-size:13px}
summary:hover,summary:focus-visible{color:#21242a}
summary span:after{content:"";display:inline-block;width:5px;height:5px;vertical-align:3px;margin-left:7px;border:solid currentColor;border-width:0 1px 1px 0;transform:rotate(-45deg);opacity:.65}
details[open] summary span:after{transform:rotate(45deg)}
footer{font-weight:500}
.launch{border:1px solid #20253220;background:white;color:inherit;cursor:pointer;padding:8px 13px;border-radius:24px;box-shadow:0 2px 5px #151d2809;font:inherit;margin:auto}
.ring{width:18px;height:18px;border-radius:50%;background:conic-gradient(#4b535e var(--p),#e1e3e7 0);mask:radial-gradient(circle,transparent 45%,black 48%)}
[popover]{padding:0;background:transparent;color:inherit;border:0;position:fixed;inset:auto;margin:0;width:min(409px,calc(100vw - 20px));border-radius:16px;max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;box-shadow:0 12px 42px #20263125,0 2px 9px #20263114;scrollbar-width:thin}
[popover] article{box-shadow:none}
:focus-visible{outline:2px solid #777e8c;outline-offset:3px}
@container(max-width:345px){.inner{padding:13px 12px}.row{gap:6px;font-size:12px;grid-template-columns:minmax(0,1fr) auto minmax(44px,auto)}.row>span:first-child{gap:5px}.summary{font-size:12px}.summary strong,header{font-size:14px}}
@container(max-width:286px){.row.money{grid-template-columns:1fr auto}.money span:last-child{grid-column:1/-1}.row{row-gap:0}}
`
const safe=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const number=x=>Number.isFinite(x)&&x>=0?x:0
const sum=(rows,k)=>rows.reduce((n,x)=>n+number(x[k]),0)
const fmt=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1000?(n/1000).toFixed(1)+'k':String(n)
const money=n=>'$'+n.toFixed(4)
const pct=(a,b)=>b?(100*a/b).toFixed(1)+'%':'—'
const colors=['#3e65df','#b9602e','#408880','#857356','#838ba1','#596a81','#8b929a']
const blue='#437fb4',green='#418881',amber='#b06f2d'
function group(rows,palette,denom=sum(rows,1),byCost=false){
 const total=sum(rows,byCost?2:1),fee=sum(rows,2)
 const track=rows.map(([name,n],i)=>'<span style="--color:'+palette[i]+';width:'+(total?100*(byCost?rows[i][2]:n)/total:0)+'%" title="'+safe(name)+' · '+fmt(n)+'"></span>').join('')
 return '<div class="track" aria-hidden="true">'+track+'</div>'+rows.map(([name,n,c],i)=>{
  const value=c==null?'<b>'+pct(n,denom)+'</b>':'<b>'+money(c)+'</b> ('+pct(c,fee)+')'
  return '<div class="row '+(c==null?'':'money')+'" style="--color:'+palette[i]+'"><span>'+safe(name)+'</span><span title="'+n.toLocaleString('en-US')+' Token">'+fmt(n)+'</span><span'+(c!=null?' title="费用及费用占比"':'')+'>'+value+'</span></div>'
 }).join('')
}
const section=(title,total,body)=>'<details open><summary><span>'+title+'</span><strong>'+total+'</strong></summary>'+body+'</details>'
class ContextDetail extends HTMLElement{
 static get observedAttributes(){return ['variant','popup']}
 constructor(){super();this.attachShadow({mode:'open'})}
 connectedCallback(){this.render()}
 disconnectedCallback(){this.stop?.()}
 attributeChangedCallback(){if(this.isConnected)this.render()}
 set data(value){this._data=value;if(this.isConnected)this.render()}
 get data(){return structuredClone(this._data??(this.getAttribute('variant')==='2'?{capacity:486400}:sample))}
 render(){
  this.stop?.()
  const d=this.data,r=this.shadowRoot
  const parts=(d.parts||[]).map(([name,n])=>[name,number(n)])
  const used=sum(parts,1),cap=number(d.capacity),free=Math.max(cap-used,0)
  const threads=(d.threads||[]).map(([name,n,c])=>[name,number(n),number(c)])
  const input=number(d.cached)+number(d.uncached)
  const fees=['未缓存输入','缓存读取','输出'].map((name,i)=>[name,number([d.uncached,d.cached,d.output][i]),number(d.costs?.[i])])
  const suffix=threads.length>1?'（含子智能体）':''
  const content='<article aria-label="上下文信息详情"><div class="inner"><header>上下文信息详情<span class="badge">已压缩 '+number(d.compressions)+' 次</span></header>'+
   '<div class="summary"><strong>已使用 '+pct(used,cap)+'</strong><span>'+fmt(used)+' / '+fmt(cap)+' Token</span></div>'+
   group([...parts,['剩余空间',free]],[...parts.map((_,i)=>colors[i%colors.length]),'#dfe0e3'],cap)+
   (used>cap?'<strong>超出容量 '+fmt(used-cap)+' Token</strong>':'')+
   (threads.length?section('会话累计用量',fmt(sum(threads,1)),group(threads,threads.map((_,i)=>[blue,green,...colors][i%9]))):'')+
   (d.cached!=null||d.uncached!=null?section('会话输入统计'+suffix,fmt(input),group([['缓存命中',number(d.cached)],['缓存未命中',number(d.uncached)]],[blue,amber])):'')+
   (d.costs?section('会话预估费用'+suffix,money(sum(fees,2)),group(fees,[blue,green,'#815ac9'],undefined,true)):'')+
   '<footer>会话平均速度（估算）<strong>'+(d.speed==null?'—':number(d.speed).toFixed(1)+' Token/s')+'</strong></footer></div></article>'
  const pop=(this.hasAttribute('popup')||this.getAttribute('variant')==='1')&&HTMLElement.prototype.showPopover
  r.innerHTML='<style>'+css+'</style>'+(pop?'<button class="launch" popovertarget="usage"><span class="ring" style="--p:'+Math.min(100,cap?used/cap*100:0)+'%"></span>上下文 '+pct(used,cap)+'</button><div id="usage" popover>'+content+'</div>':content)
  if(!pop)return
  const panel=r.querySelector('#usage'),button=r.querySelector('button')
  const place=()=>{
   const b=button.getBoundingClientRect(),above=b.top-18,below=innerHeight-b.bottom-18
   const up=above>below
   panel.style.maxHeight=Math.max(96,Math.max(above,below))+'px'
   panel.style.left=Math.max(10,Math.min(innerWidth-panel.offsetWidth-10,b.left+b.width/2-panel.offsetWidth/2))+'px'
   panel.style.top=(up?b.top-panel.offsetHeight-8:b.bottom+8)+'px'
  }
  panel.ontoggle=()=>{
   this.stop?.()
   if(!panel.matches(':popover-open'))return
   const ac=new AbortController(),obs=new ResizeObserver(place)
   obs.observe(panel);place()
   window.addEventListener('resize',place,{signal:ac.signal})
   window.addEventListener('scroll',e=>{if(!e.composedPath().includes(panel))panel.hidePopover()},{capture:true,signal:ac.signal})
   this.stop=()=>{ac.abort();obs.disconnect()}
  }
 }
}
customElements.define(tag,ContextDetail)
})()
