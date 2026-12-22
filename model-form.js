(()=>{
const tag='fy-model-form'
if(customElements.get(tag))return
const presets=[
 ['Ollama','http://127.0.0.1:11434/v1',['qwen2.5:14b','deepseek-r1:14b','llama3.2']],
 ['LM Studio','http://127.0.0.1:1234/v1',['local-model','local-chat']],
 ['自定义接口','',['chat-model','reasoning-model']]
]
const style=`
:host{display:block;container-type:inline-size;color:#25262b;font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;--edge:#dcdee3;--dim:#72757e;--dark:var(--fy-accent,#303237)}
*{box-sizing:border-box;min-width:0}
form{display:grid;gap:15px;padding:20px;background:var(--fy-card,#fff);border-radius:var(--fy-radius,18px);border:1px solid #19223112;box-shadow:0 6px 24px #2635500c}
label,.label{display:block;font-weight:500;color:#43454c;margin-bottom:6px}
input,button{color:inherit;font:inherit;border:1px solid var(--edge);background:white;border-radius:10px}
input,.trigger{display:flex;width:100%;height:40px;padding:0 11px;align-items:center}
input::placeholder{color:#878a92}
button{padding:7px 12px;cursor:pointer;box-shadow:0 1px 2px #25283908;transition:background .14s}
button:hover:enabled{background:#f4f5f7}
button:disabled{opacity:.45;cursor:default}
input:focus,button:focus-visible{outline:2px solid #58657733;outline-offset:1px;border-color:#838b98}
input:invalid:not(:placeholder-shown):focus{border-color:#c05c56}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.picker{position:relative}
.trigger{gap:7px}
.trigger:after{content:"";width:6px;height:6px;border:solid #646873;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);margin:-4px 3px 0 auto}
em{font-weight:500;line-height:1.7;font-style:normal;font-size:11px;border-radius:20px;background:#edeef1;color:#5a5c66;padding:2px 7px}
.menu{position:absolute;inset:calc(100% + 6px) 0 auto;z-index:3;padding:5px;border:1px solid #23283a1c;background:#fffffff7;backdrop-filter:blur(18px);border-radius:14px;box-shadow:0 10px 26px #23283221}
.menu button{width:100%;text-align:left;border:0;box-shadow:none}
.menu button:before{content:"";display:inline-block;width:20px}
.menu button[aria-selected=true]{background:#eeeff2}
.menu button[aria-selected=true]:before{content:"✓"}
.row,.chips,footer,.tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.row input{flex:1}
.chips{gap:6px;margin-top:7px}
.chips:empty,[hidden]{display:none}
.chips button{font:12px/1.55 ui-monospace,monospace;border-radius:18px;padding:4px 10px;box-shadow:none;overflow-wrap:anywhere;background:#f7f7f9}
.chips button[aria-pressed=true]{border-color:#9da4ae;background:#ebedf1}
.token{display:inline-flex;align-items:stretch;border-radius:16px;max-width:100%;border:1px solid var(--edge);overflow:hidden}
.token button{border:0;border-radius:0}
.token button+button{padding:3px 9px;font:15px sans-serif;flex:none}
.token.active button{background:var(--dark);color:white}
.token.active button:hover,.primary:hover:enabled{background:#464950}
small,output{display:block;color:var(--dim);font-size:12px;margin-top:7px}
output{margin:0;overflow-wrap:anywhere}
output:empty{display:none}
output.bad{color:#b23832}
.primary{background:var(--dark);border-color:transparent;color:white;font-weight:550}
footer{padding-top:1px}
@container(max-width:490px){form{padding:14px;gap:13px}.duo.first{grid-template-columns:1fr}.row input{flex-basis:100%}.tools{width:100%}.tools button{flex:1}footer{display:grid;grid-template-columns:1fr 1fr}footer button{padding:9px 3px}.duo{gap:9px}label{font-size:12px}}
@container(max-width:290px){.duo{grid-template-columns:1fr}}
@media(pointer:coarse){button,.chips button{min-height:36px}input{font-size:16px}}
`
class ModelForm extends HTMLElement{
 constructor(){
  super()
  const root=this.attachShadow({mode:'open'})
  root.innerHTML='<style>'+style+'</style>'+ `
<form autocomplete="off" novalidate>
 <div class="duo first">
  <div class="picker"><span class="label" id="type">类型 / 预设</span>
   <button class="trigger" id="preset" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="options" aria-labelledby="type preset"><span></span><em>本地</em></button>
   <div id="options" class="menu" role="listbox" aria-label="类型 / 预设" hidden></div>
  </div>
  <div><label for="name">显示名称</label><input id="name" placeholder="如：本地 Qwen2.5 / LM Studio"></div>
 </div>
 <div><label for="url">接口地址 (Base URL)</label><input id="url" type="url" required placeholder="https://example.com/v1"></div>
 <div>
  <label for="ids">可用模型（可添加多个）</label>
  <div class="row"><input id="ids" placeholder="输入模型 ID，回车添加，多个用逗号分隔"><div class="tools"><button type="button" id="add" disabled>＋ 添加</button><button type="button" id="fetch">拉取模型</button></div></div>
  <div class="chips" id="selected"></div>
  <small>同一接口可共用密钥。点击已选标签设为默认，点击 × 移除。</small>
  <small id="hint">常用模型（点击多选）</small><div class="chips" id="common"></div>
 </div>
 <div><label for="key">API Key <span id="optional">（本地模型可留空）</span></label><input type="password" id="key" autocomplete="new-password" placeholder="本地 Ollama / LM Studio 无需填写"></div>
 <div class="duo"><div><label for="temp">Temperature</label><input id="temp" type="number" min="0" max="2" step="any" required value="0.3"></div><div><label for="tokens">最大输出 Tokens</label><input id="tokens" type="number" required min="1" step="1" value="4096"></div></div>
 <footer><button class="primary" type="submit">添加并使用</button><button type="button" id="save">仅添加到列表</button><button type="button" id="test">测试连接</button><button type="button" id="cancel">取消</button></footer>
 <output role="status" aria-live="polite"></output>
</form>`
  const q=s=>root.querySelector(s),by=id=>root.getElementById(id)
  const menu=by('options'),trigger=by('preset'),field=by('ids'),key=by('key'),url=by('url')
  let index=0,ids=[],primary='',choices=[]
  const say=(message,bad=false)=>{q('output').textContent=message;q('output').classList.toggle('bad',bad)}
  function button(label,fn){
   const b=document.createElement('button')
   b.type='button';b.textContent=label;b.onclick=fn
   return b
  }
  function chips(){
   by('selected').replaceChildren(...ids.map(id=>{
    const wrap=document.createElement('span'),active=id===primary
    wrap.className='token'+(active?' active':'')
    const pick=button((active?'✓ ':'')+id,()=>{primary=id;chips();say('默认模型已设为 '+id)})
    pick.setAttribute('aria-pressed',active);pick.title=active?'默认模型':'设为默认'
    const remove=button('×',()=>toggle(id));remove.setAttribute('aria-label','移除 '+id)
    wrap.append(pick,remove);return wrap
   }))
   by('common').replaceChildren(...choices.map(id=>{
    const b=button(id,()=>toggle(id));b.setAttribute('aria-pressed',ids.includes(id));return b
   }))
  }
  function toggle(id){
   ids=ids.includes(id)?ids.filter(v=>v!==id):[...ids,id]
   if(!ids.includes(primary))primary=ids[0]||''
   chips();say('')
  }
  function add(){
   const names=field.value.split(/[,，\n]/).map(v=>v.trim()).filter(Boolean)
   if(!names.length)return
   ids=[...new Set([...ids,...names])];primary||=ids[0]
   field.value='';by('add').disabled=true;chips();say('')
  }
  function open(show){
   menu.hidden=!show;trigger.setAttribute('aria-expanded',show)
   if(show)menu.children[index].focus()
  }
  function preset(i){
   index=i;const [name,base,suggested]=presets[i]
   q('#preset span').textContent=name;q('em').hidden=i===2
   url.value=base;key.value='';key.placeholder=i===2?'预览时请使用示例密钥':'本地 Ollama / LM Studio 无需填写'
   by('optional').hidden=i===2;field.value='';by('add').disabled=true
   by('name').value='';by('hint').textContent='常用模型（点击多选）'
   ids=[];primary='';choices=[...suggested];chips();say('')
   Array.from(menu.children).forEach((b,j)=>b.setAttribute('aria-selected',j===i));open(false)
  }
  presets.forEach(([name],i)=>{
   const b=button(name,()=>{if(i!==index)preset(i);open(false);trigger.focus()})
   b.setAttribute('role','option');menu.append(b)
  })
  trigger.onclick=()=>open(menu.hidden)
  q('.picker').onkeydown=e=>{
   if(e.key==='Escape'){open(false);trigger.focus();return}
   if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return
   e.preventDefault()
   if(menu.hidden)return open(true)
   const n=menu.children.length,i=Array.from(menu.children).indexOf(root.activeElement)
   menu.children[e.key==='Home'?0:e.key==='End'?n-1:(i+(e.key==='ArrowDown'?1:n-1))%n].focus()
  }
  q('.picker').onfocusout=e=>{if(!q('.picker').contains(e.relatedTarget))open(false)}
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();add()}}
  field.oninput=()=>by('add').disabled=!field.value.trim()
  by('add').onclick=()=>{add();field.focus()}
  q('form').oninput=()=>say('')
  function send(action){
   const fail=(el,msg)=>{say(msg,true);el.focus()}
   if(action!=='cancel'){
    let u
    try{u=new URL(url.value)}catch{}
    if(!u||!['http:','https:'].includes(u.protocol)||u.username||u.password||u.search||u.hash)return fail(url,'请填写有效的 HTTP 或 HTTPS 接口地址，不含凭据、参数或片段。')
    if(index===2&&!key.value.trim())return fail(key,'请填写 API Key，预览时使用示例值即可。')
    if(action==='save'||action==='use'){
     add()
     if(!ids.length)return fail(field,'请至少添加一个模型。')
     if(!by('temp').validity.valid)return fail(by('temp'),'Temperature 需在 0 到 2 之间。')
     if(!by('tokens').validity.valid)return fail(by('tokens'),'最大输出 Tokens 需为正整数。')
    }
   }
   const detail={action,config:action==='cancel'?null:this.value}
   if(!this.dispatchEvent(new CustomEvent('fy-model-action',{detail,cancelable:true,bubbles:true,composed:true})))return
   if(action==='fetch'){choices=[...new Set([...choices,'demo-chat','demo-vision'])];chips();by('hint').textContent='示例模型（点击多选）'}
   if(action==='cancel')reset()
   say({fetch:'已加载示例列表，未访问接口。',test:'地址格式正确。预览模式未发起连接。',use:'预览已选择 '+primary+'，未保存或启用真实模型。',save:'预览已整理 '+ids.length+' 个模型，未写入存储。',cancel:'已重置表单。'}[action])
  }
  this.read=()=>({preset:presets[index][0],name:by('name').value.trim()||presets[index][0],baseURL:url.value.trim(),models:[...ids],defaultModel:primary,temperature:by('temp').valueAsNumber,maxTokens:by('tokens').valueAsNumber})
  this.setModels=list=>{choices=[...new Set(list.filter(x=>typeof x==='string'&&x.trim()))];chips();by('hint').textContent='可选模型（点击多选）'}
  this.setStatus=say
  const run=send.bind(this)
  q('form').onsubmit=e=>{e.preventDefault();run('use')}
  for(const action of ['save','cancel','test','fetch'])by(action).onclick=()=>run(action)
  const reset=()=>{q('form').reset();preset(0)}
  reset()
  if(this.getAttribute('variant')==='1'){by('name').value='本地推理';toggle(choices[0]);toggle(choices[1])}
  if(this.getAttribute('variant')==='2')preset(2)
 }
 get value(){return this.read()}
 get apiKey(){return this.shadowRoot.getElementById('key').value}
}
customElements.define(tag,ModelForm)
})()
