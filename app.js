const copy=document.querySelector('.copy')
if(copy) copy.onclick=async()=>{
 const prose=document.querySelector('.prose'),label=copy.querySelector('span')
 try{
  await navigator.clipboard.writeText(prose.dataset.text)
  label.textContent='已复制'
 }catch{
  getSelection().selectAllChildren(prose)
  label.textContent='请手动复制'
 }
 clearTimeout(copy.timer)
 copy.timer=setTimeout(()=>label.textContent='复制',2000)
}
const tau=Math.PI*2,{sin,cos}=Math
for(const canvas of document.querySelectorAll('[data-shape]')){
 const c=canvas.getContext('2d')
 c.translate(90,72)
 c.strokeStyle='#fffc'
 c.lineWidth=1.35
 const oval=(x,y,w,h,a)=>c.ellipse(x,y,w,h,a,0,tau)
 for(let j=0;j<20;j++){
  const t=j/19,u=t*2-1
  c.save()
  c.beginPath()
  switch(canvas.dataset.shape){
   case 'bloom':oval(30*cos(t*tau),30*sin(t*tau),33,13,t*tau);break
   case 'frames':
    c.transform(1,-.24,0,1,u*34,u*18)
    c.rect(-31,-31,62,62)
    break
   case 'orbit':
    if(j<15)oval(0,0,70,9+j*1.15,-.5)
    else oval(0,0,38,38-j%5*7,1.07)
    break
   case 'wave':
    for(let x=-74;x<=74;x++)c.lineTo(x,46*sin(x*.053+t*4)+u*12)
    break
   case 'rings':
    for(let k=0;k<=180;k++){
     const a=k*tau/180,r=(9+t*50)*(1+.07*cos(5*a+t*3)+.06*sin(3*a+t))
     c.lineTo(r*cos(a)+u*7,r*sin(a))
    }
    break
   case 'fan':
    c.translate(0,48)
    c.rotate(u*.99)
    c.moveTo(0,0);c.lineTo(-9,-99);c.lineTo(9,-99);c.closePath()
    break
   default:
    c.rotate(-.45)
    if(j<11)oval(0,0,60*Math.cos(j*Math.PI/22),60,0)
    else oval(0,(j-15)*12,Math.sqrt(3600-((j-15)*12)**2),10,0)
  }
  c.stroke()
  c.restore()
 }
}
if(document.querySelector('#art')){
const canvas=document.querySelector('#art'),ctx=canvas.getContext('2d')
let state=72
const rand=()=> (state=state*16807%2147483647)/2147483647
function layer(){
 const l=document.createElement('canvas')
 l.width=1400;l.height=1000
 const c=l.getContext('2d')
 c.scale(2,2)
 c.strokeStyle=c.fillStyle='#fff'
 return c
}
const flower=layer(),wind=layer()
function hair(c,x,y,angle,r,w,a){
 c.globalAlpha=a
 c.lineWidth=w
 c.beginPath()
 c.moveTo(x,y)
 c.lineTo(x+cos(angle)*r,y+sin(angle)*r)
 c.stroke()
}
function tuft(c,x,y,angle,r,a){
 for(let j=0;j<44;j++){
  const t=angle+(rand()-.5)*2.65
  const l=r*(.45+rand()*.65)
  hair(c,x,y,t,l,.46,a*(.25+rand()*.7))
  c.fillRect(x+cos(t)*l,y+sin(t)*l,1.25,1.25)
 }
 c.globalAlpha=a
 c.fillRect(x-1,y-1,2,2)
}
const cx=308,cy=229
for(let j=0;j<46;j++){
 flower.beginPath()
 flower.globalAlpha=rand()*.12
 flower.moveTo(cx+rand()*5,cy)
 flower.quadraticCurveTo(307,380,188+rand()*13,520)
 flower.stroke()
}
for(let j=0;j<850;j++){
 const t=j*2.39996,z=rand()*2-1,k=Math.sqrt(1-z*z)
 if(cos(t)>.55&&sin(t)<.35&&rand()<.73)continue
 const r=(126+rand()*33)*k,a=.2+rand()*.75
 const x=cx+r*cos(t),y=cy+r*sin(t)
 hair(flower,cx,cy,t,r,.55,a*.52)
 hair(flower,cx+cos(t)*10,cy+sin(t)*10,t,rand()*21,.96,a*.77)
 tuft(flower,x,y,t,12+rand()*18,a)
}
for(let j=0;j<19;j++){
 const x=438+rand()*227,y=44+rand()*268,t=-1.55+rand()*1.7,r=18+rand()*38
 const a=.35+rand()*.63
 tuft(wind,x,y,t,r*.47,a)
 hair(wind,x,y,t,-r,.72,a)
 hair(wind,x-r*cos(t),y-r*sin(t),t,-8,2,a)
}
for(let j=0;j<1250;j++){
 wind.globalAlpha=rand()*.65
 const size=rand()*1.9
 wind.fillRect(rand()*700,rand()*500,size,size)
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let target=0,offset=0,frame
canvas.onpointermove=e=>target=(e.offsetX/canvas.clientWidth-.5)*30
canvas.onpointerleave=()=>target=0
function paint(time=0){
 const w=canvas.width,h=canvas.height,s=Math.min(w/700,h/500)
 ctx.setTransform(s,0,0,s,(w-s*700)/2,(h-s*500)/2)
 ctx.clearRect(-700,-500,2100,1500)
 const wave=reduced.matches?0:sin(time*.00067)
 offset+=(target-offset)*.05
 ctx.drawImage(flower.canvas,offset*.28+wave*2,0,700,500)
 ctx.drawImage(wind.canvas,offset+wave*13,-wave*7,700,500)
 if(!reduced.matches)frame=requestAnimationFrame(paint)
}
function resize(){
 cancelAnimationFrame(frame)
 canvas.width=canvas.clientWidth*2
 canvas.height=canvas.clientHeight*2
 paint()
}
new ResizeObserver(resize).observe(canvas)
reduced.onchange=resize
}
const dismiss=document.querySelector('.dismiss')
if(dismiss) document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&!event.defaultPrevented) dismiss.click()
})

const themeButton=document.querySelector('.theme')
const root=document.documentElement
function setTheme(value){
 const dark=value==='dark'
 root.dataset.theme=dark?'dark':'light'
 themeButton.title=dark?'切换到浅色主题':'切换到深色主题'
 themeButton.setAttribute('aria-label',themeButton.title)
}
setTheme(root.dataset.theme)
themeButton.onclick=()=>{
 setTheme(root.dataset.theme==='dark'?'light':'dark')
 try{localStorage.setItem('seedbed-theme',root.dataset.theme)}catch{}
}
window.addEventListener('storage',event=>{
 if(event.key==='seedbed-theme'||event.key===null)setTheme(event.newValue)
})
window.addEventListener('pageshow',event=>{
 if(event.persisted)try{setTheme(localStorage.getItem('seedbed-theme'))}catch{}
})
