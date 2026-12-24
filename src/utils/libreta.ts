import {parseStructuredNote,formatAnchorLabel,limpiarCuaderno,type FotoDeNota,type ParsedStudyNote} from './noteMetadata.ts'
import {aHebreo,diaAbsoluto} from './hebreo.ts'
import type {LocalStudyNote} from './studyValidation.ts'

/* ---------- El estante: qué cuadernos hay y qué notas van en cada uno ---------- */
export const CUBIERTAS=['azul','vino','olivo','cuero','negro'] as const
export type Cubierta=typeof CUBIERTAS[number]
export const HOJAS=['rayas','puntos','cuadros','lisa'] as const
export type Hoja=typeof HOJAS[number]
export const LETRAS=['mano','editorial','clara'] as const
export type Letra=typeof LETRAS[number]
export interface Gustos{creados:string[];nombres:Record<string,string>;cubiertas:Record<string,Cubierta>;hoja:Hoja;letra:Letra;activo:string}
export const GUSTOS:Gustos={creados:[],nombres:{},cubiertas:{},hoja:'rayas',letra:'mano',activo:'personal'}
export interface NotaLibreta{note:LocalStudyNote;parsed:ParsedStudyNote}
export interface Cuaderno{id:string;nombre:string;cubierta:Cubierta;propio:boolean;notas:NotaLibreta[]}

/** Los dos cuadernos de casa. Su nombre también sirve para mover ahí una nota a mano. */
export const DE_CASA:Record<string,string>={personal:'Séfer shelí',estudio:'Notas de estudio'}
export const idCuaderno=(nombre:string)=>Object.keys(DE_CASA).find(k=>DE_CASA[k]===nombre)||'c:'+limpiarCuaderno(nombre)
/** Dónde cae una nota si nadie elige: las ligadas a un estudio van juntas; las demás, a Séfer shelí. */
export const cuadernoNatural=(slug:string)=>!slug||slug==='general'?'personal':'estudio'
export const cuadernoDeNota=({note,parsed}:NotaLibreta)=>parsed.cuaderno?idCuaderno(parsed.cuaderno):cuadernoNatural(note.shiurSlug)
/** Lo que se escribe en la nota para que viva en ese cuaderno; nada, si ya cae ahí sola. */
export const marcaDeCuaderno=(id:string,slug:string)=>id===cuadernoNatural(slug)?undefined:DE_CASA[id]||id.slice(2)

/** Lee preferencias guardadas sin confiar en ellas: lo desconocido vuelve al valor de fábrica. */
export function leerGustos(crudo:string):Gustos{
 let g:Partial<Gustos>={}
 try{g=JSON.parse(crudo)||{}}catch{/* primera visita */}
 const texto=(o:unknown)=>o&&typeof o==='object'?Object.entries(o).filter(([,v])=>typeof v==='string') as [string,string][]:[]
 return {
  creados:Array.isArray(g.creados)?[...new Set(g.creados.map(limpiarCuaderno).filter(Boolean))].slice(0,30):[],
  nombres:Object.fromEntries(texto(g.nombres).map(([k,v])=>[k,limpiarCuaderno(v)]).filter(([,v])=>v)),
  cubiertas:Object.fromEntries(texto(g.cubiertas).filter(([,v])=>CUBIERTAS.includes(v as Cubierta))) as Record<string,Cubierta>,
  hoja:HOJAS.includes(g.hoja as Hoja)?g.hoja as Hoja:GUSTOS.hoja,
  letra:LETRAS.includes(g.letra as Letra)?g.letra as Letra:GUSTOS.letra,
  activo:typeof g.activo==='string'?g.activo:GUSTOS.activo,
 }
}
export function armarEstante(notas:LocalStudyNote[],g:Gustos):Cuaderno[]{
 const lista:Cuaderno[]=[]
 const poner=(id:string,nombre:string,propio:boolean)=>{
  if(lista.some(c=>c.id===id))return
  lista.push({id,nombre:g.nombres[id]||nombre,propio,notas:[],cubierta:g.cubiertas[id]||CUBIERTAS[lista.length%CUBIERTAS.length]})
 }
 for(const k in DE_CASA)poner(k,DE_CASA[k],false)
 const todas=notas.map(note=>({note,parsed:parseStructuredNote(note.content)}))
 const nombres=[...new Set([...g.creados,...todas.map(n=>n.parsed.cuaderno||'')])].filter(Boolean)
 for(const n of nombres)poner(idCuaderno(n),n,true)
 for(const n of todas)lista.find(c=>c.id===cuadernoDeNota(n))!.notas.push(n)
 for(const c of lista)c.notas.sort((a,b)=>a.note.createdAtMs-b.note.createdAtMs||a.note.id.localeCompare(b.note.id))
 return lista
}

/* ---------- La página: renglones medidos, para que un texto largo siga en la hoja siguiente ---------- */
/** Medidas en «u», la centésima parte del ancho del libro abierto: la composición es idéntica en cualquier pantalla. */
export const RENGLON=2.6,FILAS=17,ANCHO=27
export type Estilo='texto'|'cita'
/** Ancho de un texto, en u. */
export type Medir=(texto:string,estilo:Estilo)=>number
export interface Renglon{t:string;rtl:boolean}
export type Bloque={fila:number;alto:number;nota?:string}&(
 |{tipo:'mes';texto:string}
 |{tipo:'fecha';texto:string;hebrea:string}
 |{tipo:'origen';texto:string}
 |{tipo:'cita'|'texto';renglones:Renglon[];inicio:boolean}
 |{tipo:'foto';foto:FotoDeNota;ancho:number}
 |{tipo:'marcas';texto:string}
 |{tipo:'libre'}
)
export type Pagina=Bloque[]

const HEBREO=/[\u0590-\u05ff\ufb1d-\ufb4f]/
export const esRtl=(t:string)=>HEBREO.test(t.match(/\p{L}/u)?.[0]||'')
export function partir(texto:string,estilo:Estilo,medir:Medir,ancho:number):Renglon[]{
 const salida:Renglon[]=[]
 for(const parrafo of texto.replace(/\r\n?/g,'\n').split('\n')){
  const rtl=esRtl(parrafo)
  let linea=''
  const cerrar=()=>{salida.push({t:linea,rtl});linea=''}
  for(let palabra of parrafo.split(/\s+/).filter(Boolean)){
   if(linea&&medir(linea+' '+palabra,estilo)<=ancho){linea+=' '+palabra;continue}
   if(linea)cerrar()
   while(medir(palabra,estilo)>ancho){ // una dirección o palabra larguísima
    const letras=[...palabra];let n=letras.length-1
    while(n>1&&medir(letras.slice(0,n).join(''),estilo)>ancho)n--
    linea=letras.slice(0,n).join('');cerrar();palabra=letras.slice(n).join('')
   }
   linea=palabra
  }
  cerrar()
 }
 return salida
}

const dia=new Intl.DateTimeFormat('es-MX',{weekday:'long',day:'numeric'})
const mes=new Intl.DateTimeFormat('es-MX',{month:'long',year:'numeric'})
export function fechaHebrea(ms:number){const h=aHebreo(diaAbsoluto(new Date(ms)));return h.dia+' de '+h.mes}
export const mesDe=(ms:number)=>{const t=mes.format(new Date(ms));return t[0].toUpperCase()+t.slice(1)}

/**
 * Reparte las notas en páginas. La página 0 es la portadilla y queda vacía aquí.
 * `inicios` dice en qué página empieza cada nota; `ultima`, dónde sigue el lugar libre.
 */
export function componer(notas:NotaLibreta[],medir:Medir){
 const paginas:Pagina[]=[[],[]],inicios:Record<string,number>={}
 let p=1,fila=0,mesActual=''
 const nueva=()=>{p++;fila=0;paginas[p]=[]}
 const pedir=(n:number)=>{if(fila+n>FILAS)nueva()}
 type SinLugar=Bloque extends infer B?B extends Bloque?Omit<B,'fila'>:never:never
 const poner=(b:SinLugar)=>{paginas[p].push({...b,fila} as Bloque);fila+=b.alto}
 for(const {note,parsed} of notas){
  const nota=note.id,m=mesDe(note.createdAtMs),cambia=m!==mesActual
  const foto=parsed.foto&&medidaFoto(parsed.foto)
  const origen=note.shiurSlug&&note.shiurSlug!=='general'
  // El encabezado nunca se queda solo al pie.
  pedir((cambia?2:0)+1+(origen?1:0)+(parsed.quote?3:foto?Math.min(foto.alto,FILAS-4):2))
  if(cambia){poner({tipo:'mes',alto:2,texto:m});mesActual=m}
  inicios[nota]=p
  poner({tipo:'fecha',alto:1,nota,texto:dia.format(new Date(note.createdAtMs)).replace(',',''),hebrea:fechaHebrea(note.createdAtMs)})
  if(origen){const lugar=formatAnchorLabel(parsed.anchor);poner({tipo:'origen',alto:1,nota,texto:note.shiurTitle+(lugar&&!note.shiurTitle.includes(lugar)?' · '+lugar:'')})}
  if(parsed.quote){
   let resto=partir('«'+parsed.quote+'»','cita',medir,ANCHO-2.6),inicio=true
   while(resto.length){
    pedir(3)
    const n=Math.min(resto.length,FILAS-fila-1)
    poner({tipo:'cita',alto:n+1,nota,renglones:resto.slice(0,n),inicio})
    resto=resto.slice(n);inicio=false
   }
  }
  if(foto){pedir(foto.alto);poner({tipo:'foto',alto:foto.alto,nota,foto:parsed.foto!,ancho:foto.ancho})}
  let resto=parsed.body?partir(parsed.body,'texto',medir,ANCHO):[],inicio=true
  while(resto.length){
   pedir(1)
   const n=Math.min(resto.length,FILAS-fila)
   poner({tipo:'texto',alto:n,nota,renglones:resto.slice(0,n),inicio})
   resto=resto.slice(n);inicio=false
  }
  const marcas=parsed.tags.filter(t=>t.toLowerCase()!=='destacado')
  if(marcas.length){pedir(1);poner({tipo:'marcas',alto:1,nota,texto:marcas.join(', ')})}
  fila+=1
 }
 pedir(4)
 poner({tipo:'libre',alto:3})
 return {paginas,inicios,ultima:p}
}
function medidaFoto(f:FotoDeNota){
 const k=Math.min(23/f.w,18/f.h)
 return {ancho:f.w*k,alto:Math.ceil((f.h*k+2.6)/RENGLON)}
}
/** Página → pliego y lado (0 izquierda, 1 derecha). */
export const pliegoDe=(pagina:number)=>Math.floor(pagina/2)
export const ladoDe=(pagina:number):0|1=>pagina%2 as 0|1
