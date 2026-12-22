/* Independent local Web Components. See INSIGHTS.md for data shapes. */
(()=>{
const css=`
:host{display:block;container-type:inline-size;color:#24262b;font:400 13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;font-variant-numeric:tabular-nums;--line:#e9eaed;--muted:#696e78;--green:var(--fy-chart,#078668);--dark:var(--fy-accent,#343639)}
*{box-sizing:border-box}button,input,select{font:inherit;color:inherit;min-width:0}button{border:none;background:none;padding:0;cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #3784c5;outline-offset:1px}button:disabled{opacity:.35;cursor:default}
section,.panel{background:white;box-shadow:0 1px 3px #17233107,0 0 0 .75px #1e304419;border-radius:15px;padding:15px;position:relative}
h3,p{margin:0}h3{font-size:14px;font-weight:600}b{font-weight:600}small,.sub{font-size:12px;color:var(--muted)}
.line,.pair,.tabs,.track,.flow,.tiprow,.legend,.node{display:flex;align-items:center;gap:8px;min-width:0}.pair,.tiprow{justify-content:space-between}.pair{flex-wrap:wrap}.grow{flex:1;min-width:0}.gap{margin-top:12px}.pad{padding:14px}.hair{border-top:1px solid var(--line);margin-top:10px;padding-top:10px}.pill{display:inline-flex;align-items:center;gap:5px;font-size:12px;border-radius:8px;background:#f1f2f5;padding:4px 9px}
.tabs{background:#eff0f3;border-radius:10px;padding:3px;gap:2px;width:fit-content;max-width:100%;flex-wrap:wrap}
.tabs button{padding:5px 10px;font-size:12px;color:#636872;border-radius:8px;white-space:nowrap}
.tabs button[aria-pressed=true]{background:white;box-shadow:0 1px 4px #141b291a,0 0 0 .5px #171a2110;color:#1e2026;font-weight:550}
.tabs button:enabled:hover,.pill:hover{color:#090a0c;background:#fff}
.dot{display:inline-block;border-radius:50%;background:var(--green);width:7px;height:7px;flex:none}
.ring{display:grid;place-items:center;gap:4px;font-size:11px;color:var(--muted)}
.ring i{font-weight:500;font-style:normal;font-size:10px;color:#282b30;border-radius:50%;width:40px;aspect-ratio:1;display:grid;place-items:center;background:radial-gradient(closest-side,#fff 83%,transparent 87%),conic-gradient(var(--dark) var(--amount),#e9eaed 0)}
.ring.hot i{background:radial-gradient(closest-side,#fff 83%,transparent 87%),conic-gradient(#bc4939 var(--amount),#f6e7e2 0)}
.rings{gap:10px}.balance{font-size:18px}.trend{width:100%;height:46px;display:block;margin:4px 0}.split{display:grid;grid-template-columns:1fr 1fr;gap:15px}
.track{background:#e9ebef;height:4px;border-radius:9px;overflow:hidden;margin-top:6px}
.track i{height:100%;border-radius:inherit;background:var(--dark)}
.summary{width:100%;text-align:left}.summary .split{margin-top:10px}
.rule{display:flex;justify-content:space-between;align-items:center;min-height:32px;gap:12px;cursor:pointer}
.rule input{appearance:none;position:relative;width:36px;height:20px;margin:0;flex:none;border-radius:20px;background:#e4e6e9;cursor:pointer}
.rule input:after{content:"";position:absolute;left:2px;top:2px;width:19px;height:16px;border-radius:16px;background:white;box-shadow:0 1px 3px #12192522;transition:transform .2s}
.rule input:checked{background:var(--dark)}.rule input:checked:after{transform:translateX(13px)}
.rule:has(:disabled){opacity:.45;cursor:default}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:14px;border:1px solid var(--line);border-radius:12px;overflow:hidden}
.stat{padding:11px 9px}.stat+.stat{border-left:1px solid var(--line)}.stat b{display:block;font-size:clamp(15px,4cqw,19px);margin:2px 0;letter-spacing:-.4px;overflow-wrap:anywhere}.stat small{font-size:11px}
.plot{display:grid;grid-template-columns:42px 1fr;gap:6px;margin:18px 0 8px}.y{height:130px;display:flex;flex-direction:column;justify-content:space-between;align-items:end;font-size:10px;color:var(--muted)}
.bars{display:flex;position:relative;height:130px;background:repeating-linear-gradient(to bottom,#e8ebee 0 1px,transparent 1px 25%);border-bottom:1px solid var(--line)}
.bar{flex:1;display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;border-radius:4px;position:relative}
.bar i{display:block;width:76%;max-width:27px}.bar i:last-child{border-radius:3px 3px 0 0}
.bar:hover,.bar[aria-pressed=true]{background:#1928380c}
.x{display:flex;justify-content:space-between;font-size:10px;color:var(--muted);margin-top:5px}
.legend{gap:6px;flex-wrap:wrap}.legend button{font-size:12px;padding:3px 6px;border-radius:6px;display:flex;align-items:center;gap:6px}
.legend button[aria-pressed=false]{opacity:.5;text-decoration:line-through}.key{width:9px;height:9px;border-radius:3px;display:inline-block;flex:none}
.tip{position:absolute;pointer-events:none;z-index:4;background:#fffffff7;border:1px solid #e4e6eb;box-shadow:0 6px 22px #10182620;border-radius:12px;padding:9px 12px;max-width:95%;font-size:12px;line-height:1.65;backdrop-filter:blur(14px)}
.tip[hidden]{display:none}
.heat{display:grid;grid-template-columns:26px 1fr;gap:4px;align-items:stretch}.week{display:flex;flex-direction:column;justify-content:space-between;font-size:10px;color:var(--muted)}.days{display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,1fr);grid-template-columns:repeat(26,1fr);gap:3px}
.days button{aspect-ratio:1;border-radius:3px}.days button:hover,.days button:focus-visible{outline:1.5px solid #23252c}
.months{margin:10px 0 5px 30px;display:grid;grid-template-columns:repeat(26,1fr);font-size:11px;color:var(--muted)}
.heatkey{gap:3px;font-size:11px;color:var(--muted)}.heatkey i{width:11px;height:11px}
.flow{justify-content:center;gap:0;padding:19px 1px 10px}.node{border:1px solid var(--line);background:#fafbfc;border-radius:9px;padding:7px 9px;font-size:12px}.node span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.junction{border-radius:50%;display:grid;place-items:center;width:42px;height:42px;flex:none;background:white;box-shadow:0 2px 8px #252b3618,0 0 0 1px var(--line)}
.wire{height:1px;background:#c9ced5;flex:1;max-width:88px;position:relative}.wire:after{content:"";width:5px;height:5px;position:absolute;right:2px;top:-2.5px;transform:rotate(45deg);border-top:1px solid #a1a7b0;border-right:1px solid #a1a7b0}
.record{display:block;text-align:left;width:100%;padding:12px 0}.record+.record{border-top:1px solid var(--line)}.record:hover{background:#f8f9fc}.record .pair{flex-wrap:nowrap}.record code{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.record small{display:block;text-align:right;margin-top:5px}.record[aria-expanded=true] b{color:var(--green)}
code{font:11.5px/1.5 ui-monospace,monospace;padding:2px 5px;border-radius:5px;background:#f2f3f6;overflow-wrap:anywhere}.record p{margin-top:7px}.field{border:1px solid #dde0e7;padding:7px 10px;background:white;border-radius:9px;font-size:12px;max-width:100%}
.pref{min-height:54px;padding:11px 15px}.pref+.pref{border-top:1px solid var(--line)}.pref .tabs{margin-left:auto}.pref small{display:block;margin-top:3px}.prefs{padding:0;overflow:hidden}.pref>span{flex:1;min-width:90px}
.list{display:grid;gap:12px}
@container(max-width:415px){section,.panel{padding:12px}.stats{grid-template-columns:1fr 1fr}.stat:nth-child(3){border-left:none}.stat:nth-child(n+3){border-top:1px solid var(--line)}.rings{gap:6px}.ring i{width:35px}.days{gap:2px}.days button{border-radius:2px}.tabs button{padding:5px 7px}.pref{padding:10px 12px}.pref .tabs{margin-left:0}.node{padding:6px;font-size:11px}.week{font-size:9px;line-height:1}.prefs{padding:0}.field[type=search]{width:100%}}
@media(prefers-reduced-motion:reduce){*,:after{transition:none!important}}
`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const tabs=(k,arr,v)=>'<div class="tabs">'+arr.map((t,i)=>'<button data-key="'+k+'" data-index="'+i+'" aria-pressed="'+(i===v)+'">'+esc(t)+'</button>').join('')+'</div>';
const pair=(x,y,cls='')=>'<div class="pair '+cls+'">'+x+y+'</div>';
const pct=x=>Math.max(0,Math.min(100,+x||0));
const ring=(n,t)=>'<span class="ring '+(n>=90?'hot':'')+'"><i style="--amount:'+pct(n)+'%">'+pct(n)+'%</i>'+t+'</span>';
const track=x=>'<div class="track"><i style="width:'+pct(x)+'%"></i></div>';
const sw=(name,id,on,disabled=false)=>'<label class="rule">'+esc(name)+'<input type="checkbox" role="switch" data-rule="'+id+'" '+(on?'checked ':'')+(disabled?'disabled':'')+'></label>';
const compact=v=>v>=1e6?+(v/1e6).toFixed(1)+'M':v>=1e3?+(v/1e3).toFixed(1)+'K':String(v);
const money=n=>'$'+(+n).toFixed(3);
const colors=['var(--green)','#8cccb8','#526684'];
const weekdays=['日','一','二','三','四','五','六'];
const stamp=i=>new Date(Date.UTC(2026,6,6+i));
const date=i=>stamp(i).toISOString().slice(0,10);
const records=Array.from({length:170},(_,day)=>Array.from({length:24},(_,hour)=>{
const seed=(day*137+hour*59)%83;
const qty=day===169?(hour===10?35:hour===11?41:0):seed<44||day%11===0||hour<7||hour>21?0:1+(seed%15);
return {day,hour,tokens:qty*1000000,requests:day===169?(hour===10?61:hour===11?76:0):qty*3,cost:qty*.0056,provider:day===169?0:seed%3,model:hour%3}
})).flat();
const sum=(arr,k)=>arr.reduce((a,r)=>a+r[k],0);
const prefs=[
['常规',[['启动时打开面板',['关闭','开启'],1],['界面密度',['紧凑','标准','宽松'],1],['收起窗口后保留状态',['关闭','开启'],1]]],
['额度',[['额度预警',['关闭','开启'],1],['预警阈值',['70%','80%','90%'],1]]],
['网络与共享',[['允许局域网访问',['关闭','开启'],0],['连接方式',['自动','直连','代理'],0]]],
['模型',[['默认推理强度',['低','中','高'],1],['自动选择模型',['关闭','开启'],1]]],
['隐私',[['隐藏账号标识',['关闭','开启'],1],['清理记录',['7 天','30 天','手动'],1]]],
['可观测性',[['记录用量',['关闭','开启'],1],['日志级别',['错误','警告','全部'],1]]],
['同步与备份',[['自动备份',['关闭','开启'],1],['备份周期',['每天','每周','每月'],1]]],
['关于',[['版本','2.4.0'],['更新按钮',['关闭','开启'],1],['自动更新',['关闭','开启'],1],['检查更新间隔',['30 分钟','1 小时','6 小时','24 小时'],2],['更新渠道',['尝鲜版','每日版','稳定版'],2],['自动下载更新',['关闭','开启'],1],['自动重启更新',['关闭','开启'],0],['下载源',['自动','直连','镜像'],0,'下载失败时可切换备用源。'],['配置目录','~/app/config'],['日志目录','~/app/logs'],['本地网关','http://localhost:8080']]]
];
class Insight extends HTMLElement{
 constructor(){super();this.root=this.attachShadow({mode:'open'});this.s={period:0,metric:0,by:0,group:7,search:'',hidden:[],fold:false,rules:[true,true,true,false,false],selected:0};this.input={}}
 set data(v){this.input=v||{};if(this.kind)this.draw()}
 get data(){return this.input}
 connectedCallback(){
 const root=this.root;
 if(this.kind)return;this.kind=this.localName.slice(3);let v=Number(this.getAttribute('variant')||0);this.variant=v;
 if(this.kind==='usage'||this.kind==='metrics')this.s.period=v;
 if(this.kind==='accounts')this.s.fold=v===1;
 if(this.kind==='preferences')this.s.group=v?0:7;
 if(this.kind==='routes')this.s.selected=v;
 if(this.kind==='rules'&&v)this.s.rules=[false,false,false,false,false];
 this.draw();
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 const a=b.dataset;
 if(a.tip!=null){this.tip(b);return}
 if(a.copy!=null){this.copy(b);return}
 if(a.key){this.s[a.key]=+a.index;if(a.key==='group')this.s.search='';if(a.key==='by')this.s.hidden=[]}
 else if(a.hide!=null){let h=this.s.hidden,i=+a.hide;this.s.hidden=h.includes(i)?h.filter(x=>x!==i):h.length<2?[...h,i]:h}
 else if(a.fold!=null)this.s.fold=!this.s.fold;
 else if(a.select!=null)this.s.selected=+a.select;
 else return;
 this.change(a.key||'selection');this.draw();
 if(a.key)root.querySelector('[data-key="'+a.key+'"][data-index="'+a.index+'"]')?.focus({preventScroll:true});
 });
 root.addEventListener('input',e=>{const t=e.target;if(t.type==='search'){this.s.search=t.value;root.querySelector('.prefbody').innerHTML=this.prefRows();return}
 if(t.dataset.rule!=null){this.s.rules[+t.dataset.rule]=t.checked;this.change('rules');this.draw();root.querySelector('[data-rule="'+t.dataset.rule+'"]')?.focus({preventScroll:true})}
 if(t.tagName==='SELECT'){this.s[t.dataset.field]=+t.value;this.change(t.dataset.field)}
 });
 for(const name of ['pointerover','focusin'])root.addEventListener(name,e=>{const b=e.target.closest('[data-tip]');if(b)this.tip(b)});
 for(const name of ['pointerleave','focusout','keydown'])root.addEventListener(name,e=>{if(name==='keydown'&&e.key!=='Escape')return;let box=root.querySelector('.tip');if(box)box.hidden=true})
 }
 change(key){this.dispatchEvent(new CustomEvent('fy-change',{bubbles:true,composed:true,detail:{key,state:JSON.parse(JSON.stringify(this.s))}}))}
 async copy(b){try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='已复制';setTimeout(()=>b.textContent='复制',1200)}catch{const r=document.createRange();r.selectNodeContents(b.previousElementSibling);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent='请手动复制'}}
 tip(b){const t=this.root.querySelector('.tip');if(!t)return;t.textContent=b.dataset.tip;t.hidden=false;
 const r=t.offsetParent.getBoundingClientRect(),a=b.getBoundingClientRect();
 t.style.left=Math.max(4,Math.min(r.width-t.offsetWidth-4,a.left-r.left+a.width/2-t.offsetWidth/2))+'px';t.style.top=Math.max(0,a.top-r.top-t.offsetHeight-7)+'px'}
 quota(){
 const d={title:'标准账户',used:this.variant?[94,82,99]:[12,28,63],balance:28.6,reset:'周六 09:58',...this.input};
 return '<section>'+pair('<div><h3>'+esc(d.title)+'</h3><small>重置于 '+esc(d.reset)+'</small></div>','<div class="line rings">'+d.used.map((v,i)=>ring(v,['5 小时','每周','积分'][i])).join('')+'</div>')+pair('<span class="sub">可用余额</span>','<b class="balance">$'+Number(d.balance).toFixed(2)+'</b>','gap')+'<svg class="trend" preserveAspectRatio="none" viewBox="0 0 400 50" aria-label="余额走势示例"><path d="M0 4L400 46" fill="none" stroke="#9fb5d6" stroke-dasharray="4 4"/><path d="M0 4L44 7L94 7L133 10L150 19L201 20L260 25L300 25L345 34L400 37" fill="none" stroke="#467cc8" stroke-width="2"/></svg></section>'
 }
 accounts(){
 const users=this.input.accounts||[['账号 01',0,0],['账号 02',56,9]],avg=k=>users.length?+(users.reduce((s,u)=>s+pct(u[k]),0)/users.length).toFixed(1):0;
 return '<section><button class="summary" data-fold aria-expanded="'+!this.s.fold+'">'+pair('<b>全部 '+users.length+' 个账号</b>','<small>'+(this.s.fold?'展开 ﹀':'收起 ︿')+'</small>')+'<div class="split">'+[1,2].map(k=>'<div>'+pair('<small>'+(k===1?'5 小时':'7 天')+'</small>','<small>已用 '+avg(k)+'%</small>')+track(avg(k))+'</div>').join('')+'</div></button>'+(this.s.fold?'':users.map(u=>pair('<b>'+esc(u[0])+'</b>','<div class="line">'+ring(u[1],'5h')+ring(u[2],'7d')+'</div>','hair')).join(''))+'</section>'
 }
 rules(){return '<section>'+pair('<h3>额度策略</h3>','<button data-fold class="pill">'+(this.s.fold?'展开':'收起')+'</button>')+(this.s.fold?'':'<div class="gap">'+['周额度用完时使用重置卡','重置卡到期前使用','额度用尽时使用积分','优先使用积分，再换账号','其他账号不可用时启用'].map((x,i)=>sw(x,i,this.s.rules[i],i>2&&!this.s.rules[2])).join('')+'</div>')+'</section>'}
 metrics(){return this.usage()}
 usage(){
 let {period,metric,by,hidden}=this.s,n=[1,7,30,170][period],src=this.input.records||records,end=src.reduce((a,x)=>Math.max(a,x.day),0),rows=src.filter(x=>x.day>end-n),units=['tokens','cost','requests'],key=units[metric],fmt=metric===1?money:compact;
 let metrics=['Token','请求','费用','缓存命中率'].map((x,i)=>'<div class="stat"><small>'+x+'</small><b '+(i===2?'style="color:var(--green)"':'')+'>'+[compact(sum(rows,'tokens')),compact(sum(rows,'requests')),money(sum(rows,'cost')),esc(this.input.cache||'99.24%')][i]+'</b><small>'+['输入与输出','累计调用','估算金额','按提示词'][i]+'</small></div>').join('');
 let head=tabs('period',['今天','7 天','30 天','全部'],period)+'<div class="stats">'+metrics+'</div>';
 if(this.kind==='metrics')return '<section>'+head+'</section>';
 const names=by?['通用','代码','推理']:['服务商 A','服务商 B','服务商 C'],axis=by?'model':'provider',size=period===3?10:1,len=period===0?24:n/size;
 let values=Array.from({length:len},()=>[0,0,0]);
 rows.forEach(x=>{let j=period?Math.floor((x.day-end+n-1)/size):x.hour;values[j][x[axis]]+=x[key]});
 const totals=values.map(v=>v.reduce((a,x,i)=>a+(hidden.includes(i)?0:x),0)),max=Math.max(.001,...totals),step=10**Math.floor(Math.log10(max/4)),cap=Math.ceil(max/(4*step))*4*step;
 const label=i=>period?date(end-n+1+i*size).slice(5)+(size===1?'':' 至 '+date(end-n+(i+1)*size).slice(5)):String(i).padStart(2,'0')+':00';
 const bars=values.map((v,j)=>'<button class="bar" data-tip="'+label(j)+' · 合计 '+fmt(totals[j])+'" aria-label="'+label(j)+' '+fmt(totals[j])+'">'+v.map((x,i)=>hidden.includes(i)||!x?'':'<i style="height:'+x/cap*100+'%;background:'+colors[i]+'"></i>').join('')+'</button>').join('');
 let legend=names.map((x,i)=>'<button data-hide="'+i+'" aria-pressed="'+!hidden.includes(i)+'"><i class="key" style="background:'+colors[i]+'"></i>'+x+' '+fmt(sum(rows.filter(r=>r[axis]===i),key))+'</button>').join('');
 return '<section>'+head+pair(tabs('metric',['Token','费用','请求'],metric),tabs('by',['供应商','模型'],by),'gap')+'<div class="plot"><div class="y">'+[4,3,2,1,0].map(i=>'<span>'+fmt(cap*i/4)+'</span>').join('')+'</div><div><div class="bars">'+bars+'</div><div class="x">'+[0,1,2,3,4].map(j=>'<span>'+label(Math.round(j*(len-1)/4)).split(' ')[0]+'</span>').join('')+'</div></div></div><div class="legend">'+legend+'</div><div hidden class="tip" role="status"></div></section>'
 }
 heatmap(){
 const src=this.input.records||records,daymax=src.reduce((a,x)=>Math.max(a,x.day),0),start=Math.max(0,Math.floor(daymax/7)*7-175);
 const daily=Array.from({length:182},()=>({tokens:0,cost:0,requests:0}));
 src.forEach(x=>{let d=daily[x.day-start];if(d)for(let k in d)d[k]+=x[k]});
 let k=this.variant?'requests':'tokens',max=Math.max(1,...daily.map(d=>d[k])),palette=['#eeeff1','#d5d7db','#adb0b6','#797e87','#3d4149'],last=-1,months='';
 const body=daily.map((d,i)=>{
 const j=i+start,m=stamp(j).getUTCMonth()+1;if(m!==last&&i<168){months+='<span style="grid-column:'+ (Math.floor(i/7)+1)+' / span 2">'+m+'月</span>';last=m}
 let tip=date(j)+' 周'+weekdays[stamp(j).getUTCDay()]+' · '+compact(d.tokens)+' Token · '+d.requests+' 请求 · '+money(d.cost);
 return '<button '+(j>daymax?'disabled style="visibility:hidden"':'style="background:'+palette[Math.ceil(d[k]/max*4)]+'"')+' aria-label="'+tip+'" data-tip="'+tip+'"></button>'
 }).join('');
 return '<section>'+pair('<h3>'+(this.variant?'请求':'用量')+'热力图</h3>','<div class="line heatkey">少 '+palette.map(x=>'<i class="key" style="background:'+x+'"></i>').join('')+' 多</div>')+'<div class="months">'+months+'</div><div class="heat"><div class="week"><span>周一</span><span>周三</span><span>周五</span><span>周日</span></div><div class="days">'+body+'</div></div><div class="tip" hidden role="status"></div></section>'
 }
 routes(){
 const items=this.input.routes||[['设计助手','服务商 A','通用模型','11:20:41',767600,17,259],['代码助手','服务商 B','代码模型','11:20:06',765800,34,231],['数据分析','本地服务','推理模型','11:19:42',762200,23,237],['设计助手','服务商 A','通用模型','11:19:37',59600,18,271]];
 if(!items.length)return '<section>暂无路由记录</section>';
 let n=this.s.selected%items.length,a=items[n],node=t=>'<div class="node"><i class="dot"></i><span>'+esc(t)+'</span></div>';
 return '<section>'+pair('<h3>调用路径</h3>','<small>'+items.length+' 条 · '+compact(items.reduce((v,x)=>v+x[4],0))+' Token</small>')+'<div class="flow">'+node(a[0])+'<div class="wire"></div><div class="junction" aria-label="路由"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 6h3c5 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 3-2 4-4m4-6q2-2 4-2h3m-4-4 4 4-4 4"/></svg></div><div class="wire"></div>'+node(a[1])+'</div></section><section class="gap" style="padding-block:3px">'+items.map((r,i)=>'<button class="record" data-select="'+i+'" aria-expanded="'+(i===n)+'">'+pair('<b>'+esc(r[0])+'</b><code>'+esc(r[2])+'</code>','<small style="margin:0 0 0 auto">'+esc(r[3])+'</small>')+(n===i?'<p>→ '+esc(r[1])+' · '+esc(r[2])+'</p>':'')+'<small>'+compact(+r[4])+' Token · '+esc(r[5])+' 秒 · '+esc(r[6])+' Token/秒</small></button>').join('')+'</section>'
 }
 prefRows(){
 let term=this.s.search.trim().toLowerCase();
 return (this.input.groups||prefs).map(([name,fields],g)=>{
 if(!term&&g!==this.s.group)return '';
 const body=fields.map(([label,opts,val,description],i)=>{
 let k='p'+g+'-'+i,v=this.s[k]??val;
 if(term&&!([name,label,description,opts].join(' ').toLowerCase().includes(term)))return '';
 let control=typeof opts==='string'?'<div class="line"><code>'+esc(opts)+'</code><button class="pill" data-copy="'+esc(opts)+'">复制</button></div>':description?'<select class="field" aria-label="'+esc(label)+'" data-field="'+k+'">'+opts.map((x,j)=>'<option value="'+j+'" '+(v===j?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select>':tabs(k,opts,v);
 return pair('<span>'+esc(label)+(description?'<small>'+esc(description)+'</small>':'')+'</span>',control,'pref')
 }).join('');
 return body?(term?'<div class="gap sub">'+esc(name)+'</div>':'')+'<section class="prefs gap">'+body+'</section>':''
 }).join('')||'<section class="gap">未找到匹配的设置</section>'
 }
 preferences(){
 const groups=this.input.groups||prefs;
 if(this.s.group>=groups.length)this.s.group=0;
 return pair(tabs('group',groups.map(x=>x[0]),this.s.group),'<input class="field" type="search" aria-label="查找设置" placeholder="查找设置" value="'+esc(this.s.search)+'">')+'<div class="prefbody">'+this.prefRows()+'</div>'
 }
 draw(){this.root.innerHTML='<style>'+css+'</style>'+this[this.kind]()}
}
for(const kind of ['quota','accounts','rules','metrics','usage','heatmap','routes','preferences']){
 const tag='fy-'+kind;if(!customElements.get(tag))customElements.define(tag,class extends Insight{})
}
})();
