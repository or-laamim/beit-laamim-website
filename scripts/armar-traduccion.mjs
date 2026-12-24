// Une traduccion/*.txt con su hebreo y genera public/textos/{Libro}.{cap}.json y src/utils/propias.ts.
// Se detiene si falta o sobra un versículo o un comentario, o si una cita cambia de capítulo.
// Los salmos vienen de traduccion/tehilim: «## N tema», «n versículo» con « / » entre líneas y «n* nota».
// Las haftarot vienen de traduccion/profetas: «# Libro», «## c:v tema» donde empieza una haftará, «c:v versículo» y «c:v* nota».
// El número del archivo (14-vaera) es el lugar de la parashá en el ciclo.
import {readFileSync,readdirSync,writeFileSync,mkdirSync} from 'node:fs'
const LETRA={א:1,ב:2,ג:3,ד:4,ה:5,ו:6,ז:7,ח:8,ט:9,י:10,כ:20,ל:30,מ:40,נ:50,ס:60,ע:70,פ:80,צ:90,ק:100,ר:200,ש:300,ת:400}
const sinSignos=t=>t.replace(/<[^>]+>/g,'').replace(/[\u0591-\u05bd\u05bf-\u05c7]/g,'')
const numero=t=>[...t].reduce((a,x)=>a+(LETRA[x]||0),0)
/** Números de capítulo o folio que cita Rashí entre paréntesis. */
const citas=he=>[...sinSignos(he).matchAll(/\(([^)]*)\)/g)].flatMap(m=>[...m[1].matchAll(/(?:^|[\s(])([א-ת]{1,3}["״][א-ת]|[א-ת]{1,2}['׳])(?=$|[\s,)])/g)].map(x=>numero(x[1])))
const limpio=t=>t.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()
const errores=[],dudas=[],capitulos={}
for(const f of readdirSync('traduccion').filter(f=>f.endsWith('.txt')).sort()){
 const h=JSON.parse(readFileSync('traduccion/hebreo/'+f.replace('.txt','.json'),'utf8')),es={},ra={}
 readFileSync('traduccion/'+f,'utf8').split(/\r?\n/).forEach((l,i)=>{
  if(!l.trim()||l.startsWith('#'))return
  const nt=l.match(/^(\d+:\d+)\.(\d+)\* (.+)$/)
  if(nt){const g=ra[nt[1]]?.[+nt[2]-1];if(!g)return errores.push(`${nt[1]}.${nt[2]}* no tiene comentario antes`);g.nota=nt[3].trim();return}
  const m=l.match(/^(\d+:\d+)(?:\.(\d+))? (.+)$/)
  if(!m)return errores.push(`${f}:${i+1} línea sin formato`)
  if(!m[2]){if(es[m[1]])errores.push(`${m[1]} repetido`);es[m[1]]=m[3].trim();return}
  const p=m[3].split(' || ')
  if(p.length!==2||p.some(x=>!x.trim()))errores.push(`${m[1]}.${m[2]} necesita «lema || texto»`)
  ;(ra[m[1]]??=[])[+m[2]-1]={lema:p[0].trim(),es:(p[1]||'').trim()}
 })
 for(const v of Object.keys(es))if(!(v in h.rashi))errores.push(`${v} sobra`)
 for(const [v,lista] of Object.entries(h.rashi)){
  if(!es[v])errores.push(`falta ${v}`)
  const r=ra[v]||[]
  if(r.length!==lista.length)errores.push(`${v}: ${lista.length} comentarios en hebreo y ${r.length} en español`)
  const [c,n]=v.split(':');const cap=(capitulos[h.libro+'.'+c]??={es:{},rashi:{}})
  cap.es[n]=es[v]
  cap.rashi[n]=lista.map((t,i)=>{
   const x=r[i]||{lema:'',es:''},m=t.match(/^\s*<b>(.*?)<\/b>(.*)$/s)
   const nums=new Set((x.es.match(/\d+/g)||[]).map(Number))
   for(const k of citas(t))if(!nums.has(k))dudas.push(`${v}.${i+1}: el hebreo cita ${k}`)
   if(/[\u0590-\u05ff]/.test(x.es.replace(/[א-ת]+[״"][א-ת]+|קוריירא/g,'')))dudas.push(`${v}.${i+1}: hebreo sin traducir`)
   return {lema:x.lema,es:x.es,...(x.nota?{nota:x.nota}:{}),lemaHe:limpio(m?m[1]:''),he:limpio(m?m[2]:t)}
  })
 }
}
const salmos=JSON.parse(readFileSync('traduccion/hebreo/tehilim/tehilim.json','utf8')).salmos,vistos=new Set()
for(const f of readdirSync('traduccion/tehilim').filter(f=>f.endsWith('.txt')).sort()){
 let n='',x
 readFileSync('traduccion/tehilim/'+f,'utf8').split(/\r?\n/).forEach((l,i)=>{
  if(!l.trim()||/^#( |$)/.test(l))return
  const t=l.match(/^## (\d+) (.+)$/),m=l.match(/^(\d+)(\*?) (.+)$/)
  if(t){n=t[1];if(vistos.has(n))errores.push(`Salmo ${n} repetido`);vistos.add(n);x=capitulos['Psalms.'+n]={es:{},tema:t[2].trim(),notas:{}};return}
  if(!m||!x)return errores.push(`${f}:${i+1} línea sin formato`)
  const donde=m[2]?x.notas:x.es
  if(donde[m[1]])errores.push(`Salmo ${n}:${m[1]}${m[2]} repetido`)
  if(m[2]&&!x.es[m[1]])errores.push(`Salmo ${n}:${m[1]}* no sigue a su versículo`)
  donde[m[1]]=m[2]?m[3].trim():m[3].split(' / ').map(p=>p.trim()).join('\n')
 })
}
for(const [n,versos] of Object.entries(salmos)){
 const es=capitulos['Psalms.'+n]?.es||{}
 versos.forEach((_,i)=>{if(!es[i+1])errores.push(`falta Salmo ${n}:${i+1}`)})
 for(const v of Object.keys(es))if(+v>versos.length)errores.push(`Salmo ${n}:${v} sobra`)
}
const profetas=JSON.parse(readFileSync('traduccion/hebreo/profetas/profetas.json','utf8')).versos,leidos=new Set()
for(const f of readdirSync('traduccion/profetas').filter(f=>f.endsWith('.txt')).sort()){
 const lineas=readFileSync('traduccion/profetas/'+f,'utf8').split(/\r?\n/),libro=lineas[0].slice(2).trim(),he=profetas[libro]
 if(!he||leidos.has(libro)){errores.push(`${f}: libro «${libro}» desconocido o repetido`);continue}
 leidos.add(libro)
 let previo=[0,0]
 lineas.forEach((l,i)=>{
  if(!l.trim()||/^#( |$)/.test(l))return
  const m=l.match(/^(## )?(\d+):(\d+)(\*?) (.+)$/)
  if(!m)return errores.push(`${f}:${i+1} línea sin formato`)
  const [,tema,c,v,nota,texto]=m,donde=`${libro} ${c}:${v}`
  if(!(`${c}:${v}` in he))return errores.push(`${donde} sobra`)
  const cap=(capitulos[libro+'.'+c]??={es:{},notas:{},temas:{}}),lugar=tema?cap.temas:nota?cap.notas:cap.es
  if(lugar[v])errores.push(`${donde}${nota} repetido`)
  if(nota&&!cap.es[v])errores.push(`${donde}* no sigue a su versículo`)
  if(!tema&&!nota){if(+c<previo[0]||(+c===previo[0]&&+v<=previo[1]))errores.push(`${donde} fuera de orden`);previo=[+c,+v]}
  lugar[v]=tema||nota?texto.trim():texto.split(' / ').map(p=>p.trim()).join('\n')
 })
}
for(const [libro,versos] of Object.entries(profetas))for(const k of Object.keys(versos)){const [c,v]=k.split(':');if(!capitulos[libro+'.'+c]?.es[v])errores.push(`falta ${libro} ${k}`)}
dudas.forEach(d=>console.log('revisar',d))
if(errores.length){console.error(errores.join('\n'));process.exit(1)}
mkdirSync('public/textos',{recursive:true})
const indice={}
for(const [k,v] of Object.entries(capitulos)){writeFileSync(`public/textos/${k}.json`,JSON.stringify(v));const [l,c]=k.split('.');(indice[l]??=[]).push(+c)}
for(const l of Object.values(indice))l.sort((a,b)=>a-b)
writeFileSync('src/utils/propias.ts',`// Generado por scripts/armar-traduccion.mjs. No editar a mano.\n/** Capítulos con traducción propia de Beit LaAmim, completos o en parte. */\nexport const PROPIAS: Record<string, number[]> = ${JSON.stringify(indice)}\n/** Parashot traducidas por completo, por su índice en el ciclo (0 = Bereshit). */\nexport const PARASHOT_PROPIAS: number[] = ${JSON.stringify(readdirSync('traduccion').filter(f=>f.endsWith('.txt')).map(f=>parseInt(f,10)-1).sort((a,b)=>a-b))}\n`)
console.log(Object.keys(capitulos).length,'capítulos listos')
