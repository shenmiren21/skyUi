// Ferry UI · framework-free floating controls
(() => {
const paths = {
  add:'M12 5v14M5 12h14', back:'M15 5l-7 7 7 7', close:'M6 6l12 12M6 18L18 6',
  send:'M12 20V4m-7 7 7-7 7 7', more:'M5 12h.2M12 12h.2M19 12h.2',
  mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11v1a7 7 0 0 0 14 0v-1M12 19v3',
  wave:'M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4'
}
const btn=(key,label)=>'<button type="button" data-key="'+key+'" aria-label="'+label+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path stroke-width="'+(key==='more'?3.6:2)+'" d="'+paths[key]+'"/></svg></button>'
const common=`
:host{display:block;color:var(--fy-ink,#202124);font:400 var(--fy-font,16px)/1.5 var(--fy-family,system-ui,sans-serif);min-width:0}
*{box-sizing:border-box}button,textarea{font:inherit;color:inherit;background:none;border:0;margin:0;padding:0}
button{cursor:pointer;border-radius:50%;display:grid;place-items:center;flex:none;width:44px;height:44px;transition:transform var(--fy-press,100ms)}
button:hover{background:#80808015}button:active{transform:scale(.95)}
:focus-visible{outline:2px solid var(--fy-blue,#2f7fd0)}
svg{width:21px;height:21px;stroke:currentColor;fill:none;stroke-linecap:round;stroke-linejoin:round}
.glass{background:white;border:1px solid #20212420;border-radius:24px;box-shadow:inset 0 1px white,0 4px 18px #2021240d;display:flex;align-items:center}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
.glass{background:#ffffffdf;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`
class Control extends HTMLElement{
  constructor(){super();this.attachShadow({mode:'open'})}
  mount(css,html){
    this.shadowRoot.innerHTML='<style>'+common+css+'</style>'+html
    this.shadowRoot.onclickHandler && this.shadowRoot.removeEventListener("click",this.shadowRoot.onclickHandler)
    this.shadowRoot.addEventListener("click",this.shadowRoot.onclickHandler=e=>{
      const key=e.target.closest('button')?.dataset.key
      if(key)this.action(key)
    })
  }
  action(action,detail={}){
    return this.dispatchEvent(new CustomEvent('fy-action',{bubbles:true,composed:true,cancelable:true,detail:{action,...detail}}))
  }
}
class FloatingNav extends Control{
  connectedCallback(){
    this.mount(`nav{display:grid;grid-template-columns:1fr minmax(0,2fr) 1fr;align-items:center;gap:4px}
    .glass{width:max-content}.glass:last-child{justify-self:end}
    strong{font-size:var(--fy-nav-font,17px);font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}`,
    '<nav><div class="glass">'+btn('back','返回')+'</div><strong><slot></slot></strong><div class="glass">'+(this.hasAttribute('voice')?btn('wave','语音'):'')+btn('more','更多')+'</div></nav>')
  }
}
class Skeleton extends Control{
  connectedCallback(){
    const grid=this.hasAttribute('grid')
    this.mount(`
    section{display:grid;gap:16px;padding:18px;background:white;border-radius:20px;grid-template-columns:${grid?'1fr 1fr':'1fr'}}
    div{display:grid;grid-template-columns:40px 1fr;gap:6px 14px;align-items:center}
    i{display:block;background:#ededf0;animation:breathe var(--fy-pulse,1400ms) ease-in-out infinite alternate;border-radius:8px;height:10px;width:80%}
    div i:first-child{grid-row:span 2;height:40px;width:40px;border-radius:50%}
    div i:last-child{width:48%}section>i{height:auto;width:100%;aspect-ratio:1.45;border-radius:14px}
    @keyframes breathe{to{opacity:.48}}`,
    '<section role="status" aria-label="加载中">'+(grid?'<i></i>':'<div><i></i><i></i><i></i></div>').repeat(4)+'</section>')
  }
}
class Controls extends HTMLElement {
  constructor(){
    super()
    this.addEventListener('click',event=>{
      const button=event.target.closest('button[data-action]')
      if(!button||button.closest('fy-controls')!==this)return
      const action=button.dataset.action
      if(!this.dispatchEvent(new CustomEvent('fy-action',{detail:{action},cancelable:true,bubbles:true,composed:true})))return
      if(button.hasAttribute('aria-pressed')){
        for(const option of button.parentElement.querySelectorAll('[aria-pressed]'))
          option.setAttribute('aria-pressed',String(option===button))
      }
    })
  }
}
for(const [name,cls] of Object.entries({controls:Controls,'floating-nav':FloatingNav,skeleton:Skeleton})){
  if(!customElements.get('fy-'+name))customElements.define('fy-'+name,cls)
}
})()
