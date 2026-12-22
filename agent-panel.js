/* Standalone local UI demo. No network requests or system configuration. */
(()=>{
if(customElements.get('ferry-agents'))return;
const css=`
:host([standalone]) .shell{padding:0;border-radius:17px}
:host([standalone]) :is(.bar,.foot,.tabs){display:none}
:host([standalone][view="detail"]) .row:not([aria-expanded=true]),:host([standalone][view="off"]) .row:not([aria-expanded=true]),:host([standalone][view="detail"]) .more,:host([standalone][view="off"]) .more{display:none}
:host([standalone]) .shell.picking{min-height:0}
:host([standalone]) .shell.picking .card{display:none}
:host([standalone]) .shell.picking .picker{position:relative;inset:auto;height:435px}

:host{display:block;min-width:0;container-type:inline-size;--ink:#21232a;--muted:#656975;--line:#21293a12;--base:#f2f2f7;--strong:var(--fy-accent,#343639);font:400 13px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:var(--ink)}
*{box-sizing:border-box}button,input,select{font:inherit;color:inherit;min-width:0}button{background:transparent;border:0;cursor:pointer;padding:0}svg{width:16px;height:16px;flex:none;vertical-align:middle}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #6a89ac;outline-offset:-2px}
.shell{position:relative;background:linear-gradient(145deg,#fafafd,#efeff4);box-shadow:0 0 0 .7px #29323d27,inset 0 1px white,0 18px 50px -16px #14264056;border-radius:24px;overflow:hidden;padding:13px 12px 0}
.bar,.tabs,.row,.inline,.foot,.entry,.tools,.search,.model,.split,.segment,.rail,.tip,.head{display:flex;align-items:center;gap:8px}
.bar,.split,.foot{justify-content:space-between}
.bar{padding:0 3px 12px}.bar b{font-size:16px;letter-spacing:-.35px}
.square,.rail button,.tools button{display:grid;place-items:center;min-width:30px;height:30px;border-radius:9px;color:#5e6571}
.square:hover,.rail button:hover,.tools button:hover,.entry:hover,.row:hover{background:#20253008}
.tabs{gap:3px;background:#e7e8ed;border-radius:13px;padding:3px;margin-bottom:12px}
.tabs button{flex:1;min-height:31px;border-radius:10px;color:#616570;font-size:13px}
.tabs button[aria-selected=true]{background:#fff;color:#20232b;font-weight:600;box-shadow:0 1px 4px #14253a17}
.card{background:white;border-radius:16px;box-shadow:0 0 0 .6px #20253615,0 1px 4px #29283406;overflow:hidden;max-height:435px;overflow-y:auto;scrollbar-width:thin}
.row{width:100%;text-align:left;padding:0 12px;min-height:44px;gap:10px}
.row[aria-expanded=true]{background:#f9faff}
.row+.row,.detail+.row,.more{border-top:1px solid var(--line)}
.row b,.entry b{font-weight:550}
.row b{max-width:48%}
.grow{flex:1;min-width:0}.cut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.minor{font-size:12px;color:var(--muted)}.row .minor{margin-left:auto;text-align:right;flex:1;min-width:25px}
.badge{border-radius:6px;display:inline-grid;place-items:center;flex:none;width:21px;height:21px;color:white;box-shadow:inset 0 1px 2px #fff5;background:linear-gradient(140deg,#fff2,transparent),var(--c)}
.badge svg{width:15px;height:15px}.arr{width:13px;color:#858995}
.signal{display:flex;gap:2px;align-items:end}.signal i{width:3px;height:5px;background:currentColor;border-radius:1px}.signal i:nth-child(2){height:8px}.signal i:last-child{height:11px}.weak{color:#c4c7ce}
.more{width:100%;text-align:left;padding:11px 15px;color:#626572;font-size:12px}.more svg{margin-left:6px;width:12px}
.foot{height:43px;color:#666a75;padding:0 4px}.foot button{font-size:12px;padding:5px}.foot button:hover{text-decoration:underline}
.detail{padding:8px 15px 15px 42px;background:#f9faff}
.split{min-height:36px}.split span{min-width:0}.detail .minor{font-size:11.5px}
.switch{position:relative;width:43px;height:21px;border-radius:40px;background:#cccfd6;flex:none;transition:background .2s}
.switch:after{content:"";position:absolute;width:24px;height:17px;border-radius:10px;background:white;top:2px;left:2px;box-shadow:0 1px 3px #0002;transition:transform .23s}
.switch[aria-checked=true]{background:var(--strong)}.switch[aria-checked=true]:after{transform:translateX(15px)}
.model{background:white;padding:0 10px;min-height:34px;width:100%;box-shadow:0 1px 3px #282c3710,0 0 0 .7px #22273422;border-radius:10px;margin:7px 0;text-align:left}
.model .minor{min-width:54px}.model:hover,.tools button:hover{box-shadow:0 0 0 1px #bcc5d0}
.range{appearance:none;display:block;width:100%;height:24px;cursor:pointer;margin:0;background:transparent}
.range::-webkit-slider-runnable-track{height:4px;border-radius:5px;background:linear-gradient(to right,#414753 var(--percent),#e1e3e9 var(--percent))}
.range::-webkit-slider-thumb{position:relative;z-index:2;appearance:none;width:18px;height:18px;border-radius:50%;background:white;margin-top:-7px;box-shadow:0 0 0 1px #27334a1f,0 1px 5px #1a24331c}
.range::-moz-range-track{height:4px;background:#d6dae3}.range::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:white}
.scale{position:relative;margin:0 7px}.scale:before{content:"";position:absolute;inset:10px 0;pointer-events:none;z-index:1;background:radial-gradient(circle,#747987 1.3px,transparent 1.8px) 12.5% center/20% 100%}
.scale input{position:relative;margin:0 -7px;width:calc(100% + 14px)}
.tools{gap:7px;margin-top:12px;flex-wrap:wrap}.tools button{background:white;box-shadow:0 0 0 .65px #22344822,0 1px 3px #1a222808}
.tools button[aria-pressed=true],.rail button[aria-pressed=true]{background:#e4e8ef;color:#192431}
.note{margin-top:9px;font-size:12px;color:#606776}
.picker{position:absolute;top:147px;bottom:8px;left:7px;right:7px;display:flex;flex-direction:column;z-index:3;border-radius:18px;background:#fffffff7;backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);box-shadow:0 0 0 .65px #17244426,0 6px 27px #12223a26,inset 0 1px white;overflow:hidden}
.picking{min-height:582px}.picking .card{height:420px;overflow:hidden}
.search{height:46px;padding:0 12px;border-bottom:1px solid var(--line);color:#757c88;flex:none}
.search input{flex:1;border:0;background:none;outline:0;font-size:13px;color:#242832}
.pickerbody{display:flex;flex:1;min-height:0}
.rail{padding:8px 6px;gap:5px;flex-direction:column;border-right:1px solid var(--line);overflow:auto;scrollbar-width:none}
.rail button:nth-child(2){margin-bottom:7px}
.results{flex:1;overflow:auto;padding:7px;scrollbar-width:thin;min-width:0}
.entry{border-radius:9px;padding:5px 7px;min-height:38px;gap:6px}.entry.selected{background:#edf0f5}
.entry button{display:flex;align-items:center;gap:7px;text-align:left;min-height:27px}
.entry .badge{width:18px;height:18px;border-radius:5px}.entry b{min-width:0}
.entry small{background:#f1f3f6;padding:2px 4px;font-size:10px;color:#656975;border-radius:5px;white-space:nowrap}
.entry .star{color:#a1a7b1;min-width:19px}.star[aria-pressed=true]{color:#d59223}.star[aria-pressed=true] svg{fill:#f4b951}
.head{margin:14px 8px 4px;font-size:11px;font-weight:600;color:#727785;letter-spacing:.04em}
.pad{padding:15px}.pad h3{margin:0 0 12px;font-size:15px}.meter{height:7px;background:#edeff3;border-radius:9px;overflow:hidden;margin:8px 0 16px}.meter div{background:#4b596d;height:100%;border-radius:9px}
.tip{position:absolute;bottom:48px;left:50%;transform:translateX(-50%);box-shadow:0 4px 12px #131b3020;background:#262a33;color:white;padding:7px 14px;border-radius:20px;z-index:4;white-space:nowrap}
@container(max-width:390px){.detail{padding-left:13px}.row{gap:6px;padding-inline:9px}.signal,.entry small,.row .minor .hide{display:none}.entry{font-size:12px}.rail{padding-inline:4px}.results{padding:4px}.tools{gap:5px}.tabs button{font-size:12px}.shell{padding:10px 7px 0}.foot{font-size:11px}.entry button{gap:4px}.entry .minor{display:none}.row b{max-width:45%}.tools button{min-width:27px}.picker{top:142px}}
@media(prefers-reduced-motion:reduce){*,:after{transition:none!important}}
`;
const names=['代码助手', '文档助手', '设计助手', '数据分析', '项目助理', '知识检索', '写作助手', '翻译助手', '日程助理', '研发助手', '测试助手', '会议记录', '产品助理', '资料整理', '内容校对', '运营助手', '创意助手', '邮件助理', '学习助手'];
const providers=['服务商 A','服务商 B','服务商 C','本地服务'];
const models=[[0,'通用模型 · 标准版','143'],[0,'通用模型 · 快速版','269'],[1,'代码模型 · 增强版','212'],[1,'代码模型 · 轻量版',''],[2,'推理模型 · 专业版',''],[2,'推理模型 · 标准版',''],[3,'本地模型 · 8B',''],[3,'本地模型 · 4B','']];
const tones=['#df7952','#5868e0','#319b8b','#327ee9','#222630','#383946'],levels=['默认','最低','低','中','高','最高'];
const symbols={"sparkle": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/><path d=\"M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z\"/></svg>", "sync": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 12a8 8 0 10-2.3 5.6M20 12V6.5M20 12h-5.5\"/></svg>", "term": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"4.5\" width=\"18\" height=\"15\" rx=\"3\"/><path d=\"M7 9.5l3.5 3L7 15.5M13 15.5h4.5\"/></svg>", "gear": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06A1.7 1.7 0 0015 19.4a1.7 1.7 0 00-1 1.55V21a2 2 0 11-4 0v-.09A1.7 1.7 0 009 19.4a1.7 1.7 0 00-1.87.34l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.7 1.7 0 004.6 15a1.7 1.7 0 00-1.55-1H3a2 2 0 110-4h.09A1.7 1.7 0 004.6 9a1.7 1.7 0 00-.34-1.87l-.06-.06a2 2 0 112.83-2.83l.06.06A1.7 1.7 0 009 4.6a1.7 1.7 0 001-1.55V3a2 2 0 114 0v.09a1.7 1.7 0 001 1.51 1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06A1.7 1.7 0 0019.4 9c.24.6.86 1 1.51 1H21a2 2 0 110 4h-.09a1.7 1.7 0 00-1.51 1z\"/></svg>", "moon": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 14.5A8.5 8.5 0 119.5 4 7 7 0 0020 14.5z\"/></svg>", "x": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg>", "server": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"6.5\" rx=\"2\"/><rect x=\"3.5\" y=\"13\" width=\"17\" height=\"6.5\" rx=\"2\"/><circle cx=\"7.5\" cy=\"7.8\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"7.5\" cy=\"16.3\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></svg>", "chevD": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 9.5L12 16l7-6.5\"/></svg>", "send": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 3L10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8z\"/></svg>", "faceid": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2\"/><path d=\"M9 10h.01M15 10h.01M12 9v4.5h-1.2M9.5 16.2a3.6 3.6 0 005 0\"/></svg>", "wind": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3.5 8h10a3 3 0 10-3-3M3.5 12.5h14a3 3 0 11-3 3M3.5 17h7\"/></svg>", "nodes": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"6\" cy=\"6\" r=\"2.6\"/><circle cx=\"18\" cy=\"8\" r=\"2.6\"/><circle cx=\"9\" cy=\"18\" r=\"2.6\"/><path d=\"M8.3 7.2l7 .4M7.2 8.5l1 7M16.4 10.2l-5 5.4\"/></svg>", "copy": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2.5\"/><path d=\"M5 15H4.5A1.5 1.5 0 013 13.5v-9A1.5 1.5 0 014.5 3h9A1.5 1.5 0 0115 4.5V5\"/></svg>", "check": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4.5 12.5l5 5L19.5 7\"/></svg>", "sliders": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1\"/><circle cx=\"16\" cy=\"7\" r=\"2.2\"/><circle cx=\"10\" cy=\"12\" r=\"2.2\"/><circle cx=\"18\" cy=\"17\" r=\"2.2\"/></svg>", "toolbar": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"M3 9.5h18\"/></svg>", "star": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z\"/></svg>", "search": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/></svg>", "chevR": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9.5 5L16 12l-6.5 7\"/></svg>", "shieldhand": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l7 2.5V12c0 4.5-3 7.4-7 9-4-1.6-7-4.5-7-9V5.5z\"/><path d=\"M9 12l2 2 4-4.5\"/></svg>"};
const icon=k=>symbols[k]||symbols.gear;
const badge=n=>n===4?'<span class="badge" aria-hidden="true" style="--c:#424653;font-size:11px;font-weight:600">A</span>':'<span class="badge" style="--c:'+tones[n%6]+'">'+icon(['term','nodes','sparkle','wind','term','moon'][n%6])+'</span>';
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
class AgentPanel extends HTMLElement{
 constructor(){super();this.r=this.attachShadow({mode:'open'});this.profiles=names.map((_,i)=>({model:[0,-1,-3,0,0,-2][i]??-1,on:i%3!==1,level:0,flags:[false,false,false,false,false,false,false]}));this.favs=new Set([0,4]);this.tab=0;this.open=-1;this.all=false;this.filter=-1;this.search='';this.picking=false}
 connectedCallback(){
 const state=this.getAttribute('view')||'list';
 this.open=['detail','picker'].includes(state)?0:-1;this.all=state==='all';this.picking=state==='picker';this.filter=this.hasAttribute('favorites')?-2:-1;
 if(state==='off') {this.open=0;this.profiles[0].on=false}
 if(state==='usage')this.tab=2;
 this.draw();
 this.r.addEventListener("click",e=>{e.stopPropagation();let b=e.target.closest('button');if(!b)return;this.act(b.dataset)});
 this.r.addEventListener("input",e=>{e.stopPropagation();let t=e.target;if(t.type==='search'){this.search=t.value;this.r.querySelector('.results').innerHTML=this.results()}else if(t.type==='range'){this.profiles[this.open].level=+t.value;this.r.querySelector('output').textContent=levels[t.value];t.style.setProperty('--percent',t.value*20+'%');t.setAttribute('aria-valuetext',levels[t.value]);this.emit()}});
 this.r.addEventListener("keydown",e=>{if(e.key==='Escape'&&this.picking){this.picking=false;this.draw();this.r.querySelector('[data-pick]')?.focus()}});
 }
 emit(){this.dispatchEvent(new CustomEvent('agent-change',{bubbles:true,composed:true,detail:{name:names[this.open],...this.profiles[this.open],modelLabel:this.label(this.open)}}))}
 label(i){let n=this.profiles[i].model;return n>=0?models[n][1]:n===-1?'默认':n===-3?'全部 6 个模型':'自动选择'}
 notice(txt){let el=this.r.querySelector('.tip');el.hidden=false;el.textContent=txt;el.style.display='flex';clearTimeout(this.timer);this.timer=setTimeout(()=>el.style.display='none',1800)}
 act(a){
 let p=this.profiles[this.open],scroll=this.r.querySelector('.card')?.scrollTop||0;
 if(a.row!=null&&this.hasAttribute('standalone')&&['detail','off'].includes(this.getAttribute('view'))){this.picking=true;this.draw();return;}
 if(a.tab!=null){this.tab=+a.tab;this.picking=false;scroll=0}
 else if(a.row!=null){this.open=this.open===+a.row?-1:+a.row;this.picking=false;scroll=0}
 else if(a.more!=null){this.all=!this.all;if(!this.all&&this.open>=6)this.open=-1}
 else if(a.toggle!=null){p.on=!p.on;this.emit()}
 else if(a.pick!=null){this.picking=true;this.search='';this.filter=-1}
 else if(a.close!=null)this.picking=false;
 else if(a.filter!=null){this.filter=+a.filter}
 else if(a.star!=null){let j=+a.star;this.favs.has(j)?this.favs.delete(j):this.favs.add(j);let box=this.r.querySelector('.results'),y=box.scrollTop;box.innerHTML=this.results();box.scrollTop=y;return}
 else if(a.choose!=null){p.model=+a.choose;p.on=p.model!==-1;this.picking=false;this.emit()}
 else if(a.flag!=null){let k=+a.flag;p.flags[k]=!p.flags[k];this.emit()}
 else if(a.moreopts!=null)this.moreopts=!this.moreopts;
 else if(a.quit!=null){this.r.innerHTML='<style>'+css+'</style><div class="shell"><button class="model" data-reopen>重新打开面板</button></div>';return}
 else if(a.reopen!=null){this.open=-1;this.tab=0;this.picking=false}
 else if(a.expand!=null){this.all=true;this.tab=0;this.open=-1;this.picking=false}
 else if(a.settings!=null){this.tab=3;this.picking=false}
 else if(a.scheme!=null){this.tab=1;this.picking=false}
 else if(a.refresh!=null){this.notice('已刷新本地示例');return}
 this.draw();
 const card=this.r.querySelector('.card');if(card)card.scrollTop=scroll;
 if(this.open>=0&&this.tab===0){let el=this.r.querySelector('[data-row="'+this.open+'"]');if(el&&(this.picking||a.row!=null||a.choose!=null||a.close!=null))card.scrollTop=el.offsetTop-this.r.querySelector('[data-row="0"]').offsetTop}
 if(this.picking)this.r.querySelector('input[type=search]').focus({preventScroll:true});
 }
 detail(p){
 const flags=['请求日志','代理转发','用量统计','隐私保护','上下文管理','账户配置','缓存'];
 return '<div class="detail"><div class="split"><span>模型路由　<small class="minor">'+(p.on?'已启用':'使用默认配置')+'</small></span><button class="switch" role="switch" aria-label="启用模型路由" aria-checked="'+p.on+'" data-toggle></button></div>'+
 '<button class="model" data-pick><span class="minor">模型</span><span class="grow cut">'+safe(this.label(this.open))+'</span>'+icon('chevD')+'</button>'+
 '<div class="split"><span class="minor">推理强度</span><output>'+levels[p.level]+'</output></div><div class="scale"><input class="range" aria-label="推理强度" aria-valuetext="'+levels[p.level]+'" type="range" min="0" max="5" step="1" value="'+p.level+'" style="--percent:'+p.level*20+'%"></div><div class="split minor" style="min-height:22px"><span>默认</span><span>最高</span></div>'+
 '<button class="model" data-moreopts><span class="minor">设置</span><span class="grow">长对话 · 遥测</span>'+icon(this.moreopts?'chevD':'chevR')+'</button>'+
 (this.moreopts?['长对话压缩','遥测'].map((x,i)=>'<div class="split">'+x+'<button class="switch" data-flag="'+(i+7)+'" role="switch" aria-label="'+x+'" aria-checked="'+!!p.flags[i+7]+'"></button></div>').join(''):'')+
 '<div class="tools">'+flags.map((f,i)=>'<button data-flag="'+i+'" title="'+f+'" aria-label="'+f+'" aria-pressed="'+!!p.flags[i]+'">'+icon(['term','send','sliders','shieldhand','copy','faceid','server'][i])+'</button>').join('')+'</div></div>'
 }
 results(){
 let p=this.profiles[this.open],html='',s=this.search.toLowerCase().trim();
 if(!s&&this.filter===-1)html='<button class="model" data-choose="-1">'+icon('sync')+' 默认 <span class="minor cut">恢复原始配置</span></button>';
 providers.forEach((pr,i)=>{
 let entries=models.map(([id,n,speed],j)=>{
 if(id!==i||(this.filter>=0&&this.filter!==id)||(this.filter===-2&&!this.favs.has(j))||!(n+' '+pr).toLowerCase().includes(s))return '';
 return '<div class="entry '+(p.model===j?'selected':'')+'"><button class="grow" data-choose="'+j+'" title="'+n+'">'+badge([4,5,1,0][id])+'<b class="cut grow">'+n+'</b>'+(speed?'<small>1M</small><small>'+speed+' T/s</small>':'<small>已接入</small>')+(p.model===j?icon('check'):'')+'</button><button class="star" title="收藏" aria-label="收藏 '+n+'" aria-pressed="'+this.favs.has(j)+'" data-star="'+j+'">'+icon('star')+'</button></div>'
 }).join('');
 if(entries)html+='<div class="head">'+pr.toUpperCase()+'</div>'+entries
 });return html||'<div class="pad minor">没有匹配的模型</div>'
 }
 picker(){return '<div class="picker" role="region" aria-label="模型选择器"><div class="search">'+icon('search')+'<input type="search" aria-label="筛选模型" value="'+safe(this.search)+'" placeholder="筛选模型或输入模型 ID…"><button class="square" aria-label="关闭模型选择" data-close>'+icon('x')+'</button></div><div class="pickerbody"><div class="rail">'+['全部','收藏',...providers].map((n,i)=>{const k=[-1,-2,0,1,2,3][i];return '<button title="'+n+'" aria-label="'+n+'" data-filter="'+k+'" aria-pressed="'+(this.filter===k)+'">'+(i<2?icon(i?'star':'toolbar'):badge([4,5,1,0][i-2]))+'</button>'}).join('')+'</div><div class="results">'+this.results()+'</div></div></div>'}
 draw(){
 let content=names.slice(0,this.all?19:6).map((n,i)=>'<button class="row" aria-expanded="'+(i===this.open)+'" data-row="'+i+'">'+badge(i%6===4?3:i)+'<b class="cut">'+n+'</b><span class="minor cut">'+safe(this.label(i))+'</span><span class="signal '+(this.profiles[i].on?'':'weak')+'"><i></i><i></i><i></i></span>'+icon(i===this.open?'chevD':'chevR')+'</button>'+(i===this.open?this.detail(this.profiles[i]):'')).join('')+'<button class="more" data-more>'+(this.all?'收起列表':'显示其余 13 个')+icon('chevD')+'</button>';
 if(this.tab===3)content='<div class="pad"><h3>路由配置</h3>'+names.slice(0,6).map((n,i)=>'<div class="split"><b>'+n+'</b><span class="minor cut">'+(this.profiles[i].on?this.label(i):'默认配置')+'</span></div>').join('')+'</div>';
 else if(this.tab)content='<div class="pad"><h3>'+(this.tab===1?'月度额度':'本周用量')+' · 示例数据</h3>'+providers.map((n,i)=>'<div class="split">'+n+'<span>'+[62,39,27,18][i]+(this.tab===1?'%':' 万 tokens')+'</span></div><div class="meter"><div style="width:'+ [62,39,27,18][i]+'%"></div></div>').join('')+'</div>';
 this.r.innerHTML='<style>'+css+'</style><div class="shell '+(this.picking?'picking':'')+'"><div class="bar"><b class="inline">Agent 管理</b><div class="inline"><button class="square" data-refresh aria-label="刷新">'+icon('sync')+'</button><button class="square" data-settings aria-label="路由设置">'+icon('gear')+'</button></div></div><div class="tabs">'+['Agent 19','额度','用量','路由'].map((x,i)=>'<button role="tab" data-tab="'+i+'" aria-selected="'+(this.tab===i)+'">'+x+'</button>').join('')+'</div><div class="card">'+content+'</div><div class="foot"><button data-scheme>方案</button><div class="inline"><button data-expand>展开全部</button><button data-quit>关闭</button></div></div>'+(this.picking?this.picker():'')+'<div role="status" class="tip" style="display:none"></div></div>'
 }
}
customElements.define('ferry-agents',AgentPanel);
})();
