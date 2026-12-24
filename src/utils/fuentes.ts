// Fragmentos breves sin vocalización para cotejo. Las glosas son propias.
// El identificador del estudio también enlaza la mesa de fuentes con Mi cuaderno.
export type Texto={ref:string;obra:string;he:string;es:string;nota:string}
export type Pareja={slug:string;tema:string;titulo:string;pregunta:string;pasos:[string,string];a:Texto;b:Texto}
function texto(ref:string,obra:string,he:string,es:string,nota:string):Texto{return {ref,obra,he,es,nota}}
export const pares:Pareja[]=[
 {slug:'de-moav-al-mashiaj',tema:'Meguilat Rut',titulo:'¿Quién cuenta la historia de Rut?',
 pregunta:'Compara lo que Rut promete a Noemí con lo que Boaz dice haber oído. ¿Qué cambia cuando otra persona narra su decisión?',
 pasos:['En Rut 1, 16–17, subraya los pronombres que unen a las dos mujeres.','En Rut 2, 10–12, identifica quién habla y a quién. Distingue lo que Boaz sabe por otros de lo que observa.'],
 a:texto('Ruth.1.16','Rut 1, 16','עמך עמי ואלהיך אלהי','Tu pueblo es mi pueblo y tu Dios es mi Dios.','Rut habla directamente a Noemí. La frase se sitúa dentro de una promesa de acompañarla.'),
 b:texto('Ruth.2.11','Rut 2, 11','ותעזבי אביך ואמך וארץ מולדתך','Dejaste a tu padre, a tu madre y la tierra donde naciste.','Boaz enumera lo que Rut dejó. El versículo comienza con una referencia a lo que le han contado de ella.')},
 {slug:'parasha-bereshit-rashi',tema:'Bereshit',titulo:'¿Dónde empieza la narración?',
 pregunta:'¿Qué se gana y qué se pierde al leer el primer versículo como un título? Prueba tu hipótesis con el segundo.',
 pasos:['Copia las palabras que designan los cielos y la tierra.','Lee el comienzo de 1, 3. Señala el cambio entre describir una situación y narrar una acción.'],
 a:texto('Genesis.1.1','Bereshit 1, 1','בראשית ברא','En el principio creó…','Esta traducción trata la expresión inicial como una oración independiente. Puedes contrastarla con una lectura temporal en la guía.'),
 b:texto('Genesis.1.2','Bereshit 1, 2','והארץ היתה תהו ובהו','Y la tierra era desolación y vacío…','El segundo versículo vuelve a nombrar la tierra. Observa el orden de las palabras antes de decidir cómo enlazar los dos versículos.')},
 {slug:'parasha-lej-leja-caminar',tema:'Lej Lejá',titulo:'Una orden, una partida',
 pregunta:'¿Qué detalles de la partida aparecen en la respuesta de Avram que la orden no anticipaba?',
 pasos:['Lee Bereshit 12, 1–3. Separa imperativos y promesas.','Compara con 12, 4–5. Anota el nombre de cada persona que parte.'],
 a:texto('Genesis.12.1','Bereshit 12, 1','לך לך מארצך','Vete de tu tierra…','La voz que dirige la orden a Avram va nombrando lo que deja atrás.'),
 b:texto('Genesis.12.4','Bereshit 12, 4','וילך אברם כאשר דבר אליו','Avram partió tal como le había hablado…','La raíz הלך reaparece en forma narrativa. El relato pasa de la orden a la acción.')},
 {slug:'galileo-ep16-profecia-de-jose',tema:'Yosef y sus hermanos',titulo:'Dos momentos para recordar el daño',
 pregunta:'¿Cómo puede Yosef nombrar el daño y, al mismo tiempo, reconocer que se salvaron vidas?',
 pasos:['Compara a quién se dirige Yosef en 45, 4–8 y en 50, 15–21.','En la segunda escena, distingue la intención de los hermanos de la consecuencia que Yosef atribuye a Dios.'],
 a:texto('Genesis.45.5','Bereshit 45, 5','כי למחיה שלחני אלהים לפניכם','Pues para preservar la vida me envió Dios delante de ustedes.','Yosef acaba de revelar su identidad. El hambre constituye el contexto inmediato.'),
 b:texto('Genesis.50.20','Bereshit 50, 20','ואתם חשבתם עלי רעה אלהים חשבה לטבה','Y ustedes proyectaron el mal contra mí. Dios lo encaminó al bien.','Después de la muerte de Yaakov, los hermanos temen represalias. La repetición de חשב contrasta las intenciones.')},
 {slug:'hoja-fuentes-teshuva',tema:'Teshuvá',titulo:'La distancia del retorno',
 pregunta:'Si el retorno implica recorrer un camino, ¿qué quiere decir que la palabra esté tan cerca?',
 pasos:['En Devarim 30, 1–3, distingue quién vuelve y quién hace volver.','Lee 30, 11–14 y explica la relación entre boca, corazón y acción sin separar el versículo de su contexto.'],
 a:texto('Deuteronomy.30.2','Devarim 30, 2','ושבת','Y volverás…','La raíz שוב articula una secuencia de retorno y escucha. Lee también el sujeto de la acción que sigue.'),
 b:texto('Deuteronomy.30.14','Devarim 30, 14','בפיך ובלבבך לעשתו','En tu boca y en tu corazón, para llevarlo a la práctica.','Tras las imágenes del cielo y del mar, el pasaje sitúa la palabra al alcance de quien escucha.')},
 {slug:'fundamentos-que-es-el-judaismo',tema:'Pirkei Avot',titulo:'¿Qué sostiene al mundo?',
 pregunta:'Elige uno de los tres pilares y piensa en una acción que puedas realizar hoy. ¿A quién más involucra?',
 pasos:['Identifica los tres pilares que enumera Shimón el Justo.','Contrasta esa lista con las preguntas de Hilel. Escribe una respuesta que incluya una responsabilidad propia y una compartida.'],
 a:texto('Pirkei_Avot.1.2','Avot 1, 2','על שלשה דברים העולם עומד','Sobre tres cosas se sostiene el mundo.','La enseñanza continúa con Torá, servicio y actos de bondad. El fragmento plantea una imagen de sostén.'),
 b:texto('Pirkei_Avot.1.14','Avot 1, 14','אם אין אני לי מי לי','Si yo no estoy para mí, ¿quién estará para mí?','Es la primera de tres preguntas de Hilel. Lee las tres antes de decidir cómo entiende la responsabilidad.')},
 {slug:'galileo-ep7-maljut-shamayim',tema:'Mishná y tefilá',titulo:'¿Por qué se lee primero el Shemá?',
 pregunta:'¿Qué pregunta sobre la práctica litúrgica responde la Mishná al comentar el orden de los párrafos?',
 pasos:['En Devarim 6, 4–9, reconoce al destinatario del mandato.','Localiza en Berajot 2, 2 la explicación de Rabí Yehoshúa ben Korjá. Distingue el versículo y la explicación rabínica.'],
 a:texto('Deuteronomy.6.4','Devarim 6, 4','שמע ישראל','Escucha, Israel.','El imperativo abre el pasaje. Considera el sentido de escuchar antes de leer los mandatos que siguen.'),
 b:texto('Mishnah_Berakhot.2.2','Mishná Berajot 2, 2','על מלכות שמים תחלה','Primero, el yugo de la soberanía del Cielo.','La Mishná considera el orden del Shemá y la aceptación de los mandamientos. Se trata de una explicación de la secuencia litúrgica.')},
 {slug:'es-yeshua-el-mesias-david-tora-oral',tema:'Torá oral',titulo:'La norma y su alcance',
 pregunta:'¿Qué distinción hace la Mishná al precisar a quién se aplica el precepto?',
 pasos:['Lee Devarim 23, 4–7 con la numeración hebrea. Identifica a los pueblos mencionados y el motivo que da el pasaje.','Compara con la primera cláusula de Yevamot 8, 3. Separa la norma del debate posterior sobre otros pueblos.'],
 a:texto('Deuteronomy.23.4','Devarim 23, 4','לא יבא עמוני ומואבי','No entrará un amonita ni un moabita…','El pasaje trata la entrada en la asamblea. El recorte conserva solo el inicio de la formulación.'),
 b:texto('Mishnah_Yevamot.8.3','Mishná Yevamot 8, 3','אבל נקבותיהם מתרות מיד','Pero las mujeres de esos pueblos están permitidas de inmediato.','La Mishná distingue el caso de las mujeres de Amón y Moav. La discusión sobre David se desarrolla en el Bavlí, Yevamot 76b–77a.')},
 {slug:'glosario-liturgia',tema:'Tefilá',titulo:'Antes de la Amidá',
 pregunta:'¿Qué cambia al pronunciar un verso de Tehilim como umbral de la oración?',
 pasos:['En el salmo, identifica quién pide poder hablar y con qué finalidad.','En Berajot 4b, busca la objeción sobre la interrupción y la respuesta sobre la continuidad de la plegaria.'],
 a:texto('Psalms.51.17','Tehilim 51, 17','שפתי תפתח ופי יגיד תהלתך','Abre mis labios y mi boca proclamará tu alabanza.','El salmista pide ayuda para expresar la alabanza. Observa cómo se corresponden labios y boca.'),
 b:texto('Berakhot.4b','Bavlí Berajot 4b','שפתי תפתח','Abre mis labios.','La Guemará cita parte del salmo en una discusión sobre la continuidad entre la bendición de redención y la Amidá.')}
]
export function urlFuente(t:Texto){return 'https://www.sefaria.org/'+t.ref+'?lang=bi'}
export const seccionMesa='Lectura en paralelo'
