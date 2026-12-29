const menu=document.querySelector('#menu-trigger')
function toggle(open){
menu.setAttribute('aria-expanded',String(open))
document.querySelector('#menu').classList.toggle('open',open)
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true')
document.querySelector('#menu').onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()}})
const reset=document.querySelector('.reset')
const defaults=[]
for(const strip of document.querySelectorAll('.strip')){
const input=strip.querySelector('input'), mute=strip.querySelector('.mute')
const update=()=>{
strip.style.setProperty('--pos',input.value+'%')
strip.querySelector('output').textContent=input.value+'%'
input.setAttribute('aria-valuetext',input.value+'%')
}
const setMute=b=>{mute.setAttribute('aria-pressed',String(b));strip.classList.toggle('off',b)}
input.oninput=update
mute.onclick=()=>setMute(mute.getAttribute('aria-pressed')!=='true')
defaults.push(()=>{input.value=input.defaultValue;update();setMute(false)})
update()
}
if(reset)reset.onclick=()=>defaults.forEach(fn=>fn())
const buttons=Array.from(document.querySelectorAll('[data-show]'))
function pick(key){
for(const b of buttons){
const show=key===b.dataset.show
b.setAttribute('aria-pressed',String(show))
const panel=document.getElementById(b.getAttribute('aria-controls'))
panel.hidden=!show
if(!show)panel.querySelector('video')?.pause()
}
}
for(const button of buttons)button.onclick=()=>pick(button.dataset.show)
function demo(){
if(buttons.length&&location.hash==='#demo'){
pick('discord')
document.getElementById('showcase').scrollIntoView()
}
}
window.addEventListener('hashchange',demo)
demo()
const watch=document.querySelector('.watch')
if(watch)watch.onclick=()=>{
pick('discord')
document.getElementById('showcase').scrollIntoView()
document.querySelector('video').play().catch(()=>{})
}
const lang=document.querySelector('.lang')
if(location.hash&&['#access','#showcase','#demo','#storage','#phone'].includes(location.hash))lang.hash=location.hash
