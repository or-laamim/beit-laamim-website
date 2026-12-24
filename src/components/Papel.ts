

// El lomo separa dos espacios estables. Las cubiertas de los cuadernos
// dejan un espacio vacío para evitar que el libro cambie de tamaño.
export function sitio(hojas:number[],doble:boolean,rtl:boolean){
 if(!doble)return [hojas[0]]
 if(rtl)return [hojas[1],hojas[0]]
 return hojas[0]===1?[0,1]:[hojas[0],hojas[1]||0]
}
export function preparar(canvas:HTMLCanvasElement,slug:string,desde:number[],hasta:number[],derecha:boolean,paginas:Map<number,HTMLImageElement>){
 const spread=desde.length===2
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const ratio=Math.min(devicePixelRatio||1,2,1600/w,1580/h)
 const width=Math.round(w*ratio),height=Math.round(h*ratio)
 if(width!==canvas.width||height!==canvas.height){canvas.width=width;canvas.height=height}
 ctx.setTransform(width/w,0,0,height/h,0,0)
 const necesarias=Array.from(new Set([...desde,...hasta])).filter(Boolean)
 const disponibles=()=>necesarias.every(n=>paginas.get(n)?.naturalWidth)
 const pliegue=canvas.nextElementSibling as HTMLElement|null
 const lado=derecha?0:1
 const mitad=spread?w/2:w
 const origen=desde[spread?lado:0],fin=spread?hasta[1-lado]:0
 const pintar=(n:number,x:number)=>{
   const im=paginas.get(n)
   ctx.fillStyle=n?'#fffdf7':'#e8e0d1';ctx.fillRect(x,0,mitad,h)
   if(im?.naturalWidth)ctx.drawImage(im,x,0,mitad,h)
 }
 // En móvil solo pintamos una vez la página entrante. Los dos planos
 // permanecen quietos, el borde móvil descubre el siguiente texto.
 let copiada=false
 function recto(p:number){
   if(!copiada){pintar(hasta[0],0);copiada=true}
   const borde=derecha?p:1-p
   const oculta=(1-p)*100
   canvas.style.clipPath=derecha?'inset(0 '+oculta+'% 0 0)':'inset(0 0 0 '+oculta+'%)'
   if(pliegue){
     pliegue.style.opacity=String(Math.min(1,Math.sin(Math.PI*p)*3))
     pliegue.style.transform='translate3d('+(borde*w)+'px,0,0) scaleX('+((derecha?1:-1)*Math.sin(Math.PI*p))+')'
   }
 }
 function curva(p:number){
   if(!ctx)return
   // Integrar una hoja flexible por franjas. La pendiente cambia desde el lomo
   // hacia el borde. El reverso muestra la página siguiente sin reflejar texto.
   const bandas=Math.max(42,Math.min(96,Math.ceil(mitad/5)))
   const ancho=mitad/bandas
   const sentido=derecha?-1:1
   let x=mitad,z=0
   const arco=Math.sin(Math.PI*p)
   for(let j=0;j<bandas;j++){
     const u=(j+.5)/bandas
     const ang=p*Math.PI+(u-.5)*1.12*arco
     const cos=Math.cos(ang)
     const nx=x+sentido*ancho*cos
     const nz=z+Math.sin(ang)*ancho
     const k=1+z/(mitad*12)
     const nk=1+nz/(mitad*12)
     const a=mitad+(x-mitad)*k,b=mitad+(nx-mitad)*nk
     const reverso=cos<0,im=paginas.get(reverso?fin:origen)
     const sx=(derecha!==reverso)?bandas-j-1:j
     // Límites coincidentes en píxeles físicos evitan franjas y sombras superpuestas.
     const escala=canvas.width/w
     const bordeA=Math.round(a*escala)/escala,bordeB=Math.round(b*escala)/escala
     const left=Math.min(bordeA,bordeB),sw=Math.abs(bordeA-bordeB)
     const dy=h*(1-(k+nk)*.5)*.5
     if(!sw){x=nx;z=nz;continue}
     ctx.fillStyle='#faf6ed';ctx.fillRect(left,dy,sw,h-2*dy)
     if(im?.naturalWidth)ctx.drawImage(im,sx*im.naturalWidth/bandas,0,im.naturalWidth/bandas,im.naturalHeight,left,dy,sw,h-2*dy)
     const shade=arco*(.04+.19*(1-Math.abs(cos))+.09*(1-u))
     ctx.fillStyle='rgba(54,36,17,'+shade+')';ctx.fillRect(left,dy,sw,h-2*dy)
     x=nx;z=nz
   }
 }
 return (p:number)=>{
   // El lector conserva la página actual si la próxima imagen sigue en tránsito.
   if(!disponibles())return
   canvas.style.visibility='visible'
   if(!spread){recto(p);return}
   canvas.style.clipPath='none'
   hasta.forEach((n,i)=>pintar(spread&&i!==lado?desde[i]:n,i*mitad))
   const borde=spread?mitad+(derecha?-1:1)*mitad*Math.cos(p*Math.PI):mitad*(derecha?p:1-p)
   const sombra=ctx.createLinearGradient(borde-75,0,borde+75,0)
   sombra.addColorStop(0,'#25160100');sombra.addColorStop(.5,'rgba(37,22,1,'+Math.sin(Math.PI*p)*.37+')');sombra.addColorStop(1,'#25160100')
   ctx.fillStyle=sombra;ctx.fillRect(0,0,w,h)
   curva(p)
 }
}
