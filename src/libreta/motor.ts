/**
 * El cuaderno como objeto: se levanta de la mesa (cuadros renderizados), gira la tapa y pasa hojas
 * doblándolas de verdad. Adaptado de «Little Wins»; aquí vive dentro de una página que se desplaza,
 * así que todo se mide contra su escena y no contra la ventana.
 */
export type Lado=0|1
export type Estado='cerrado'|'moviendo'|'abierto'
export interface Situacion{estado:Estado;pliego:number;lado:Lado;una:boolean}
interface Opciones{
 escena:HTMLElement
 /** Donde descansa el cuaderno cerrado. */
 hueco:()=>HTMLElement|null
 margen:()=>{arriba:number;abajo:number}
 pagina:(pliego:number,lado:Lado)=>HTMLElement
 total:()=>number
 /** El pliego donde está el listón. */
 marcado:()=>number
 alPulsar:(objetivo:Element)=>void
 alCambiar:(s:Situacion)=>void
}
interface Caja{x:number;y:number;w:number;h:number}
interface Punto{x:number;y:number}
interface UV{u:number;v:number}
interface Alza{cx:number;cy:number;unit:number;stamp:[number,number][]}
interface Medidas{open:Record<'leftPage'|'rightPage'|'book',Caja>;cover:{closed:Caja;cx:number;cy:number;unit:number;stamp:[number,number][]};lift:Alza[]}

const RUTA='/libretas/',CUADROS=20
const limitar=(x:number,a=0,b=1)=>Math.max(a,Math.min(b,x))
const mezcla=(a:number,b:number,t:number)=>a+(b-a)*t
const suave=(t:number)=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2
const seno=(t:number)=>-(Math.cos(Math.PI*t)-1)/2
const quieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

let medidas:Promise<Medidas>|undefined
const cargarMedidas=()=>medidas??=fetch(RUTA+'medidas.json').then(r=>{if(!r.ok)throw new Error('medidas');return r.json()}).catch(e=>{medidas=undefined;throw e})
async function imagen(src:string){
 const im=new Image();im.draggable=false;im.alt=''
 await new Promise<void>((ok,mal)=>{im.onload=()=>ok();im.onerror=()=>mal(new Error('Falta '+src));im.src=src})
 await Promise.race([im.decode().catch(()=>undefined),new Promise(r=>setTimeout(r,400))])
 return im
}

const SW=500,SH=90
/** matrix3d que lleva una caja de SW×SH a cuatro puntos: así el nombre se inclina con la tapa. */
function cuadrilatero(p:number[][]){
 const s=[[0,0],[SW,0],[SW,SH],[0,SH]],M:number[][]=[]
 for(let i=0;i<4;i++){const [x,y]=s[i],[X,Y]=p[i];M.push([x,y,1,0,0,0,-x*X,-y*X,X],[0,0,0,x,y,1,-x*Y,-y*Y,Y])}
 for(let c=0;c<8;c++){
  let r=c
  for(let i=c+1;i<8;i++)if(Math.abs(M[i][c])>Math.abs(M[r][c]))r=i
  ;[M[c],M[r]]=[M[r],M[c]]
  for(let i=0;i<8;i++)if(i!==c){const k=M[i][c]/M[c][c];for(let j=c;j<9;j++)M[i][j]-=k*M[c][j]}
 }
 const h=M.map((f,i)=>f[8]/f[i])
 return `matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`
}

const PLANTILLA=`
<div class="lb-libro"><div class="lb-alza"></div></div>
<div class="lb-plano">
 <div class="lb-base"><div class="lb-hueco der"></div></div>
 <div class="lb-cola-lisa"></div><div class="lb-cola"></div>
 <div class="lb-liston-d"></div><div class="lb-cola-cerrada"></div>
 <div class="lb-tapa"><div class="lb-frente"><div class="lb-sello"></div></div><div class="lb-dorso"><div class="lb-hueco izq"></div></div></div>
 <div class="lb-taller"></div>
 <div class="lb-vuelo">
  <div class="v-actual"><div class="lb-papel"></div></div>
  <div class="v-liston"><div></div></div>
  <div class="v-sombra"><div></div></div>
  <div class="v-caida"><div class="v-solapa"><div class="lb-papel"></div></div></div>
  <div class="v-rizo"><div></div></div>
 </div>
 <div class="lb-tirar" aria-hidden="true"></div>
</div>`

export type Libro=ReturnType<typeof crearLibro>
export function crearLibro(o:Opciones){
 const raiz=o.escena,fin=new AbortController(),oye={signal:fin.signal}
 raiz.innerHTML=PLANTILLA
 const q=<T extends HTMLElement=HTMLElement>(s:string)=>raiz.querySelector(s) as T
 const el={libro:q('.lb-libro'),alza:q('.lb-alza'),plano:q('.lb-plano'),tapa:q('.lb-tapa'),colaCerrada:q('.lb-cola-cerrada'),
  taller:q('.lb-taller'),vuelo:q('.lb-vuelo'),actual:q('.v-actual'),actualP:q('.v-actual .lb-papel'),sombra:q('.v-sombra'),sombraG:q('.v-sombra>div'),
  liston:q('.v-liston'),listonG:q('.v-liston>div'),caida:q('.v-caida'),solapa:q('.v-solapa'),solapaP:q('.v-solapa .lb-papel'),rizo:q('.v-rizo'),rizoG:q('.v-rizo>div')}
 const huecos=[q('.lb-hueco.izq'),q('.lb-hueco.der')]
 const selloFrente=q('.lb-sello'),sello=document.createElement('div');sello.className='lb-sello'
 let meta:Medidas|undefined,cuadros:HTMLImageElement[]=[],alfa:Uint8ClampedArray|undefined
 let estado:Estado='cerrado',t=0,pan=1,panMeta:number|null=null,panVez=0,visto=-1,pliego=0,vivo=true
 let reposo={x:0,y:0,s:260},listo:()=>void
 const preparado=new Promise<void>(r=>listo=r)

 const una=()=>raiz.clientWidth<700
 const avisar=()=>{if(vivo)o.alCambiar({estado,pliego,lado:(panMeta??pan)>=.5?1:0,una:una()})}
 const poner=(e:Estado)=>{estado=e;raiz.dataset.estado=e;avisar()}

 /* ---------- tiempo ---------- */
 const animar=(ms:number,fn:(k:number)=>void)=>new Promise<void>(ok=>{
  if(quieto())ms=0
  const t0=performance.now()
  const paso=()=>{if(!vivo)return;const k=ms?limitar((performance.now()-t0)/ms):1;fn(k);if(k<1)requestAnimationFrame(paso);else ok()}
  paso()
 })

 /* ---------- medidas ---------- */
 function geometria(){
  const O=meta!.open,C=meta!.cover,w=raiz.clientWidth,h=raiz.clientHeight,{arriba,abajo}=o.margen(),alto=Math.max(200,h-arriba-abajo)
  const medio=(b:Caja)=>b.x+b.w/2
  let W=una()?Math.min(w*.95/O.rightPage.w,1.5*alto/.93):Math.min(1.5*alto/.93,w*.96/.74,1320)
  const H=W/1.5
  const oL=una()?w/2-mezcla(medio(O.leftPage),medio(O.rightPage),pan)*W:(w-W)/2
  const oT=arriba+(alto-.93*H)/2-.045*H
  const gx=O.leftPage.x+O.leftPage.w,dx=(gx-.007-C.closed.x)*W,desliz=w/2-(oL+dx+medio(C.closed)*W)
  const px=(b:Caja)=>({x:oL+b.x*W,y:oT+b.y*H,w:b.w*W,h:b.h*H})
  return {W,H,oL,oT,dx,desliz,libro:px(O.book)}
 }
 function medirReposo(){
  const h=o.hueco()?.getBoundingClientRect(),r=raiz.getBoundingClientRect()
  if(!h||!h.width)return
  const s=limitar(Math.min(h.width*1.12,h.height*1.1),150,620)
  reposo={s,x:h.left-r.left+(h.width-s)/2,y:h.top-r.top+(h.height-s)/2}
 }
 function pose(){
  const g=geometria(),L=meta!.lift,C=meta!.cover
  const p=t>=1?1:suave(limitar(t/.52)),f=t>=1?1:seno(limitar((t-.42)/.58))
  const i=Math.round(Math.min(1,p/.9)*(CUADROS-1))
  const s0=L[0].unit*reposo.s,s1=L[CUADROS-1].unit*g.W
  const c0={x:reposo.x+L[0].cx*reposo.s,y:reposo.y+L[0].cy*reposo.s},c1={x:g.oL+g.dx+C.cx*g.W+g.desliz,y:g.oT+C.cy*g.H}
  const arco=Math.sin(Math.PI*p)*.04*g.H,S=s0*Math.pow(s1/s0,p),s=S/L[i].unit
  const cx=mezcla(c0.x,c1.x,p)-g.desliz*f,cy=mezcla(c0.y,c1.y,p)-arco
  return {g,f,i,arco,s,x:cx-L[i].cx*s,y:cy-L[i].cy*s,plano:p>=1?1:limitar((p-.9)/.1)}
 }
 function dibujar(){
  if(!meta||!vivo)return
  const a=pose(),g=a.g
  if(a.i!==visto){if(visto>=0)cuadros[visto].style.visibility='hidden';cuadros[a.i].style.visibility='visible';visto=a.i}
  const s=el.libro.style
  s.left=a.x+'px';s.top=a.y+'px';s.width=s.height=a.s+'px';s.display=a.plano>=1?'none':''
  sello.style.transform=cuadrilatero(meta.lift[a.i].stamp.map(([x,y])=>[x*a.s,y*a.s]))
  selloFrente.style.transform=cuadrilatero(meta.cover.stamp.map(([x,y])=>[x*g.W,y*g.H]))
  const f=el.plano.style
  f.left=g.oL+'px';f.top=g.oT+'px';f.width=g.W+'px';f.height=g.H+'px'
  f.transform=t>=1?'none':`translate(${g.desliz*(1-a.f)}px,${-a.arco}px)`
  f.opacity=String(a.plano);f.visibility=a.plano>0?'visible':'hidden'
  f.setProperty('--dx',g.dx+'px');f.setProperty('--u',g.W/100+'px')
  f.setProperty('--cola',String(limitar((a.f-.5)/.4)))
  el.tapa.style.transform=`rotateY(${-180*a.f}deg)`
  el.tapa.style.setProperty('--luz',(1-Math.sin(Math.PI*a.f)*.3).toFixed(3))
  el.colaCerrada.style.opacity=String(1-limitar(a.f/.22))
 }

 /* ---------- arte y nombre ---------- */
 let pedido=0
 async function vestir(color:string){
  const vez=++pedido,b=RUTA+color+'/'
  const [m,,,,...cs]=await Promise.all([cargarMedidas(),imagen(b+'abierta.webp'),imagen(b+'tapa.webp'),imagen(b+'abierta-lisa.webp'),
   ...Array.from({length:CUADROS},(_,i)=>imagen(b+'alza-'+String(i).padStart(2,'0')+'.webp'))] as const) as unknown as [Medidas,unknown,unknown,unknown,...HTMLImageElement[]]
  if(!vivo||vez!==pedido)return
  meta=m;cuadros=cs;visto=-1
  el.alza.replaceChildren(...cs,sello);raiz.dataset.color=color
  const v=(k:string,x:string)=>raiz.style.setProperty(k,x),pc=(x:number)=>(x*100).toFixed(3)+'%',O=m.open,C=m.cover.closed
  v('--abierta',`url("${b}abierta.webp")`);v('--tapa',`url("${b}tapa.webp")`);v('--lisa',`url("${b}abierta-lisa.webp")`)
  const gx=O.leftPage.x+O.leftPage.w,pb=O.leftPage.y+O.leftPage.h
  v('--gx',pc(gx));v('--gx-r',pc(1-gx));v('--bb-r',pc(1-O.book.y-O.book.h));v('--pb',pc(pb));v('--pb-r',pc(1-pb));v('--cb',pc(C.y+C.h));v('--cb-r',pc(1-C.y-C.h))
  for(const [e,c] of [[huecos[0],O.leftPage],[huecos[1],O.rightPage],[el.taller,O.rightPage]] as const)Object.assign(e.style,{left:pc(c.x),top:pc(c.y),width:pc(c.w),height:pc(c.h)})
  const c=document.createElement('canvas');c.width=c.height=125
  const k=c.getContext('2d',{willReadFrequently:true})!;k.drawImage(cs[0],0,0,125,125);alfa=k.getImageData(0,0,125,125).data
  medirReposo();dibujar();raiz.dataset.listo='';listo()
 }
 function nombrar(nombre:string){
  for(const e of [sello,selloFrente]){e.textContent=nombre;e.style.fontSize='64px';const w=e.scrollWidth;if(w>SW)e.style.fontSize=Math.floor(64*SW/w)+'px'}
 }

 /* ---------- páginas ---------- */
 const hechas=new Map<string,HTMLElement>()
 function hoja(n:number,lado:Lado){
  const k=n+':'+lado;let e=hechas.get(k)
  if(!e){e=o.pagina(n,lado);hechas.set(k,e);el.taller.append(e)}
  return e
 }
 const guardar=(e?:Element|null)=>{if(e)el.taller.append(e)}
 function ordenar(){
  const quedan=new Set<string>()
  for(let n=pliego-1;n<=pliego+1;n++)if(n>=0&&n<o.total())for(const l of [0,1] as Lado[]){quedan.add(n+':'+l);hoja(n,l)}
  for(const [k,e] of hechas)if(!quedan.has(k)){e.remove();hechas.delete(k)}
  el.plano.classList.toggle('marcado',pliego===o.marcado())
 }
 function mostrar(n=pliego){
  pliego=limitar(n,0,o.total()-1)
  for(const l of [0,1] as Lado[]){const viejo=huecos[l].firstElementChild,e=hoja(pliego,l);if(viejo!==e){huecos[l].replaceChildren(e);guardar(viejo)}}
  ordenar();avisar()
 }
 /** El contenido cambió: se rehacen las hojas, sin interrumpir la que esté en el aire. */
 function rehacer(n?:number){enCalma(()=>{for(const e of hechas.values())e.remove();hechas.clear();huecos.forEach(h=>h.replaceChildren());mostrar(n??pliego)})}

 /* ---------- abrir y cerrar ---------- */
 async function correr(a:number,ms:number){
  const de=t;poner('moviendo');el.libro.classList.add('ocupado')
  await animar(ms,k=>{t=mezcla(de,a,k);dibujar()});t=a
 }
 async function abrir(){
  await preparado
  if(estado!=='cerrado'||!vivo)return
  medirReposo();await correr(1,1100);poner('abierto');dibujar()
 }
 async function cerrar(){
  if(estado!=='abierto')return
  await enPaz()
  if(estado!=='abierto')return
  medirReposo();await correr(0,900);poner('cerrado');el.libro.classList.remove('ocupado');dibujar()
 }

 /* ---------- una hoja a la vez en el teléfono ---------- */
 function correrA(v:number,ms=420){
  const de=pan,id=++panVez;panMeta=v;avisar()
  if(!una()||de===v){pan=v;dibujar();return Promise.resolve()}
  return animar(ms,k=>{if(id===panVez){pan=mezcla(de,v,suave(k));dibujar()}})
 }
 function pasar(dir:1|-1){
  if(estado!=='abierto')return
  if(!una())return voltear(dir)
  const enDer=(panMeta??pan)>=.5
  if(dir>0){if(!enDer)void correrA(1);else if(pliego+1<o.total()){voltear(1);void correrA(0,620)}}
  else if(enDer)void correrA(0)
  else if(pliego>0){voltear(-1);void correrA(1,620)}
  else void cerrar()
 }
 async function irA(n:number,lado:Lado){
  await preparado
  if(estado!=='abierto'){pan=panMeta=lado;mostrar(n);return}
  await Promise.all([voltearA(n),correrA(lado,620)])
 }

 /* ---------- la hoja en el aire ----------
  u va del lomo hacia el borde que se voltea; v baja por la página. El punto tomado empieza en C y ahora
  está en P: el doblez es la mediatriz de CP y lo que queda del lado de C ya se dobló. */
 interface M{W:number;H:number;L:Caja;R:Caja;sx:number;y0:number;w:number;h:number;oL:number;oT:number;u:number}
 interface Vuelo{dir:1|-1;lado:Lado;sig:number;m:M;gy:number;modo:'libre'|'mano'|'asoma';C:UV;P:UV;V:UV;meta:UV;alza:number;prisa:number;pasa:boolean;
  muestras:{t:number;u:number;v:number}[];antes:number;actual:Element|null;debajo:Element;solapa:Element;liston:'sale'|'llega'|null;agarre?:{x:number;y:number;P0:UV;g:number}}
 let V:Vuelo|null=null,asomaNo=false
 const cola:(1|-1)[]=[],calma:(()=>void)[]=[]
 function metrica():M{
  const g=geometria(),O=meta!.open,px=(b:Caja)=>({x:b.x*g.W,y:b.y*g.H,w:b.w*g.W,h:b.h*g.H}),R=px(O.rightPage),L=px(O.leftPage)
  return {W:g.W,H:g.H,L,R,sx:R.x,y0:R.y,w:R.w,h:R.h,oL:g.oL,oT:g.oT,u:g.W/100}
 }
 const local=(e:{clientX:number;clientY:number},m:M):Punto=>{const r=raiz.getBoundingClientRect();return {x:e.clientX-r.left-m.oL,y:e.clientY-r.top-m.oT}}
 function contorno(m:M,dir:number){
  const r=m.u*2.2,X=(u:number)=>m.sx+dir*u,p:number[][]=[[X(0),m.y0]]
  for(let i=0;i<=6;i++){const a=Math.PI/2*i/6;p.push([X(m.w-r+r*Math.sin(a)),m.y0+r-r*Math.cos(a)])}
  for(let i=0;i<=6;i++){const a=Math.PI/2*i/6;p.push([X(m.w-r+r*Math.cos(a)),m.y0+m.h-r+r*Math.sin(a)])}
  p.push([X(0),m.y0+m.h]);return p
 }
 function recortar(poli:number[][],n:Punto,c:Punto,s:number){
  const out:number[][]=[],f=(a:number[])=>s*((a[0]-c.x)*n.x+(a[1]-c.y)*n.y)
  for(let i=0;i<poli.length;i++){
   const a=poli[i],b=poli[(i+1)%poli.length],fa=f(a),fb=f(b)
   if(fa>=0)out.push(a)
   if((fa>=0)!==(fb>=0)){const k=fa/(fa-fb);out.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}
  }
  return out
 }
 const NADA='polygon(0 0,0 0,0 0)'
 const css=(p:number[][])=>p.length<3?NADA:'polygon('+p.map(a=>a[0].toFixed(2)+'px '+a[1].toFixed(2)+'px').join(',')+')'
 function encajar(e:HTMLElement,b:Caja,lado:Lado,m:M){
  Object.assign(e.style,{left:b.x+'px',top:b.y+'px',width:b.w+'px',height:b.h+'px',backgroundSize:`${m.W}px ${m.H}px`,backgroundPosition:`${-b.x}px ${-b.y}px`})
  e.classList.toggle('der',lado===1);e.classList.toggle('izq',lado===0)
 }
 function pintarVuelo(){
  const {m,dir,C,P,liston}=V!
  const c={x:m.sx+dir*C.u,y:m.y0+C.v},p={x:m.sx+dir*P.u,y:m.y0+P.v},dx=p.x-c.x,dy=p.y-c.y,d=Math.hypot(dx,dy),doblada=d>.75
  const av=limitar((m.w-P.u)/(2*m.w))
  if(liston&&!doblada)el.liston.style.clipPath=liston==='sale'?'none':NADA
  el.sombra.style.display=el.caida.style.display=el.rizo.style.display=doblada?'':'none'
  if(!doblada){el.actual.style.clipPath='none';return}
  const n={x:dx/d,y:dy/d},c2={x:(c.x+p.x)/2,y:(c.y+p.y)/2},poli=contorno(m,dir)
  const queda=recortar(poli,n,c2,1),va=recortar(poli,n,c2,-1),mn=c2.x*n.x+c2.y*n.y
  const cae=va.map(a=>{const k=2*(a[0]*n.x+a[1]*n.y-mn);return [a[0]-k*n.x,a[1]-k*n.y]})
  el.actual.style.clipPath=css(queda);el.sombra.style.clipPath=css(va)
  el.solapa.style.clipPath=css(va.map(a=>[2*m.sx-a[0],a[1]]))
  const a=1-2*n.x*n.x,b=2*n.x*n.y,e=1-2*n.y*n.y
  el.solapa.style.transform=`matrix(${-a},${b},${-b},${e},${a*2*m.sx+2*mn*n.x},${-b*2*m.sx+2*mn*n.y})`
  el.rizo.style.clipPath=css(cae)
  if(liston)el.liston.style.clipPath=liston==='sale'?css(queda):css(cae)
  if(liston==='llega'){const k=limitar((av-.86)/.14);el.liston.style.opacity=(k*k*(3-2*k)).toFixed(3)}
  const k=limitar(d/(.16*m.w))*limitar((1-av)/.1)
  let fondo=1;for(const a of cae)fondo=Math.max(fondo,(a[0]-c2.x)*n.x+(a[1]-c2.y)*n.y)
  const ang=Math.atan2(n.y,n.x),largo=2*(m.w+m.h)
  const tira=(x:HTMLElement,w:number,r:number)=>Object.assign(x.style,{left:c2.x+'px',top:c2.y-largo/2+'px',width:w+'px',height:largo+'px',transform:`rotate(${r}rad)`})
  tira(el.rizoG,fondo,ang);tira(el.sombraG,Math.min(.42*m.w,.32*d+.03*m.w),ang+Math.PI)
  el.rizo.style.opacity=el.sombra.style.opacity=String(k)
  const u=m.u,aire=k*(.55+.45*Math.sin(Math.PI*av))
  el.caida.style.filter=`drop-shadow(${(n.x*.7*u*aire).toFixed(2)}px ${((.35+n.y*.3)*u*aire).toFixed(2)}px ${((.3+2.3*aire)*u).toFixed(2)}px rgba(40,28,14,${(.42*aire).toFixed(3)}))`
 }
 function empezar(dir:1|-1,gy:number,modo:Vuelo['modo'],a?:number){
  if(V||estado!=='abierto')return null
  const sig=a??pliego+dir
  if(sig<0||sig>=o.total())return null
  const m=metrica(),lado:Lado=dir>0?1:0,otro:Lado=dir>0?0:1
  const actual=huecos[lado].firstElementChild,debajo=hoja(sig,lado),solapa=hoja(sig,otro)
  V={dir,lado,sig,m,gy,modo,C:{u:m.w,v:gy},P:{u:m.w,v:gy},V:{u:0,v:0},meta:{u:m.w,v:gy},alza:.05*m.h,prisa:1,pasa:false,muestras:[],antes:performance.now(),
   actual,debajo,solapa,liston:pliego===o.marcado()?'sale':sig===o.marcado()?'llega':null}
  encajar(el.actualP,lado?m.R:m.L,lado,m);if(actual)el.actualP.replaceChildren(actual)
  huecos[lado].replaceChildren(debajo)
  encajar(el.solapaP,lado?m.L:m.R,otro,m);el.solapaP.replaceChildren(solapa)
  el.vuelo.classList.add('on');el.plano.classList.add('vuela-'+(lado?'d':'i'))
  el.liston.style.display=V.liston?'block':'';el.liston.style.opacity=''
  if(V.liston){
   const sale=V.liston==='sale',mio=sale?lado:otro
   el.listonG.className=mio?'der':'izq';el.liston.style.zIndex=sale?'1':'4';el.plano.dataset.liston=mio?'i':'d'
  }
  pintarVuelo();requestAnimationFrame(latir);return V
 }
 function terminar(pasa:boolean){
  const {lado,sig,solapa,actual,debajo}=V!,otro=1-lado
  if(pasa){const viejo=huecos[otro].firstElementChild;huecos[otro].replaceChildren(solapa);guardar(viejo);guardar(actual);pliego=sig}
  else{if(actual)huecos[lado].replaceChildren(actual);guardar(debajo);guardar(solapa)}
  el.vuelo.classList.remove('on');el.plano.classList.remove('vuela-d','vuela-i');delete el.plano.dataset.liston;el.liston.style.display=''
  V=null;ordenar();avisar()
  if(cola.length){voltear(cola.shift()!);if(V&&cola.length)(V as Vuelo).prisa=4;return}
  while(calma.length&&!V)calma.shift()!()
 }
 function sujetar(){ // el papel no se estira
  const {C,P,V:v,m}=V!
  for(const [av,r] of [[0,Math.hypot(C.u,C.v)],[m.h,Math.hypot(C.u,m.h-C.v)]]){
   const du=P.u,dv=P.v-av,l=Math.hypot(du,dv);if(l<=r)continue
   const nu=du/l,nv=dv/l;P.u=nu*r;P.v=av+nv*r
   const f=v.u*nu+v.v*nv;if(f>0){v.u-=1.15*f*nu;v.v-=1.15*f*nv}
  }
 }
 function mover(dt:number){
  const T=V!,{m,P,V:v}=T,libre=T.modo==='libre',k=libre?105*T.prisa:620,z=libre?.82:.86,c=2*z*Math.sqrt(k)
  const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n,s=T.gy>m.h/2?-1:1
  for(let i=0;i<n;i++){
   let {u,v:w}=T.meta
   if(libre){u=T.pasa?-m.w:m.w;w=T.gy+s*Math.sin(Math.PI*limitar((m.w-P.u)/(2*m.w)))*T.alza}
   v.u+=(k*(u-P.u)-c*v.u)*h;v.v+=(k*(w-P.v)-c*v.v)*h;P.u+=v.u*h;P.v+=v.v*h;sujetar()
  }
  return libre&&Math.hypot(P.u-(T.pasa?-m.w:m.w),P.v-T.gy)<1&&Math.hypot(v.u,v.v)<25
 }
 function latir(ahora:number){
  if(!V||!vivo)return
  const dt=limitar((ahora-V.antes)/1000,0,.1);V.antes=ahora
  if(mover(dt)){terminar(V.pasa);return}
  pintarVuelo();requestAnimationFrame(latir)
 }
 function soltar(vu=0,vv=0){
  if(!V)return
  const tope=9*V.m.w,s=Math.hypot(vu,vv);if(s>tope){vu*=tope/s;vv*=tope/s}
  V.modo='libre';V.alza=.05*V.m.h;V.pasa=V.P.u+vu*.16<0
  if(s>0)V.V={u:vu,v:vv}
 }
 const lanzar=(x:Vuelo)=>{x.modo='libre';x.pasa=true;x.V.u=-2.2*x.m.w;x.alza=.2*x.m.h}
 function voltear(dir:1|-1){
  if(estado!=='abierto')return
  if(quieto()){if(!V)mostrar(pliego+dir);return}
  if(V?.modo==='asoma'){if(V.dir!==dir){if(cola.length<3)cola.push(dir);bajar()}else lanzar(V);return}
  if(V){if(V.modo==='libre'&&cola.length<3){cola.push(dir);V.prisa=4}return}
  const x=empezar(dir,metrica().h,'libre');if(x)lanzar(x)
 }
 function bajar(){
  if(!V)return
  if(V.modo==='asoma'){V.modo='libre';V.pasa=false;asomaNo=true}else if(V.modo!=='libre')soltar()
  V.prisa=4
 }
 const voltearA=(n:number)=>new Promise<void>(ok=>enCalma(()=>{
  n=limitar(n,0,o.total()-1)
  if(n===pliego||estado!=='abierto')return ok()
  if(quieto()){mostrar(n);return ok()}
  const x=empezar(n>pliego?1:-1,metrica().h,'libre',n);if(!x)return ok()
  lanzar(x);calma.push(ok)
 }))
 function enCalma(fn:()=>void){if(!V)return fn();calma.push(fn);if(V.modo==='asoma')bajar()}
 const enPaz=()=>new Promise<void>(ok=>{if(!V)return ok();cola.length=0;calma.push(ok);bajar()})

 /* ---------- dedo, ratón y teclado ---------- */
 interface Toque{x:number;y:number;lado:Lado;q:Punto;en:Element;arrastra:boolean;esquina:boolean}
 let toque:Toque|null=null
 const esquina=(m:M,l:Lado)=>({x:m.sx+(l?m.w:-m.w),y:m.y0+m.h})
 const dentro=(p:Punto,m:M)=>Math.abs(p.x-m.sx)<=m.w&&p.y>=m.y0&&p.y<=m.y0+m.h
 function tomar(e:{clientX:number;clientY:number},m:M){
  const p=local(e,m),x=V!
  x.modo='mano';x.prisa=1;x.agarre={x:e.clientX,y:e.clientY,P0:{...x.P},g:m.w/Math.max(Math.abs(p.x-m.sx),.4*m.w)};x.meta={...x.P};x.muestras=[]
 }
 el.plano.addEventListener('pointerdown',e=>{
  if(estado!=='abierto'||e.button!==0)return
  const m=metrica(),p=local(e,m);if(!dentro(p,m)&&!V)return
  toque={x:e.clientX,y:e.clientY,lado:p.x>=m.sx?1:0,q:p,en:e.target as Element,arrastra:false,esquina:V?.modo==='asoma'}
  try{el.plano.setPointerCapture(e.pointerId)}catch{/* sin captura también funciona */}
  if(V?.modo==='libre'&&!una()){cola.length=0;tomar(e,m);toque.arrastra=true}
 },oye)
 el.plano.addEventListener('pointermove',e=>{
  if(estado!=='abierto')return
  if(!toque){if(!una()&&e.pointerType==='mouse'&&!quieto())asomar(e);return}
  if(una()||quieto())return
  if(!toque.arrastra){
   const dx=Math.abs(e.clientX-toque.x),dy=Math.abs(e.clientY-toque.y)
   if(Math.hypot(dx,dy)<(e.pointerType==='mouse'?6:12))return
   const m=metrica(),desde={clientX:toque.x,clientY:toque.y}
   if(V?.modo==='asoma')tomar(desde,m)
   else if(!V){
    const v=toque.q.y-m.y0,gy=v>.72*m.h?m.h:v<.2*m.h?0:v
    if(!empezar(toque.lado?1:-1,gy,'mano')){toque=null;return}
    tomar(desde,m)
   }else return
   toque.arrastra=true
  }
  if(V?.modo!=='mano')return
  const g=V.agarre!,ahora=performance.now()
  V.meta={u:g.P0.u+V.dir*(e.clientX-g.x)*g.g,v:g.P0.v+(e.clientY-g.y)}
  V.muestras.push({t:ahora,...V.meta});while(V.muestras.length>2&&ahora-V.muestras[0].t>80)V.muestras.shift()
 },oye)
 function alzar(e:PointerEvent){
  if(!toque)return
  const p=toque;toque=null
  if(p.arrastra){
   if(V?.modo!=='mano')return
   const s=V.muestras,ahora=performance.now();let vu=0,vv=0
   if(e.type==='pointerup'&&s.length>1&&ahora-s[s.length-1].t<60){const a=s[0],b=s[s.length-1],dt=(b.t-a.t)/1000;if(dt>.008){vu=(b.u-a.u)/dt;vv=(b.v-a.v)/dt}}
   soltar(vu,vv);return
  }
  if(e.type!=='pointerup')return
  const m=metrica(),c=esquina(m,p.lado),dx=e.clientX-p.x,dy=e.clientY-p.y,cerca=Math.hypot(p.q.x-c.x,p.q.y-c.y)<.06*m.W
  if(una()||quieto()){
   if(Math.abs(dx)>30&&Math.abs(dx)>1.2*Math.abs(dy))return pasar(dx<0?1:-1)
   if(Math.hypot(dx,dy)>10)return
   if(cerca)return pasar(p.lado?1:-1)
  }else if(p.esquina||cerca)return voltear(p.lado?1:-1)
  o.alPulsar(p.en)
 }
 el.plano.addEventListener('pointerup',alzar,oye);el.plano.addEventListener('pointercancel',alzar,oye)
 // Con teclado, un botón de la página produce un clic sin puntero.
 el.plano.addEventListener('click',e=>{if(e.detail===0&&estado==='abierto')o.alPulsar(e.target as Element)},oye)
 function asomar(e:PointerEvent){
  const m=metrica(),p=local(e,m),zona=.06*m.W,cerca=([0,1] as Lado[]).map(l=>{const c=esquina(m,l);return Math.hypot(p.x-c.x,p.y-c.y)})
  if(asomaNo&&cerca.every(x=>x>zona*1.3))asomaNo=false
  if(V?.modo==='asoma'){
   if(cerca[V.lado]>zona*1.25||!dentro(p,m)){V.modo='libre';V.pasa=false;return}
   V.meta={u:Math.min(m.w-1,V.dir*(p.x-m.sx)),v:Math.min(m.h-1,p.y-m.y0)};return
  }
  if(V||asomaNo||e.buttons)return
  for(const l of [1,0] as Lado[])if(cerca[l]<zona&&dentro(p,m)){
   const x=empezar(l?1:-1,m.h,'asoma');if(x)x.meta={u:Math.min(m.w-1,x.dir*(p.x-m.sx)),v:Math.min(m.h-1,p.y-m.y0)};return
  }
 }
 el.plano.addEventListener('pointerleave',()=>{if(V?.modo==='asoma'){V.modo='libre';V.pasa=false}},oye)
 // Dos dedos en horizontal pasan hoja; en vertical la página del sitio se desplaza como siempre.
 let ruedaHasta=0,rueda=0
 el.plano.addEventListener('wheel',e=>{
  if(estado!=='abierto'||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return
  e.preventDefault();const ahora=performance.now()
  if(ahora<ruedaHasta){ruedaHasta=Math.max(ruedaHasta,ahora+120);return}
  rueda+=e.deltaX;if(Math.abs(rueda)>40){pasar(rueda>0?1:-1);rueda=0;ruedaHasta=ahora+450}
 },{passive:false,signal:fin.signal})
 addEventListener('keydown',e=>{
  if(estado!=='abierto'||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')||(e.target as Element).closest?.('input,textarea,select,[contenteditable],[role=tablist],audio'))return
  const r=raiz.getBoundingClientRect();if(r.bottom<innerHeight*.3)return
  if(e.key==='ArrowRight'){e.preventDefault();pasar(1)}
  else if(e.key==='ArrowLeft'){e.preventDefault();pasar(-1)}
  else if(e.key==='Escape')void cerrar()
 },oye)
 q('.lb-tirar').addEventListener('click',()=>{if(estado==='abierto')void irA(o.marcado(),1)},oye)

 /** ¿El punto cae sobre el cuaderno cerrado (y no sobre su sombra)? */
 function sobre(x:number,y:number){
  if(!alfa||estado!=='cerrado')return false
  const r=el.libro.getBoundingClientRect(),u=Math.floor((x-r.left)/r.width*125),v=Math.floor((y-r.top)/r.height*125)
  return u>=0&&v>=0&&u<125&&v<125&&alfa[(v*125+u)*4+3]>150
 }
 raiz.addEventListener('pointermove',e=>el.libro.classList.toggle('encima',e.pointerType==='mouse'&&sobre(e.clientX,e.clientY)),oye)
 raiz.addEventListener('pointerleave',()=>el.libro.classList.remove('encima'),oye)
 raiz.addEventListener('click',e=>{if(sobre(e.clientX,e.clientY))void abrir()},oye)

 const mirar=new ResizeObserver(()=>{if(!meta||!vivo)return;if(V)void enPaz();medirReposo();dibujar();avisar()})
 mirar.observe(raiz)
 raiz.dataset.estado=estado

 return {
  vestir,nombrar,abrir,cerrar,pasar,irA,rehacer,
  /** La nota recién escrita se asienta en su lugar. */
  asentar(nota:string){
   if(quieto())return
   for(const h of huecos)for(const e of h.querySelectorAll('[data-nota="'+CSS.escape(nota)+'"]'))
    e.animate([{opacity:0,transform:'translateY(-14px) rotate(-1.2deg)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.16,1,.3,1)'})
  },
  destruir(){vivo=false;fin.abort();mirar.disconnect();raiz.replaceChildren()},
 }
}
