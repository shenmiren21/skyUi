/* Offline, embeddable management UI. No connections or installations. */
(()=>{
const style=`
.picker{display:inline-flex;max-width:100%}
.pick{display:flex;align-items:center;justify-content:space-between;gap:11px;border:1px solid #1c25351e;border-radius:10px;background:#ffffffef;box-shadow:0 1px 2px #19243406;padding:6px 11px;min-height:33px;font-weight:500}
.pick[data-pick=source]{min-width:101px}.pick svg{color:#71757e;flex:none}
.pick:hover:not(:disabled),.pick[aria-expanded=true]{background:#fafafb;color:#22252b;border-color:#20252c38}
.pick:focus-visible{outline:2px solid #45475055;outline-offset:2px}
.pickmenu{position:fixed;inset:auto;margin:0;width:max-content;min-width:144px;max-width:calc(100vw - 16px);padding:5px;border:1px solid #222b391f;border-radius:15px;background:#fffffff5;color:#24262b;backdrop-filter:blur(22px) saturate(150%);box-shadow:0 9px 30px #1722311a,0 2px 6px #1722310b;overflow:auto}
.pickmenu button{display:flex;gap:9px;align-items:center;width:100%;border-radius:10px;padding:7px 12px 7px 9px;min-height:35px;text-align:left}
.pickmenu button[aria-selected=true]{background:#edeef1;font-weight:550}
.pickmenu button[aria-selected=false] svg{visibility:hidden}
.pickmenu button:hover:not(:disabled),.pickmenu button:focus-visible{color:#191b20;background:#f2f3f5;outline:0}
.pickmenu button:focus-visible{box-shadow:inset 0 0 0 1.5px #43455055}
@media(pointer:coarse){.pickmenu button,.pick{min-height:42px}}
:host{display:block;container-type:inline-size;font:400 13px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:#22252b;--muted:#66707c;--line:#e7e9ed;--green:#078160;--accent:var(--fy-accent,#343639);--fill:#f2f3f6;font-variant-numeric:tabular-nums}
*{box-sizing:border-box;min-width:0}button,select,input,textarea{font:inherit;color:inherit;max-width:100%}button{padding:0;cursor:pointer;border:none;background:none;text-align:inherit}button:disabled{opacity:.45;cursor:default}button:focus-visible,summary:focus-visible,input:focus,select:focus{outline:2px solid #7396b9;outline-offset:1px}button:hover:not(:disabled){color:#14567d}input:not([type=checkbox],[type=range]),select,textarea{background:white;border:1px solid #dde0e6;border-radius:9px;padding:7px 10px}input[type=search]{width:230px}select{padding:5px 8px}input{accent-color:var(--accent)}h2,h3,p{margin:0}h2{font-size:17px}h3{font-size:14px;font-weight:600}small,.sub{font-size:12px;color:var(--muted)}b{font-weight:600}svg{vertical-align:middle}
section,.card{background:white;box-shadow:0 1px 3px #121c2907,0 0 0 .75px #202c441a;border-radius:15px;padding:16px;position:relative}
.row,.pair,.stack,.seg,.title,.tag,.chip,.actions,.item,.entry,.marks{display:flex;gap:9px;align-items:center}.row,.pair,.seg,.actions{flex-wrap:wrap}.pair{justify-content:space-between}.stack{align-items:stretch;flex-direction:column;gap:13px}.push{margin-left:auto}.grow{flex:1}.cut{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.wrap{overflow-wrap:anywhere}.muted{color:var(--muted)}.green{color:var(--green)}.dot{display:inline-block;height:7px;width:7px;flex:none;border-radius:50%;background:var(--green);margin-right:4px;vertical-align:middle}
.grid,.two,.hero,.providers{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(255px,100%),1fr));gap:13px}.two{grid-template-columns:1fr 1fr}.hero{grid-template-columns:1.25fr 1fr 1fr}.providers{grid-template-columns:repeat(auto-fill,minmax(min(180px,100%),1fr));gap:6px}.item{padding:10px 0}.item+.item{border-top:1px solid var(--line)}.entry{padding:11px 14px;flex-wrap:wrap}.entry+.entry{border-top:1px solid var(--line)}.flat{padding:0;overflow:hidden}.title{gap:10px}.title small{display:block;margin-top:1px}.label{font-size:12px;font-weight:500;color:var(--muted)}
.icon{width:34px;height:34px;display:inline-grid;place-items:center;flex:none;border-radius:10px;background:linear-gradient(145deg,#ffffff32,transparent),var(--tone);box-shadow:inset 0 1px 1px #fff6;color:white}
.icon svg{height:20px;width:20px}.mini .icon{width:25px;height:25px;border-radius:7px}.mini .icon svg{width:15px;height:15px}
.chip,.tag,.seg button,.primary{display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;line-height:1.25;font-weight:500;background:#fff;border:1px solid #dfe2e7;border-radius:30px;font-size:12px;padding:7px 12px}
.primary{background:var(--accent);color:white;border-color:transparent}.primary:hover:not(:disabled){color:white;opacity:.85}
.tag{background:var(--fill);padding:4px 7px;border:none;border-radius:6px;font-size:11px;color:#555f70}.seg{padding:3px;gap:2px;border-radius:11px;background:#e9ebef;width:fit-content;max-width:100%}
.seg button{background:transparent;color:#606976;border:none;padding:6px 10px;border-radius:8px}
.seg button[aria-pressed=true],.chip[aria-pressed=true]{color:#171b21;background:#fff;box-shadow:0 1px 4px #1a253120,inset 0 0 0 .5px #1111}
.seg button:disabled{opacity:.4}.chip.ok{color:var(--green);background:#eff8f4;border-color:#d5eee3}
.gap{margin-top:14px}.line{border-top:1px solid var(--line);padding-top:12px}.rail{height:5px;border-radius:12px;background:#e8ebef;overflow:hidden}.rail i{display:block;height:100%;border-radius:inherit;background:var(--accent)}
.switch{appearance:none;position:relative;cursor:pointer;flex:none;width:38px;height:21px;background:#d8dbe1;margin:0;border-radius:21px}.switch:after{content:"";position:absolute;width:21px;height:17px;left:2px;top:2px;background:white;border-radius:12px;box-shadow:0 1px 3px #1222;transition:transform .2s}.switch:checked{background:var(--accent)}.switch:checked:after{transform:translateX(13px)}
.feature{flex:1;display:flex;flex-direction:column;gap:15px;background:linear-gradient(145deg,#fff 32%,#edf6ff);isolation:isolate;overflow:hidden}
.feature:before{content:"";width:240px;height:240px;border-radius:50%;border:1px solid #ccdeef;position:absolute;right:-127px;bottom:-130px;box-shadow:0 0 0 16px #eaf3fc,0 0 0 17px #dae8f6,0 0 0 34px #f2f8fe,0 0 0 35px #ddebf9;z-index:-1}
.feature .icon{width:45px;height:45px;border-radius:14px}.feature .icon svg{width:26px;height:26px}.feature h2{font-size:20px}.desc{color:#56606d;line-height:1.7}.nums{display:flex;gap:18px;flex-wrap:wrap;margin-top:auto}.nums b{font-size:17px;display:block}.index{font-size:11px;color:#7b8593;width:14px;flex:none}.rank .item{padding:8px 0}.rank .item:last-child{padding-bottom:0}
.grid .desc{min-height:44px}.plugin{display:flex;flex-direction:column;gap:11px}.plugin .sub{margin-top:auto}
button.tile{display:flex;align-items:center;gap:9px;min-height:42px;padding:7px;border-radius:10px}button.tile:hover,button.tile[aria-pressed=true]{background:#edf1f6}
summary{cursor:pointer}details{border-top:1px solid var(--line);padding:12px 0}details:last-child{padding-bottom:0}summary{font-weight:550}details[open] summary{margin-bottom:10px}
code{font:12px/1.5 ui-monospace,monospace;color:#48525f;overflow-wrap:anywhere}.big{font-size:clamp(28px,6cqw,43px);letter-spacing:-1.3px;display:block}.bars{display:flex;gap:4px;height:35px;align-items:end}.bars i{flex:1;background:#c8ccd2;border-radius:3px}.bars i:last-child{background:#424850}
.map{display:grid;grid-template-columns:1fr 2.4fr 1fr;align-items:center;text-align:center;gap:6px}.map svg,.plot{width:100%;display:block;max-height:185px}.map b{font-size:12px}
.path{display:flex;align-items:center;gap:0}.node{padding:13px;border-radius:13px;border:1px solid #dce0e6;flex:1;text-align:center}.node.active{border-color:#4b555e;background:#f7f9fa}.wire{height:1px;background:#8cb6a7;width:8%}
.barline{height:4px;background:#e7eaf0;border-radius:20px;flex:1}.barline i{height:100%;display:block;background:#647284;border-radius:20px}
.steps{display:flex;flex-wrap:wrap;gap:6px}.steps button{padding:5px 8px;font-size:12px;border-radius:8px}.steps [aria-current=true]{background:#e8edf4;color:#1f3550}
input[type=range]{width:100%;margin:0}.mask{min-width:95px;letter-spacing:.05em}
.tree{height:200px;display:flex;gap:3px}.tree button{overflow:hidden;border-radius:8px;display:flex;flex-direction:column;padding:8px;white-space:nowrap;box-shadow:inset 0 0 0 1px #24395b17}.tree button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #556070}
.field{display:grid;grid-template-columns:minmax(92px,18%) 1fr;align-items:center;gap:10px;margin-bottom:12px}.field>span{color:#585f6c}.field input:not([type=checkbox]),.field textarea{width:100%}.field .row input{flex:1}.field select{width:fit-content}
.menu{border:1px solid #dfe2e8;background:#ffffffed;backdrop-filter:blur(15px);box-shadow:0 8px 24px #29314a14;border-radius:13px;display:grid;gap:2px;padding:6px;width:100%}.menu button{border-radius:8px;padding:7px 12px}.menu button:hover,.menu button[aria-pressed=true]{background:#eef0f4}.menu button:before{content:"";display:inline-block;width:19px}.menu button[aria-pressed=true]:before{content:"✓"}
.empty{text-align:center;padding:27px;color:var(--muted)}.hint{border-radius:9px;background:#e8f5ef;color:#176848;padding:9px 12px}
@container(max-width:920px){.hero{grid-template-columns:1fr 1fr}.feature{grid-column:1/-1}.feature .nums{margin-top:0}}
@container(max-width:650px){.two,.hero{grid-template-columns:1fr}.field{grid-template-columns:1fr;gap:5px}.grid{grid-template-columns:1fr}.entry{padding:10px 12px}.wide{display:none}.seg button{padding:6px 8px}.node{padding:8px 4px}.wire{width:5%}.map{grid-template-columns:1fr 1.5fr 1fr}.row input[type=search]{width:100%}.tree{height:148px}.tree button{padding:5px;font-size:11px}.mask{min-width:65px}.providers{grid-template-columns:1fr 1fr}.entry>.title{flex-basis:100%}.entry .actions{flex-wrap:wrap}}
@container(max-width:360px){section,.card{padding:12px}.flat{padding:0}.chip{padding:6px 8px}.mini .icon{width:22px;height:22px}.nums{gap:12px}.providers{grid-template-columns:1fr}.mask{min-width:50px}.index{display:none}.title{gap:6px}.item{gap:6px}.tree{height:125px}.seg button{font-size:11px}}
@media(prefers-reduced-motion:reduce){*,:after{transition:none!important}}
`;
const svg={"sparkle": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/><path d=\"M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z\"/></svg>", "server": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"6.5\" rx=\"2\"/><rect x=\"3.5\" y=\"13\" width=\"17\" height=\"6.5\" rx=\"2\"/><circle cx=\"7.5\" cy=\"7.8\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"7.5\" cy=\"16.3\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></svg>", "globe": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z\"/></svg>", "folder": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7.5A1.5 1.5 0 014.5 6h4l2 2.5h9A1.5 1.5 0 0121 10v7.5a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5z\"/></svg>", "chat": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v9A1.5 1.5 0 0118.5 16H9l-5 4z\"/><path d=\"M12 7.5v4\"/><circle cx=\"12\" cy=\"13.8\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></svg>", "sliders": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1\"/><circle cx=\"16\" cy=\"7\" r=\"2.2\"/><circle cx=\"10\" cy=\"12\" r=\"2.2\"/><circle cx=\"18\" cy=\"17\" r=\"2.2\"/></svg>", "bolt": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M13 2.5L4.5 13.5H11L9.8 21.5 18.5 10H12z\"/></svg>", "monitor": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"4.5\" width=\"18\" height=\"12.5\" rx=\"2.5\"/><path d=\"M9.5 20.5h5M12 17v3.5\"/></svg>"};
const h=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon=(i=0)=>'<span class="icon" style="--tone:'+['#268979','#556bd5','#e78a47','#537eaa','#ad6699','#2585b9','#636777','#8268c6'][i%8]+'">'+svg[['folder','sparkle','bolt','monitor','chat','globe','server','sliders'][i%8]]+'</span>';
const title=(i,t,n='')=>'<span class="title grow">'+icon(i)+'<span class="grow wrap"><b>'+h(t)+'</b><small>'+h(n)+'</small></span></span>';
const pair=(a,b,c='')=>'<div class="pair '+c+'">'+a+b+'</div>';
const btn=(t,k,v=1,c='chip')=>'<button type="button" class="'+c+'" data-k="'+k+'" data-v="'+v+'">'+h(t)+'</button>';
const seg=(k,a,s)=>'<div class="seg">'+a.map((x,i)=>'<button type="button" data-k="'+k+'" data-v="'+i+'" aria-pressed="'+(s===i)+'">'+h(x)+'</button>').join('')+'</div>';
const rail=(p,c='#474e59')=>'<div class="rail"><i style="width:'+Math.min(100,Math.max(0,p))+'%;background:'+c+'"></i></div>';
const fallbackSelect=(k,opts,s,label)=>'<select data-field="'+k+'" aria-label="'+h(label)+'">'+opts.map((t,i)=>'<option value="'+i+'" '+(s===i?'selected':'')+'>'+h(t)+'</option>').join('')+'</select>';
const glyph=path=>'<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
const sel=(k,opts,v,label)=>{
 if(!HTMLElement.prototype.showPopover)return fallbackSelect(k,opts,v,label)
 return '<div class="picker"><button type="button" class="pick" aria-label="'+h(label+'，'+opts[v])+'" aria-controls="options-'+k+'" aria-expanded="false" aria-haspopup="listbox" data-pick="'+k+'">'+h(opts[v])+glyph('M5 6l3-3 3 3M5 10l3 3 3-3')+'</button><div class="pickmenu" popover="auto" role="listbox" aria-label="'+h(label)+'" id="options-'+k+'">'+opts.map((t,i)=>'<button type="button" role="option" aria-selected="'+(v===i)+'" tabindex="-1" data-choice="'+i+'">'+glyph('M3 8.5l3 3 7-8')+h(t)+'</button>').join('')+'</div></div>'
}
function pickEvent(unit,e){
 const host=e.target.closest('.picker');if(!host)return
 const [trigger,menu]=host.children,opts=[...menu.children],k=trigger.dataset.pick
 const open=menu.matches(':popover-open'),key=e.key,choice=e.target.closest('[data-choice]')
 if(key==='Tab'){if(open){menu.hidePopover();trigger.focus({preventScroll:true})}return}
 if(key==='Escape'&&open){e.preventDefault();menu.hidePopover();trigger.focus({preventScroll:true});return}
 if(key&&!['ArrowDown','ArrowUp','Home','End'].includes(key))return
 e.preventDefault()
 if(choice&&!key){
  menu.hidePopover();unit.s[k]=Number(choice.dataset.choice);unit.draw()
  unit.root.querySelector('[data-pick="'+k+'"]').focus({preventScroll:true});unit.emit(k);return
 }
 if(!key&&(open||unit.closing===trigger)){unit.closing=null;menu.hidePopover();return}
 if(!open){
  const pos=()=>{
   const r=trigger.getBoundingClientRect(),w=innerWidth,H=innerHeight
   menu.style.minWidth=Math.min(w-16,Math.max(144,r.width))+'px'
   const up=H-r.bottom<menu.scrollHeight+16&&r.top>H-r.bottom
   menu.style.maxHeight=Math.max(60,(up?r.top:H-r.bottom)-15)+'px'
   menu.style.left=Math.max(8,Math.min(w-menu.offsetWidth-8,r.left+menu.offsetWidth>w-8?r.right-menu.offsetWidth:r.left))+'px'
   menu.style.top=Math.max(6,up?r.top-menu.offsetHeight-6:r.bottom+6)+'px'
  }
  const ac=new AbortController(),watch={capture:true,signal:ac.signal}
  menu.onbeforetoggle=t=>{if(t.newState==='closed'){trigger.setAttribute('aria-expanded','false');ac.abort()}}
  window.addEventListener('resize',pos,watch)
  window.addEventListener('scroll',ev=>{if(!ev.composedPath().includes(menu))menu.hidePopover()},watch)
  unit.root.addEventListener('scroll',ev=>{if(ev.target!==menu)menu.hidePopover()},watch)
  menu.showPopover();trigger.setAttribute('aria-expanded','true');pos()
 }
 const idx=opts.indexOf(choice),selected=opts.findIndex(o=>o.getAttribute('aria-selected')==='true')
 const n=key==='Home'?0:key==='End'?opts.length-1:idx<0?Math.max(0,selected):(idx+(key==='ArrowDown'?1:-1)+opts.length)%opts.length
 opts[n].focus({preventScroll:true});opts[n].scrollIntoView({block:'nearest'})
}

const sw=(k,v,label)=>'<input type="checkbox" class="switch" role="switch" data-field="'+k+'" aria-label="'+h(label)+'" '+(v?'checked':'')+'>';
const names=['文档助手','代码助手','设计助手','分析助手','会议助手','翻译助手','本地助手','写作助手'];
const items=['知识索引','灵感速记','批量整理','桌面预览','双语校对','网页摘要','离线归档','智能标注','阅读清单','代码注释','定时提醒','数据透视','图像压缩','页面捕获','格式转换','隐私扫描'].map((name,i)=>({name,type:['工具','助手','中间件','页面'][i%4],desc:['整理文件与标签，快速定位关联内容。','自动归纳关键信息，支持自定义输出格式。','在本地按规则处理任务，保留处理记录。','将常用操作和数据放在同一个视图。'][i%4],users:[21500,56100,22600,36100,32100,12000,4900,3600,1800,2100,9700,5200,6300,3200,5400,7200][i],likes:20+i*13%67,source:i%3?'社区':'内置'}));
const small=n=>n>999?(n/1000).toFixed(1)+'k':String(n);
const demoCalls=Array.from({length:104},(_,i)=>({agent:names[i%4],model:['通用模型','代码模型','推理模型'][i%3],time:'11:'+String(59-Math.floor(i/2)).padStart(2,'0')+':'+(i%2?'12':'46'),ms:840+37*i,status:i%13===9?429:200}));
class Unit extends HTMLElement{
 constructor(){super();this.root=this.attachShadow({mode:'open'});this.s={tab:0,filter:0,sort:0,source:0,q:'',period:0,detail:-1,list:[],done:[1,4],step:0,show:0,limit:1,route:0,tree:0,headers:1,advanced:false};this.d={}}
 set data(val){this.d=val||{};if(this.kind)this.draw()}
 get data(){return this.d}
 connectedCallback(){
 if(this.kind)return;this.kind=this.localName.slice(3);const s=this.s,v=Number(this.getAttribute('variant'))===1?1:0;
 Object.assign(s,{period:v,advanced:!!v,show:v,step:v?7:0,sort:v,route:v,tree:v,tab:v,limit:v?0:1,view:v});
 this.root.addEventListener("pointerdown",e=>{const el=e.target.closest(".pick");this.closing=el?.nextElementSibling.matches(":popover-open")?el:null})
 for(const name of ["click","keydown"])this.root.addEventListener(name,e=>pickEvent(this,e))
 this.root.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)this.act(b.dataset.k,Number(b.dataset.v))});
 this.root.addEventListener('input',e=>{let el=e.target,k=el.dataset.field;if(!k)return;
 s[k]=el.type==='checkbox'?el.checked:el.type==='range'||el.tagName==='SELECT'?+el.value:el.value;
 if(el.type==='search'||el.type==='range'||el.tagName==='SELECT'||el.type==='checkbox'){if(k==='step')this.stop();this.draw(k)}
 this.emit(k)});
 if(v){s.providerIndex=0;if(this.kind==="models")s.filter=1;if(this.kind==="agentsheet")s.detail=100}this.draw()
 }
 disconnectedCallback(){this.stop()}
 stop(){clearInterval(this.timer);this.timer=null}
 emit(key){this.dispatchEvent(new CustomEvent('panel-change',{bubbles:true,composed:true,detail:{key,component:this.kind,state:JSON.parse(JSON.stringify(this.s))}}))}
 act(k,i){
 const s=this.s;s.msg='';
 if(k==='play'){if(this.timer)this.stop();else{if(s.step===7)s.step=0;this.timer=setInterval(()=>{s.step++;if(s.step>=7)this.stop();this.draw();this.emit('step')},1600)}}
 else if(k==='install'){s.done=s.done.includes(i)?s.done.filter(x=>x!==i):[...s.done,i]}
 else if(k==='detail'||k==='expand'){s[k]=s[k]===i?-1:i}
 else if(k==='step'){this.stop();s.step=i}
 else if(k==='limit'){s.limit=i;s.more=0;s.menu=false}
 else if(k==='more')s.more=(s.more||0)+1;
 else if(k==='addhead')s.headers=Math.min(6,s.headers+1);
 else if(k==='save')s.msg=s.name?.trim()&&/^https?:\/\/[^\s]+$/.test(s.url)?'示例已保存到当前预览':'请填写名称及有效的 HTTP 或 HTTPS 地址';
 else if(k==='update'){s.updated=true;s.msg='已更新示例版本'}
 else if(k==='custom'){s.custom=!s.custom}
 else if(k==='addprovider'){if(s.provider?.trim()){s.list.push(s.provider.trim());s.provider='';s.custom=false}}
 else if(k==='restart'){s.msg='模拟重启完成';s.running=true}
 else if(k==='advanced'||k==='menu'||k==='pinned'||k==='hide'||k==='searchbar'||k==='sidebar')s[k]=!s[k];
 else if(k==='replay'){s.msg='回放完成 · 已按当前示例策略选择服务商 '+(s.route?'B':'A')}
 else if(k==='copy'){const t=this.root.querySelector('[data-address]')?.textContent;navigator.clipboard?.writeText(t).catch(()=>{});s.msg='示例地址 · '+t}
 else {s[k]=i;if(k==='tab'){s.filter=0;s.q='';s.detail=-1}if(k==='filter')s.detail=-1}
 this.draw();this.emit(k)
 }
 draw(focus){const open=[...this.root.querySelectorAll('details')].map(x=>x.open);let last=this.root.activeElement,pos=last?.selectionStart;
 this.root.innerHTML='<style>'+style+'</style><div class="stack">'+this[this.kind]()+(this.s.msg?'<div class="hint" role="status">'+h(this.s.msg)+'</div>':'')+'</div>';
 this.root.querySelectorAll('details').forEach((el,i)=>{if(open[i]!=null)el.open=open[i]});
 if(focus){let el=this.root.querySelector('[data-field="'+focus+'"]');el?.focus({preventScroll:true});if(el?.type==='search'&&pos!=null)el.setSelectionRange(pos,pos)}
 }
 search(t){return '<input type="search" aria-label="'+t+'" data-field="q" placeholder="'+t+'" value="'+h(this.s.q)+'">'}
 match(t){return String(t).toLowerCase().includes(this.s.q.trim().toLowerCase())}
 install(i){return btn(this.s.done.includes(i)?'✓ 已安装':'↓ 安装','install',i,this.s.done.includes(i)?'chip ok':'chip')}
 get plugins(){return (this.d.items||items).map((x,i)=>({...x,i}))}
 feature(){let x=this.plugins[this.s.sort]||this.plugins[0];if(!x)return '<section>暂无推荐</section>';
 return '<section class="feature"><b>今日推荐</b>'+title(x.i,x.name,x.source+' · '+x.type)+'<p class="desc">'+h(x.desc)+'</p><div class="nums">'+[['在用',small(x.users)],['收藏',x.likes],['类型',x.type]].map(([k,v])=>'<div><b>'+h(v)+'</b><small>'+k+'</small></div>').join('')+'</div><div class="row">'+this.install(x.i)+btn('详情','detail',x.i)+'</div>'+(this.s.detail===x.i?'<div class="sub">示例扩展 · '+h(x.name)+' · '+h(x.source)+'</div>':'')+'</section>'}
 ranking(likes=this.s.sort){let key=likes?'likes':'users';return '<section class="rank">'+pair('<h3>'+(likes?'最受好评':'使用最多')+'</h3>','<small>本周</small>')+this.plugins.sort((a,b)=>b[key]-a[key]).slice(0,5).map((x,i)=>'<div class="item mini"><span class="index">0'+(i+1)+'</span>'+title(x.i,x.name,x.type+' · '+small(x[key])+(likes?' 收藏':' 在用'))+this.install(x.i)+'</div>').join('')+'</section>'}
 catalog(){
 let s=this.s,all=this.plugins.filter(x=>(!s.tab||(s.tab===1?x.source==='内置':s.done.includes(x.i)))&&this.match(x.name+' '+x.desc)&&(!s.source||x.source===['','社区','内置'][s.source]));
 let cats=['全部',...new Set(this.plugins.map(x=>x.type))],shown=all.filter(x=>!s.filter||x.type===cats[s.filter]).sort((a,b)=>s.sort?b.likes-a.likes:b.users-a.users);
 return pair(seg('tab',['发现','内置','已安装'],s.tab),this.search('搜索扩展'))+
 pair(seg('filter',cats.map((k,i)=>k+' '+(i?all.filter(x=>x.type===k).length:all.length)),s.filter),'<div class="row">'+sel('source',['全部来源','社区','内置'],s.source,'来源')+sel('sort',['按使用量','按收藏数'],s.sort,'排序')+'</div>')+
 '<div class="grid">'+(shown.map(x=>'<section class="plugin">'+pair(title(x.i,x.name,x.source+' · '+x.type),this.install(x.i))+'<p class="desc">'+h(x.desc)+'</p><div class="sub">'+small(x.users)+' 在用　·　'+h(x.likes)+' 收藏</div></section>').join('')||'<div class="empty">暂无匹配扩展</div>')+'</div>'
 }
 privacy(){
 let s=this.s,a=s.period?[14300,19200,12000,8300,6100,18100,16319]:[1700,1200,900,2100,880,7100,2630],total=a.reduce((x,y)=>x+y);
 return '<section class="stack">'+pair('<h3>本地脱敏概览</h3>',seg('period',['7 天','30 天'],s.period))+'<div class="two"><div><b class="big">'+total.toLocaleString('en-US')+'</b><small>处示例数据已替换</small><div class="bars gap">'+a.map(x=>'<i title="'+x+'" style="height:'+x/Math.max(...a)*100+'%"></i>').join('')+'</div></div><div class="map"><b>应用端</b><svg viewBox="0 0 300 140" role="img" aria-label="多条记录经过本地处理后分发">'+Array.from({length:16},(_,i)=>'<path d="M0 '+(16+i*7)+' C105 '+(10+i*5)+' 80 '+(64+i)+' 150 '+(64+i)+' S222 '+(10+i*8)+' 300 '+(10+i*8)+'" fill="none" stroke="'+(i%4?'#b4bdc8':'#348074')+'"/>').join('')+'<circle cx="150" cy="70" r="25" fill="white" stroke="#d0d6df"/><path d="M150 56l12 6v9q0 7-12 14-12-7-12-14v-9z" stroke="#198169" fill="#e5f5ef" stroke-width="2"/></svg><b>服务端</b></div></div><div class="pair line">'+['规则匹配','本地识别','其他'].map((x,i)=>'<span>'+x+'　<b>'+(i===2?total-Math.floor(total*.6)-Math.floor(total*.3):Math.floor(total*[.6,.3][i]))+'</b></span>').join('')+'</div></section>'
 }
 walkthrough(){
 let n=this.s.step,t=['发起请求','检查字段','识别敏感值','替换标识','示例发送','接收回复','本地还原','完成处理'];
 return '<section class="stack">'+pair('<h3>'+t[n]+'</h3>','<small>'+(n+1)+' / 8</small>')+'<p class="desc">'+['使用示例文本模拟一次请求。','在本地检查文本中的字段。','标记需要替换的示例值。','以临时编号代替标记的值。','展示替换后的请求内容。','示例回复保留临时编号。','在本地将编号映射回示例值。','本次演示结束，未发送网络请求。'][n]+'</p><code class="tag">联系人　'+(n>=3&&n<6?'[代号 01]':'示例用户')+'</code><div class="title">'+btn(this.timer?'暂停':'播放','play')+'<input class="grow" aria-label="演示步骤" type="range" data-field="step" min="0" max="7" value="'+n+'"></div><div class="steps">'+t.map((x,i)=>'<button data-k="step" data-v="'+i+'" aria-current="'+(n===i)+'">'+x+'</button>').join('')+'</div></section>'
 }
 audit(){
 let s=this.s,a=this.d.events||[4450,3275,1970,1210,915,871,340,218].map((n,i)=>({type:['规则','本地识别'][i%2],agent:names[i%4],count:n,masked:'字段 '+(i+1)+' ·••••',time:'11:'+String(28-i)}));
 return pair(seg('view',['按请求','按值'],s.view),this.search('搜索应用或字段'))+seg('filter',['全部','规则','本地识别'],s.filter)+'<section class="flat">'+(a.filter(x=>(!s.filter||x.type===['','规则','本地识别'][s.filter])&&this.match(x.masked+' '+x.agent)).map((x,i)=>'<div class="entry"><small>'+(s.view?'0'+(i+1):h(x.time))+'</small><b class="mask">'+h(s.view?x.masked:x.agent)+'</b><span class="tag">'+h(x.type)+'</span>'+(s.view?'<div class="barline"><i style="width:'+x.count/Math.max(1,...a.map(y=>y.count))*100+'%"></i></div>':'<small class="grow">→ 服务商 '+(i%2?'B':'A')+'</small>')+btn(x.count+' ›','detail',i)+(s.detail===i?'<div style="flex-basis:100%" class="sub">'+h(x.agent)+'　'+h(x.masked)+'　匹配 '+h(x.count)+' 次</div>':'')+'</div>').join('')||'<div class="empty">没有匹配记录</div>')+'</section>'
 }
 trend(){
 const s=this.s,c=['#3276cd','#db9233','#168772'],a=[[5,6,19,21,32,34,48,49,60],[4,10,12,16,20,21,27,29,34],[10,10,24,31,32,49,53,60,63]].map(row=>row.map(v=>s.show?100-v:v));
 return '<section class="stack">'+pair('<h3>额度趋势</h3>',seg('show',['已用','剩余'],s.show))+'<div class="grid">'+a.map((r,i)=>'<div>'+pair('<small>'+['5 小时','每周','积分'][i]+'</small>','<b>'+r.at(-1)+'%</b>')+rail(r.at(-1),c[i])+'</div>').join('')+'</div><svg class="plot" viewBox="0 0 540 120" preserveAspectRatio="none" role="img" aria-label="三个额度周期的变化趋势">'+[10,35,60,85,110].map(y=>'<path d="M0 '+y+'H540" stroke="#eceef2"/>').join('')+a.map((r,i)=>'<path d="M0 '+(110-r[0])+r.slice(1).map((v,j)=>'H'+(j+1)*60+'V'+(110-v)).join('')+'" stroke="'+c[i]+'" stroke-width="2" fill="none"/><path d="M480 '+(110-r.at(-1))+'L540 '+(110-r.at(-1)+(s.show?1:-1)*12)+'" stroke="'+c[i]+'" stroke-dasharray="5 4"/>').join('')+'</svg>'+pair('<small>周期开始</small>','<small>虚线为示例预测</small>')+'</section>'
 }
 gateway(){
 let s=this.s,addr=s.tab?'https://gateway.example.invalid':'http://localhost:8080';
 return '<section class="stack">'+pair(title(6,'网关','运行中 · 仅模拟'),btn('模拟重启','restart'))+pair('<b>共享范围</b>',seg('tab',['本机','局域网'],s.tab),'line')+pair('<code data-address>'+addr+'</code>',btn('复制地址','copy'))+'<small>切换仅影响示例地址，不会开放网络端口。</small></section>'
 }
 models(){
 let s=this.s,types=['全部','对话','图像','语音'],a=this.d.models||['通用','推理','代码','长文本','摘要','轻量','图像生成','图像编辑','图像增强','图像识别','语音转写'].map((name,i)=>({name,type:types[i<6?1:i<10?2:3],id:'model-'+String(i+1).padStart(2,'0')}));
 return pair('<h3>模型目录</h3>',this.search('查找名称或 ID'))+seg('filter',types.map((n,i)=>n+' '+a.filter(x=>!i||x.type===n).length),s.filter)+'<section class="flat">'+(a.map((x,i)=>this.match(x.id+' '+x.name)&&(!s.filter||types[s.filter]===x.type)?'<div class="entry mini">'+title(i,x.name,x.id)+'<span class="tag">'+h(x.type)+'</span>'+sw('enabled'+i,s['enabled'+i]??(i%3!==2),x.name)+'</div>':'').join('')||'<div class="empty">没有匹配的模型</div>')+'</section>'
 }
 pages(){
 const n=[10,20,50,100];
 return '<div class="menu"><small style="padding:3px 12px">每次显示的最近调用</small>'+n.map((x,i)=>'<button data-k="limit" data-v="'+i+'" aria-pressed="'+(this.s.limit===i)+'">'+x+'</button>').join('')+'</div>'
 }
 calls(){
 let s=this.s,limit=[10,20,50,100][s.limit],a=this.d.calls||demoCalls,visible=Math.min(a.length,limit*((s.more||0)+1));
 return pair('<h3>最近调用</h3>',btn('每次 '+limit+' 条 ﹀','menu'))+(s.menu?this.pages():'')+'<section class="flat" style="max-height:480px;overflow:auto">'+a.slice(0,visible).map((r,i)=>'<div class="entry"><small>'+h(r.time)+'</small><button class="grow" data-k="expand" data-v="'+i+'">'+h(r.agent)+'　<code>'+h(r.model)+'</code></button><span class="'+(r.status===200?'green':'muted')+'">'+h(r.status)+' · '+(r.ms/1000).toFixed(2)+' 秒</span>'+(s.expand===i?'<div class="sub" style="flex-basis:100%">调用 #'+(i+1)+' · '+(r.status===200?'成功':'限流')+' · '+h(r.ms)+' ms</div>':'')+'</div>').join('')+'</section>'+pair('<small>已显示 '+visible+' / '+a.length+'</small>',visible<a.length?btn('显示更多','more'):'')
 }
 trace(){
 const i=this.s.route;
 return '<section class="stack">'+pair('<h3>路由决策</h3>',seg('route',['主通道','备用通道'],i))+'<div class="path"><div class="node">'+icon(1)+'<p>应用端</p></div><i class="wire"></i><div class="node">'+icon(6)+'<p>本地网关</p></div><i class="wire"></i><div class="node active"><b><i class="dot"></i>服务商 '+(i?'B':'A')+'</b><p class="sub">'+(i?186:259)+' T/s</p></div></div>'+pair('<b>最近一次请求</b>',btn('回放','replay'),'line')+'<div class="sub">'+(i?'主通道繁忙，切换至备用通道。':'请求命中主通道。')+'首字耗时 '+(i?'3.1':'1.8')+' 秒。</div>'+rail(i?62:36)+'<small>首字耗时占本次 5 秒响应的比例</small></section>'
 }
 context(){
 let a=this.d.parts||[['工具结果',533],['会话内容',207],['系统提示',16],['工具定义',10],['剩余空间',234]],sum=a.reduce((n,x)=>n+x[1],0),used=sum-a.at(-1)[1],colors=['#ffeadc','#e3ecff','#eae2ff','#dbf4f2','#f0f1f4'],s=this.s;
 return '<section class="stack">'+pair('<h3>上下文窗口</h3>',seg('tree',['面积','列表'],s.tree))+
 '<div class="two"><div><b style="font-size:23px">'+used+'K</b> / '+sum+'K<small> Token</small></div><div><b>'+Math.round(used/sum*100)+'% 已用</b>'+rail(used/sum*100,'#168562')+'</div></div>'+
 (s.tree?'':'<div class="tree">'+a.map(([n,v],i)=>'<button data-k="detail" data-v="'+i+'" title="'+h(n)+' '+v+'K" aria-label="'+h(n)+' '+v+'K" style="flex:'+v+' 1 0;padding:0;background:'+colors[i%5]+'" aria-pressed="'+(s.detail===i)+'">'+(v/sum>.12?'<span style="padding:7px">'+h(n)+'<br>'+v+'K</span>':'')+'</button>').join('')+'</div>')+
 a.map(([n,v],i)=>'<button class="title" data-k="detail" data-v="'+i+'"><i class="dot" style="background:'+colors[i%5]+';box-shadow:0 0 0 1px #0001"></i><span>'+h(n)+'</span><div class="grow">'+rail(v/sum*100)+'</div><b>'+v+'K</b>'+(s.detail===i?'<small>'+(v/sum*100).toFixed(1)+'%</small>':'')+'</button>').join('')+'</section>'
 }
 providers(){
 let s=this.s,groups=this.d.groups||[['订阅',['文档订阅','图像订阅','对话订阅']],['服务商',['通用服务','代码服务','长文本服务','视觉服务','翻译服务','向量服务','搜索服务','语音服务']],['中转',['共享网关','团队网关','备用网关']],['本机',['推理引擎','本地工作区']]];
 const rows=[...groups,['自定义',s.list]].map(([t,arr],i)=>{
 let body=arr.map((x,j)=>this.match(x)?'<button class="tile mini" data-k="providerIndex" data-v="'+(i*100+j)+'" aria-pressed="'+(s.providerIndex===i*100+j)+'">'+icon(i+j)+'<span class="cut">'+h(x)+'</span>'+(s.providerIndex===i*100+j?' ✓':'')+'</button>':'').join('');
 return body?'<div><h3>'+h(t)+'</h3><div class="providers gap">'+body+'</div></div>':''}).join('');
 return '<section class="stack">'+pair(this.search('查找服务商'),btn('＋ 自定义','custom'))+(s.custom?'<div class="row"><input class="grow" data-field="provider" placeholder="服务名称" aria-label="服务名称" maxlength="40">'+btn('添加','addprovider')+'</div>':'')+(rows||'<div class="empty">暂无匹配项</div>')+'</section>'
 }
 endpoint(){
 let s=this.s;
 const field=(n,x)=>'<div class="field"><span>'+n+'</span><div>'+x+'</div></div>';
 const input=(k,t='选填',type='text')=>'<input autocomplete="off" data-field="'+k+'" type="'+type+'" value="'+h(s[k]??'')+'" placeholder="'+t+'" aria-label="'+t+'">';
 const preset=(k,a)=>seg(k,a,s[k]??0);
 return '<section><h3>自定义服务</h3><div class="gap">'+field('名称',input('name','服务名称'))+field('协议',preset('protocol',['通用','响应式','本地']))+field('服务地址',input('url','https://example.invalid/v1','url'))+field('示例密钥','<span class="row"><code>'+(s.hide?'demo-only':'••••••••')+'</code>'+btn(s.hide?'隐藏':'显示','hide')+'</span>')+field('模型',input('models','模型 ID，逗号分隔'))+'</div>'+
 '<details '+(s.advanced?'open':'')+'><summary>模型与限额</summary>'+field('上下文',preset('cap',['128K','200K','256K','512K','1M']))+field('最大输出',preset('out',['8K','16K','32K','64K']))+field('图片尺寸',preset('size',['原图','2048 px','1024 px']))+field('并发上限',input('count','不限','number'))+field('计费方式',preset('billing',['自动','套餐','按量']))+field('价格倍率',input('rate','1.00','number'))+'</details>'+
 '<details><summary>连接与重试</summary>'+field('代理',preset('proxy',['默认','直连','自定义']))+field('重试次数',preset('retry',['0','1','3','5']))+field('流式输出',sw('stream',s.stream??true,'流式输出'))+field('附加字段',Array.from({length:s.headers},(_,i)=>'<div class="row">'+input('header'+i,'名称 '+(i+1))+input('value'+i,'示例值 '+(i+1))+'</div>').join('')+(s.headers<6?btn('＋ 增加一行','addhead'):''))+'</details>'+
 pair('<small>仅作本地演示，请勿输入真实密钥。</small>',btn('保存示例','save',1,'primary'),'line')+'</section>'
 }
 windowbar(){
 let s=this.s,a=this.d.tabs||['助手','会话','资源库','服务商','路由','网关','用量','隐私','扩展'];
 return '<section class="stack">'+pair(btn(s.sidebar?'收起':'侧栏','sidebar'),seg('tab',a,s.tab), 'mini')+pair('<b>'+h(a[s.tab]||a[0])+'</b>','<div class="actions">'+btn(s.pinned?'取消置顶':'置顶','pinned')+btn('搜索','searchbar')+'</div>')+(s.searchbar?this.search('查找栏目'):'')+(s.sidebar||s.searchbar?'<div class="row">'+a.map((n,i)=>this.match(n)?btn(n,'tab',i):'').join('')+'</div>':'')+'</section>'
 }
 agents(){
 let s=this.s,arr=this.d.agents||names;
 return pair(seg('tab',['本机','其他设备'],s.tab),btn(s.updated?'已更新':'全部更新','update'))+'<section class="flat">'+arr.map((n,i)=>{
 let j=i+100*s.tab;
 return '<div class="entry">'+title(i,n,(s.tab?'远程 · ':'本机 · ')+(s.updated?'v2.1':'v2.0'))+'<div class="actions">'+btn(s.detail===j?'收起':'详情','detail',j)+sel('model'+j,['默认','通用模型','推理模型'],s['model'+j]||0,'模型')+sw('on'+j,s['on'+j]??(i<4),n)+'</div>'+
 (s.detail===j?'<div class="stack line" style="flex-basis:100%">'+['主模型','轻量任务','子助手'].map((t,k)=>pair('<b>'+t+'</b>',sel('tier'+j+'_'+k,['跟随默认','通用模型','代码模型'],s['tier'+j+'_'+k]||0,t))).join('')+pair('长对话',seg('long'+j,['自动压缩','完整窗口'],s['long'+j]||0))+pair('提示缓存',sw('cache'+j,s['cache'+j]??true,'提示缓存'))+'</div>':'')+'</div>'}).join('')+'</section>'
 }
}
for(const name of ['feature','ranking','catalog','privacy','walkthrough','audit','trend','gateway','models','pages','calls','trace','context','providers','endpoint','windowbar','agentsheet']){
 if(name==='agentsheet')Unit.prototype.agentsheet=Unit.prototype.agents;
 if(!customElements.get('fy-'+name))customElements.define('fy-'+name,class extends Unit{})
}
})();
