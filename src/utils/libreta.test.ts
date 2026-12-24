import test from 'node:test'
import assert from 'node:assert/strict'
import {marcaDeCuaderno,armarEstante,componer,partir,leerGustos,GUSTOS,FILAS,ANCHO,esRtl,fechaHebrea,type Medir} from './libreta.ts'
import {serializeStructuredNote,parseStructuredNote} from './noteMetadata.ts'
const medir:Medir=t=>[...t].length*.9
const nota=(id:string,o:Parameters<typeof serializeStructuredNote>[0],slug='general',dia=1)=>({id,shiurSlug:slug,shiurTitle:slug==='general'?'Mi cuaderno personal':'Estudio',content:serializeStructuredNote(o),createdAtMs:new Date(2026,11,dia,12).getTime(),updatedAtMs:0})

test('Cuaderno y foto viajan dentro de la nota y las notas anteriores no cambian',()=>{
 const foto={id:'f_1',w:800,h:600}
 const p=parseStructuredNote(serializeStructuredNote({body:'Hola',cuaderno:'  Mi   Tehilim --> ',foto}))
 assert.equal(p.body,'Hola');assert.equal(p.cuaderno,'Mi Tehilim');assert.deepEqual(p.foto,foto)
 assert.equal(serializeStructuredNote({body:'Hola'}),'Hola')
 assert.equal(parseStructuredNote('<!--blm:{"i":{"id":"../x","w":1,"h":1}}-->\na').foto,undefined)
})
test('Cada nota cae en un solo cuaderno, y los cuadernos vacíos siguen en el estante',()=>{
 const e=armarEstante([nota('a',{body:'x'}),nota('b',{body:'y'},'sala-1'),nota('c',{body:'z',cuaderno:'Tehilim'},'sala-1')],{...GUSTOS,creados:['Vacío']})
 assert.deepEqual(e.map(c=>[c.nombre,c.notas.map(n=>n.note.id).join()]),[['Séfer shelí','a'],['Notas de estudio','b'],['Vacío',''],['Tehilim','c']])
})
test('Una nota larga sigue en otras páginas sin perder una sola palabra',()=>{
 const body=Array.from({length:620},(_,i)=>'pal'+i).join(' ').slice(0,3400),quote='cita '.repeat(170).trim()
 const {paginas,inicios,ultima}=componer(armarEstante([nota('a',{body:'corta'}),nota('b',{body:'x',quote},'general',2),nota('c',{body},'general',3)],GUSTOS)[0].notas,medir)
 const texto=paginas.flat().flatMap(b=>b.tipo==='texto'&&b.nota==='c'?b.renglones.map(r=>r.t):[]).join(' ')
 assert.equal(texto,body)
 const cita=paginas.flat().flatMap(b=>b.tipo==='cita'?b.renglones.map(r=>r.t):[]).join(' ')
 assert.equal(cita,'«'+quote+'»')
 assert.ok(ultima>inicios.c&&inicios.a===1)
 for(const pag of paginas){let fin=0;for(const b of pag){assert.ok(b.fila>=fin,'bloques encimados');fin=b.fila+b.alto;assert.ok(fin<=FILAS,'se sale de la hoja')}}
})
test('Los renglones caben, respetan saltos y parten palabras larguísimas',()=>{
 const r=partir('uno\n\n'+'a'.repeat(100),'texto',medir,ANCHO)
 assert.equal(r[1].t,'');assert.ok(r.every(x=>medir(x.t,'texto')<=ANCHO));assert.equal(r.slice(2).map(x=>x.t).join(''),'a'.repeat(100))
})
test('El hebreo se escribe de derecha a izquierda y la fecha hebrea acompaña a la civil',()=>{
 assert.ok(esRtl('  «שָׁלוֹם» hola'));assert.ok(!esRtl('Hola שלום'))
 assert.equal(fechaHebrea(new Date(2026,11,23,12).getTime()),'13 de Tevet')
})
test('Preferencias dañadas vuelven a los valores de fábrica',()=>{
 assert.deepEqual(leerGustos('{mal'),GUSTOS)
 assert.deepEqual(leerGustos('{"hoja":"x","cubiertas":{"a":"rosa","b":"vino"},"creados":["A","A",3]}'),{...GUSTOS,cubiertas:{b:'vino'},creados:['A']})
})
test('Un cuaderno vacío ofrece el primer lugar libre en la primera hoja',()=>{
 const {paginas,ultima}=componer([],medir)
 assert.equal(ultima,1);assert.equal(paginas[1][0].tipo,'libre')
})
test('Una nota se puede mover entre los cuadernos de casa sin duplicarlos',()=>{
 assert.equal(marcaDeCuaderno('personal','general'),undefined);assert.equal(marcaDeCuaderno('c:Tehilim','general'),'Tehilim')
 const e=armarEstante([nota('a',{body:'x',cuaderno:marcaDeCuaderno('estudio','general')}),nota('b',{body:'y',cuaderno:marcaDeCuaderno('personal','sala-1')},'sala-1')],GUSTOS)
 assert.deepEqual(e.map(c=>c.notas.map(n=>n.note.id).join()),['b','a'])
})
