import {FILAS,RENGLON,type Bloque,type Estilo,type Letra,type Medir,type Pagina} from '../utils/libreta'
import {verFoto} from '../utils/fotosLibreta'

/** Letra de cada estilo: familia y tamaño en «u». El CSS y la medición usan estos mismos valores. */
const HE='"Noto Serif Hebrew Variable"'
const SERIF=`"Cormorant Garamond Variable",${HE},serif`
export const TIPOS:Record<Letra,{familia:string;tam:number;peso:number}>={
 mano:{familia:`"Mansalva",${HE},cursive`,tam:1.78,peso:400},
 editorial:{familia:SERIF,tam:2.12,peso:500},
 clara:{familia:`"Inter Variable",${HE},sans-serif`,tam:1.55,peso:400},
}
const CITA={familia:SERIF,tam:1.95,peso:500}
/** Espera las letras antes de medir; sin red usa las del sistema. */
export const letrasListas=()=>Promise.race([Promise.all([...Object.values(TIPOS),CITA].flatMap(l=>[document.fonts.load(`${l.peso} 20px ${l.familia}`,'añ'),document.fonts.load(`${l.peso} 20px ${l.familia}`,'אבּ')]).concat(document.fonts.load(`italic 500 20px ${SERIF}`,'añ'))).catch(()=>undefined),new Promise(r=>setTimeout(r,2500))])
export function crearMedidor(letra:Letra):Medir{
 const g=document.createElement('canvas').getContext('2d')!,K=40,f=TIPOS[letra],memoria=new Map<string,number>()
 const fuentes:Record<Estilo,string>={texto:`${f.peso} ${f.tam*K}px ${f.familia}`,cita:`italic ${CITA.peso} ${CITA.tam*K}px ${CITA.familia}`}
 let puesta=''
 return (t,estilo)=>{
  const k=estilo+t;let v=memoria.get(k)
  if(v===undefined){if(puesta!==estilo){g.font=fuentes[estilo];puesta=estilo}v=g.measureText(t).width/K*1.012;if(memoria.size<20000)memoria.set(k,v)}
  return v
 }
}

const nodo=<K extends keyof HTMLElementTagNameMap>(t:K,c:string,texto?:string)=>{const e=document.createElement(t);e.className=c;if(texto!=null)e.textContent=texto;return e}
const boton=(c:string,accion:string,texto?:string)=>{const b=nodo('button',c,texto);b.type='button';b.dataset.accion=accion;return b}

function bloque(b:Bloque,i:number,nueva:boolean){
 let e:HTMLElement
 if(b.tipo==='mes')e=nodo('div','h-mes',b.texto)
 else if(b.tipo==='fecha'){e=boton('h-fecha','abrir');e.append(nodo('b','',b.texto),nodo('span','',b.hebrea));e.title='Abrir esta nota'}
 else if(b.tipo==='origen'){e=boton('h-origen','ir',b.texto);e.title='Ir al pasaje'}
 else if(b.tipo==='texto'||b.tipo==='cita'){
  e=nodo('div','h-'+b.tipo+(b.inicio?' inicio':''))
  if(b.tipo==='cita'&&b.inicio)e.append(nodo('i','lb-cinta'))
  for(const r of b.renglones){const l=nodo('div','lb-renglon',r.t||'\u00a0');if(r.rtl){l.dir='rtl';l.lang='he'}e.append(l)}
 }else if(b.tipo==='foto'){
  e=nodo('div','h-foto');const marco=boton('marco','abrir'),im=nodo('img','');marco.setAttribute('aria-label','Abrir la nota de esta foto')
  im.alt='';im.draggable=false;im.style.width=`calc(var(--u)*${b.ancho.toFixed(2)})`;im.style.aspectRatio=b.foto.w+'/'+b.foto.h
  marco.style.rotate=(i%2?.9:-1.1)+'deg';marco.append(nodo('i','lb-cinta'),im);e.append(marco)
  void verFoto(b.foto.id).then(u=>{if(u)im.src=u;else{im.remove();const p=nodo('span','lb-ausente','Esta foto está guardada en otro dispositivo.');p.style.width=`calc(var(--u)*${b.ancho.toFixed(2)})`;p.style.aspectRatio=b.foto.w+'/'+b.foto.h;marco.append(p)}})
 }else if(b.tipo==='marcas')e=nodo('div','h-marcas',b.texto)
 else{e=boton('h-libre','escribir');e.append(nodo('span','mas','+'),nodo('span','',nueva?'Escribe tu primera nota':'Escribe aquí'))}
 e.style.top=`calc(var(--u)*${(4+b.fila*RENGLON).toFixed(2)})`
 if(b.tipo!=='libre')e.style.height=`calc(var(--u)*${(b.alto*RENGLON).toFixed(2)})`
 if(b.nota)e.dataset.nota=b.nota
 return e
}
export function pintarPagina(pagina:Pagina|undefined,numero:number,nueva:boolean){
 const e=nodo('div','lb-hoja '+(numero%2?'der':'izq'));e.style.setProperty('--filas',String(FILAS))
 if(!pagina)e.dataset.accion='escribir'
 // El renglón no cruza el título del mes.
 const meses=(pagina||[]).filter(b=>b.tipo==='mes')
 if(meses.length)e.style.setProperty('--sin',`linear-gradient(#000 0,${meses.map(b=>`#000 calc(var(--u)*${b.fila*RENGLON}),transparent 0,transparent calc(var(--u)*${(b.fila+1.9)*RENGLON}),#000 0`).join(',')},#000)`)
 pagina?.forEach((b,i)=>e.append(bloque(b,i,nueva)))
 if(nueva&&numero===1)e.append(nodo('p','h-ayuda','También puedes añadir una foto o pegar un texto que hayas copiado. Lo que subrayes en los estudios se guarda en «Notas de estudio».'))
 e.append(nodo('span','lb-folio',String(numero)))
 return e
}
export function pintarPortadilla(d:{nombre:string;personal:boolean;de?:string;notas:number;desde?:string}){
 const e=nodo('div','lb-hoja izq lb-portadilla')
 e.append(nodo('div','p-nombre',d.nombre))
 if(d.personal){const h=nodo('div','p-hebreo','סֵפֶר שֶׁלִּי');h.lang='he';h.dir='rtl';e.append(h)}
 if(d.de)e.append(nodo('div','p-de','Este cuaderno es de '+d.de))
 e.append(nodo('div','p-dato',d.notas?`${d.notas} ${d.notas===1?'nota':'notas'}${d.desde?', desde el '+d.desde:''}`:'Todavía en blanco'))
 return e
}
