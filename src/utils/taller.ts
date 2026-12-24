// Selección editorial adaptada de las fichas de AI Studio. Preguntas para
// contrastar ideas con las fuentes, sin atribuirles respuestas ni citas.
export type Ficha={hebreo:string;voz:string;sentido:string;pregunta:string}
const fichas:Record<string,[string,string,string,string]>={
 'de-moav-al-mashiaj':['חֶסֶד','Jésed','Bondad que se expresa en actos de lealtad.','¿Qué hace Rut por Noemí cuando podría haberse marchado? Busca un gesto comparable de Boaz y explica qué tienen en común.'],
 'es-yeshua-el-mesias-david-tora-oral':['הֲלָכָה','Halajá','Conjunto de normas que orientan la práctica judía.','Compara Devarim 23 con el final de Rut. ¿Qué pregunta plantea la genealogía de David y qué distinción ofrece la lectura rabínica?'],
 'galileo-ep1-quien-es-yeshua':['גָּלִיל','Galil','Galilea, región del norte de la tierra de Israel.','¿Qué indicio sobre la vida judía de Galilea aporta el episodio? Distingue el hallazgo material de la interpretación que propone el narrador.'],
 'galileo-ep2-era-jesus-fariseo':['פְּרוּשִׁים','Perushim','Nombre hebreo de los fariseos.','Elige un debate de la clase. ¿Qué comparten los interlocutores y en qué discrepan? ¿Basta esa coincidencia para atribuirles una afiliación?'],
 'galileo-ep3-hasidim-de-galilea':['לִפְנִים מִשּׁוּרַת הַדִּין','Lifnim mishurat hadín','Actuar más allá de la obligación estricta.','En uno de los relatos de la clase, identifica la obligación mínima y el gesto voluntario. ¿Qué cambia al distinguirlos?'],
 'galileo-ep4-habla-el-talmud-de-jesus':['כְּתַב יָד','Ketav yad','Manuscrito o texto escrito a mano.','¿Qué datos de fecha, lugar y transmisión necesitarías para identificar a la persona mencionada en un pasaje?'],
 'galileo-ep5-lekayem':['לְקַיֵּם','Lekayem','Cumplir, sostener o dar vigencia, según el contexto.','Prueba dos traducciones de lekayem en el mismo pasaje. ¿Cuál explica mejor el contraste con levatel y por qué?'],
 'galileo-ep6-violo-la-ley':['פִּקּוּחַ נֶפֶשׁ','Pikuaj néfesh','Principio de preservar la vida humana.','¿Qué detalles de los casos sobre Shabat permiten compararlos y cuáles hacen que la comparación sea limitada?'],
 'galileo-ep7-maljut-shamayim':['מַלְכוּת שָׁמַיִם','Maljut Shamayim','Reinado de los cielos.','¿Qué cambia si lees «reinado» como una autoridad que se acepta? Señala una expresión del texto que apoye tu lectura.'],
 'galileo-ep8-fisica-espiritual-milagros':['תְּפִלָּה','Tefilá','Oración o plegaria.','¿A quién se dirige el protagonista del relato y qué pide? Compara su lenguaje con el de una segunda historia.'],
 'galileo-ep9-mafia-del-templo':['בֵּית הַמִּקְדָּשׁ','Beit HaMikdash','El Templo de Jerusalén.','¿A qué personas o prácticas se refiere la crítica que estudiaste? ¿Qué parte de la fuente permite delimitar su alcance?'],
 'galileo-ep10-mishna-vs-caifas':['דִּינֵי נְפָשׁוֹת','Dinéi nefashot','Causas judiciales en las que está en juego la vida.','Distingue la norma que describe la Mishná del procedimiento narrado. ¿Qué límite tiene usar una fuente posterior para reconstruir un juicio anterior?'],
 'galileo-ep11-por-que-crucificado':['צְלִיבָה','Tzelivá','Crucifixión.','¿Qué imagen de Pilato surge de cada fuente de la clase? Compara a quién escribe cada autor y qué quiere explicar.'],
 'galileo-ep12-mito-deicidio':['אַחֲרָיוּת אִישִׁית','Ajarayut ishit','Responsabilidad individual.','¿En qué punto una afirmación sobre actores concretos se convierte en una generalización? Reformúlala atendiendo a las personas y al momento histórico.'],
 'galileo-ep13-bnei-noaj':['בְּנֵי נֹחַ','Bnei Nóaj','Descendientes de Nóaj.','¿Qué lugar ocupa la administración de justicia en las obligaciones que analiza el episodio? Propón un ejemplo comunitario.'],
 'galileo-ep14-de-jerusalen-a-roma':['יַבְנֶה','Yavne','Lugar asociado al desarrollo del estudio rabínico tras la destrucción del Segundo Templo.','Elige una práctica citada en la clase. ¿Qué se conserva, qué se transforma y qué fuente permite comparar ambos momentos?'],
 'galileo-ep15-luz-para-las-naciones':['אוֹר גּוֹיִם','Or goyim','Luz para las naciones.','¿Quién habla y a quién se dirige en el pasaje de Yeshayahu? ¿Qué acciones acompañan la imagen de la luz?'],
 'galileo-ep16-profecia-de-jose':['אֲנִי יוֹסֵף','Aní Yosef','Yo soy Yosef.','Lee Bereshit 45 antes de escuchar el cierre de la serie. ¿Qué pertenece al relato y qué añade la comparación propuesta por el episodio?'],
 'glosario-liturgia':['כַּוָּנָה','Kavaná','Intención y atención al rezar.','Elige una berajá del sidur. Compara el hebreo y la traducción. ¿Qué palabra te ayudaría a concentrarte al recitarla?'],
 'hoja-fuentes-teshuva':['תְּשׁוּבָה','Teshuvá','Retorno y rectificación de la conducta.','¿Qué diferencia hay entre reconocer una falta y reparar su efecto sobre otra persona? Anota una acción concreta para cada paso.']
}
export const taller:Record<string,Ficha>=Object.fromEntries(Object.entries(fichas).map(([slug,[hebreo,voz,sentido,pregunta]])=>[slug,{hebreo,voz,sentido,pregunta}]))
export const limpiar=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7]/g,'').toLowerCase().trim()
export function leerDato(llave:string){
 try{return localStorage.getItem(llave)||''}catch{return ''}
}
export function ponerDato(llave:string,texto:string){
 try{if(texto)localStorage.setItem(llave,texto);else localStorage.removeItem(llave);return true}catch{return false}
}
export function claveNota(slug:string,pag=0){return 'beit.notas.'+slug+(pag?'.p'+pag:'')}
export function destinoNota(slug:string,pag=0){return '/lector/'+slug+'?desde=cuaderno'+(pag?'&modo=pdf&pagina='+pag:'')}
