/* Progressive enhancement for .fy-device. All data is local to this form. */
(()=>{
const systems={Mac:['屏幕共享','5900','192.168.1.20 或 mac.local'],Windows:['远程桌面','3389','192.168.1.20 或主机名'],Linux:['VNC','5900','192.168.1.20 或主机名']};
function close(f){f.querySelector('.fy-menu').hidden=true;f.querySelector('.fy-choice').setAttribute('aria-expanded','false')}
function sync(f){f.querySelector('[type=submit]').disabled=!f.elements.deviceName.value.trim()||!f.elements.host.value.trim()}
function edit(f,system){
 const [protocol,port,hint]=systems[system];
 f.querySelector('[data-system]').textContent=system;
 f.querySelector('[data-protocol]').textContent=protocol;
 f.elements.host.placeholder=hint;f.elements.port.value=port;
 f.querySelectorAll('[data-os]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.os===system));
}
document.addEventListener('input',e=>{const f=e.target.closest('form.fy-device');if(f)sync(f)});
document.addEventListener('click',e=>{
 for(const f of document.querySelectorAll('form.fy-device')){
 const choice=f.querySelector('.fy-choice'),menu=f.querySelector('.fy-menu'),b=e.target.closest('[data-os]');
 if(choice.contains(e.target)){
  const open=menu.hidden;menu.hidden=!open;choice.setAttribute('aria-expanded',open);
  if(open)menu.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 }else{
  if(b&&f.contains(b)){edit(f,b.dataset.os);choice.focus({preventScroll:true})}
  close(f);
 }
 }
});
document.addEventListener('keydown',e=>{
 const f=e.target.closest('form.fy-device');if(!f)return;
 const items=[...f.querySelectorAll('[data-os]')];
 if(e.key==='Escape'){close(f);f.querySelector('.fy-choice').focus()}
 if(items.includes(e.target)&&['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();items[(items.indexOf(e.target)+(e.key==='ArrowDown'?1:items.length-1))%items.length].focus()}
});
document.addEventListener('reset',e=>{
 const f=e.target;if(!f.matches('.fy-device'))return;
 setTimeout(()=>{f.elements.deviceName.value='';f.elements.host.value='';edit(f,'Mac');sync(f);close(f);f.dispatchEvent(new CustomEvent('ferry-cancel',{bubbles:true}))},0)
});
document.addEventListener('submit',e=>{
 const f=e.target;if(!f.matches('.fy-device'))return;
 e.preventDefault();sync(f);if(f.querySelector('[type=submit]').disabled)return;
 const detail={...Object.fromEntries(new FormData(f)),system:f.querySelector('[data-system]').textContent,protocol:f.querySelector('[data-protocol]').textContent};
 f.dispatchEvent(new CustomEvent('ferry-add',{detail,bubbles:true}))
});
})();
