import type { ShiurData, StudyGuideSection } from './data.ts';

export interface GuideKeyTerm {
  hebrew: string;
  transliteration: string;
  meaning: string;
  glossaryQuery?: string;
}

export interface EnrichedStudyGuide {
  thesis: string;
  objectives: string[];
  keyTerms: GuideKeyTerm[];
  sections: StudyGuideSection[];
  practicalTakeaway: string;
  reflectionQuestions: string[];
}

export const STUDY_GUIDES_BY_SLUG: Record<string, EnrichedStudyGuide> = {
  'de-moav-al-mashiaj': {
    thesis:
      'Meguilat Rut revela que la redención de Israel no nace de la fuerza ni del aislamiento, sino de la convergencia entre la Torá Oral que valida el linaje de David y la bondad comprometida (jésed) que une a Rut, Noemí y Boaz en Shavuot.',
    objectives: [
      'Comprender la aparente tensión legal entre Devarim 23:4 y la ascendencia moabita del Rey David.',
      'Analizar cómo el Talmud (Yevamot 76b) resuelve el problema desde la tradición recibida en el Beit Midrash.',
      'Conectar la lectura de Meguilat Rut en Shavuot con la aceptación voluntaria de la Torá y la arquitectura de la gueulá.',
    ],
    keyTerms: [
      {
        hebrew: 'גְּאֻלָּה',
        transliteration: 'Gueulá',
        meaning: 'Redención familiar e histórica que restaura dignidad, nombre y pertenencia.',
        glossaryQuery: 'Gueulá',
      },
      {
        hebrew: 'חֶסֶד',
        transliteration: 'Jésed',
        meaning: 'Bondad leal y activa que va más allá de la obligación mínima.',
        glossaryQuery: 'Jésed',
      },
      {
        hebrew: 'תּוֹרָה שֶׁבְּעַל פֶּה',
        transliteration: 'Torá shebeal pe',
        meaning: 'Tradición interpretativa oral indispensable para comprender y aplicar la Torá Escrita.',
        glossaryQuery: 'Torá Oral',
      },
      {
        hebrew: 'שָׁבוּעוֹת',
        transliteration: 'Shavuot',
        meaning: 'Fiesta de las Semanas que conmemora la entrega de la Torá en el Sinaí.',
      },
    ],
    sections: [
      {
        heading: '1. La paradoja textual de Devarim 23:4 y la casa de David',
        paragraphs: [
          'En el libro de Devarim, la Torá escrita formula una restricción de extraordinaria severidad: ningún amonita ni moabita podrá ingresar en la congregación del Eterno, ni siquiera hasta la décima generación. La razón histórica que ofrece el texto es moral: no salieron con pan y agua al encuentro de Israel cuando ascendía desde Egipto.',
          'Sin embargo, el relato entero de Meguilat Rut culmina con la genealogía del Rey David, bisnieto directo de Rut la moabita. Si la lectura literal y aislada del versículo fuera suficiente, la propia monarquía davídica —y con ella toda la esperanza mesiánica de Israel— quedaría en entredicho. Esta tensión demuestra por qué el Tanaj exige ser leído dentro de la tradición jurídica viva de Israel.',
        ],
        quote: {
          source: 'Talmud Bavlí, Yevamot 76b',
          hebrew: 'עַמּוֹנִי וְלֹא עַמּוֹנִית, מוֹאָבִי וְלֹא מוֹאָבִית',
          transliteration: 'Amoní veló amonit, moaví veló moavit',
          translation: '«Un varón amonita, y no una mujer amonita; un varón moabita, y no una mujer moabita.»',
          commentary:
            'El debate de Yevamot 76b–77a pregunta cómo se aplica a la ascendencia de David la distinción entre el moabita y la moabita. Conviene leer primero la norma en la Mishná y después los argumentos que la Guemará examina.',
        },
      },
      {
        heading: '2. La declaración de Rut y la recepción voluntaria en Shavuot',
        paragraphs: [
          'No es casual que la tradición judía lea Meguilat Rut durante Shavuot, tiempo de la entrega de la Torá (Zemán Matán Toratenu). Mientras Israel recibió la Torá al pie del Sinaí como pueblo entero, Rut encarna el movimiento personal y libre de quien elige abrazar el pacto cuando no obtiene ninguna ventaja material de ello.',
          'En el diálogo del camino de retorno hacia Belén, el Talmud (Yevamot 47b) lee cada frase de Rut como una respuesta consciente a las leyes de la conversión, del Shabat, de la pertenencia comunitaria y de la fidelidad al Dios de Israel.',
        ],
        quote: {
          source: 'Meguilat Rut 1:16',
          hebrew: 'עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי',
          transliteration: 'Amej amí veEloháyij Elohái',
          translation: '«Tu pueblo será mi pueblo y tu Dios será mi Dios.»',
          commentary:
            'Rut coloca el vínculo con el pueblo de Israel y la fidelidad a su Dios en un solo horizonte inseparable: la fe bíblica no es una espiritualidad desencarnada, sino pertenencia, responsabilidad y pacto.',
        },
      },
      {
        heading: '3. Boaz, la era de cebada y la arquitectura silenciosa de la redención',
        paragraphs: [
          'En contraste con los días turbulentos de los Jueces —cuando «cada uno hacía lo recto ante sus propios ojos»—, la figura de Boaz representa el liderazgo sereno que une autoridad halájica con delicadeza humana. Protege la dignidad de una extranjera empobrecida, respeta el orden legal en la puerta de la ciudad ante diez ancianos y redime el nombre de la familia.',
          'Según el Midrash (Rut Rabá 2:14), este rollo no fue escrito para narrar leyes de pureza ni batallas militares, sino para enseñar cuán grande es la recompensa de quienes practican el jésed. De esa cadena de actos cotidianos y silenciosos nace la luz del Mashíaj.',
        ],
      },
    ],
    practicalTakeaway:
      'Cuando encuentres una tensión aparente en un pasaje bíblico, evita conclusiones apresuradas: consulta el contexto hebreo, la halajá de los Sabios y la pregunta ética que el texto está planteando.',
    reflectionQuestions: [
      '¿Cómo resuelve la tradición rabínica (Yevamot 76b) la aparente tensión entre Devarim 23:4 y la ascendencia moabita del Rey David?',
      '¿Qué paralelismo existe entre la entrega de la Torá en el Sinaí y la elección libre de Rut en el camino hacia Belén?',
      '¿Qué acto concreto de jésed discreto y responsable destaca en la conducta de Boaz y cómo ilumina la idea judía de redención?',
    ],
  },

  'es-yeshua-el-mesias-david-tora-oral': {
    thesis:
      'El literalismo desconectado de la Torá Oral contradice la propia estructura interna del Tanaj: sin tradición interpretativa no puede establecerse ni la práctica básica de las mitzvot ni la legitimidad de la casa real de David.',
    objectives: [
      'Identificar los límites concretos de leer el texto bíblico al margen de la tradición interpretativa recibida.',
      'Estudiar el fundamento bíblico de la autoridad de los Sabios en Devarim 17:8–11 y su desarrollo en Rambam.',
      'Comprender la relación orgánica entre Torá Escrita, Mishná, Talmud y continuidad halájica.',
    ],
    keyTerms: [
      {
        hebrew: 'הֲלָכָה',
        transliteration: 'Halajá',
        meaning: 'Camino normativo que traduce los principios de la Torá en conducta concreta.',
        glossaryQuery: 'Halajá',
      },
      {
        hebrew: 'סְמִיכָה / מְסוֹרָה',
        transliteration: 'Mesorá',
        meaning: 'Transmisión fiel de maestro a discípulo a lo largo de las generaciones.',
      },
      {
        hebrew: 'דִּינֵי תוֹרָה',
        transliteration: 'Batei Din / Sanhedrín',
        meaning: 'Tribunal de Sabios facultado por la Torá para resolver dudas y aplicar la ley.',
      },
    ],
    sections: [
      {
        heading: '1. Por qué la Torá Escrita presupone siempre la Torá Oral',
        paragraphs: [
          'Quien lee el Pentateuco con atención descubre de inmediato un hecho decisivo: el propio texto ordena mandamientos cuyo procedimiento jamás detalla por escrito. Ordena realizar la shejitá «como te he mandado» (Devarim 12:21) sin explicar cómo se ejecuta; ordena guardar el Shabat sin listar las treinta y nueve labores; y manda colocar tefilín entre los ojos sin describir su forma ni su color.',
          'Esto demuestra que la Torá Escrita no fue entregada como un manual autosuficiente para lectura solitaria, sino como el texto canónico acompañado de una explicación oral viva transmitida en el seno del pueblo de Israel.',
        ],
        quote: {
          source: 'Devarim 17:11',
          hebrew: 'עַל־פִּי הַתּוֹרָה אֲשֶׁר יוֹרוּךָ ... לֹא תָסוּר מִן־הַדָּבָר אֲשֶׁר־יַגִּידוּ לְךָ',
          transliteration: 'Al pi haTorá asher yoruja... lo tasur min hadavar asher yaguidu lejá',
          translation: '«Conforme a la instrucción que te enseñen... no te apartarás de la palabra que te declaren.»',
          commentary:
            'La propia Torá Escrita otorga autoridad interpretativa al tribunal de cada generación para preservar la unidad y aplicabilidad de la ley.',
        },
      },
      {
        heading: '2. El caso del Rey David: una prueba histórica irrefutable',
        paragraphs: [
          'El debate sobre la legitimidad del Rey David —bisnieto de Rut la moabita frente a la prohibición de Devarim 23:4— ilustra por qué rechazar la Torá Oral destruye la coherencia misma de las Escrituras. Solo la distinción halájica transmitida oralmente («moabita varón y no mujer moabita») permite sostener la validez del linaje davídico.',
          'Quien afirma creer en las promesas mesiánicas ligadas a la casa de David ya depende, lo sepa o no, de la autoridad interpretativa de la Torá Oral que defendió esa corona.',
        ],
        quote: {
          source: 'Rambam, Mishné Torá, Hiljot Mamrim 1:1',
          hebrew: 'בֵּית דִּין הַגָּדוֹל שֶׁבִּירוּשָׁלַיִם הֵם עִקַּר תּוֹרָה שֶׁבְּעַל פֶּה',
          transliteration: 'Beit Din haGadol shebiYrushalayim hem ikar Torá shebeal pe',
          translation: '«El Gran Tribunal de Jerusalén constituye el pilar fundamental de la Torá Oral.»',
          commentary:
            'Maimónides explica que la cadena de transmisión evita que la Torá se fragmente en opiniones privadas incompatibles y garantiza continuidad histórica.',
        },
      },
      {
        heading: '3. Estudiar con honestidad intelectual desde las fuentes',
        paragraphs: [
          'Reconocer el papel de la Torá Oral no exige renunciar al pensamiento crítico; al contrario, invita a entrar en el método del Beit Midrash, donde cada tesis se examina contra versículos, precedentes talmúdicos y rigor lingüístico.',
          'Desde la Mishná hasta los comentaristas medievales, la tradición judía preservó incluso las opiniones minoritarias para mostrar que la búsqueda de la verdad se construye en diálogo respetuoso y disciplinado.',
        ],
      },
    ],
    practicalTakeaway:
      'Al estudiar un mandamiento o una narrativa bíblica, pregunta siempre: ¿qué presupone el texto hebreo y cómo lo entendió la tradición interpretativa que lo custodió?',
    reflectionQuestions: [
      '¿Qué ejemplos concretos dentro de la propia Torá demuestran que el texto escrito presupone una explicación oral previa?',
      '¿Cómo fundamenta Devarim 17:8–11 la autoridad interpretativa de los tribunales y Sabios de Israel?',
      '¿Por qué la legitimidad del Rey David y de la esperanza mesiánica depende de la Torá Oral?',
    ],
  },

  'galileo-ep1-quien-es-yeshua': {
    thesis:
      'Situar a Yeshúa en la Galilea judía del siglo I permite distinguir entre las capas teológicas helenísticas posteriores y el mundo real de sinagogas, arameo, hebreo y estudio de Torá en el que vivió.',
    objectives: [
      'Recuperar el significado hebreo del nombre Yeshúa y su arraigo en la onomástica judía del Segundo Templo.',
      'Describir el paisaje cultural y religioso de la Galilea del siglo I frente a estereotipos tardíos.',
      'Establecer el método histórico-documental que guiará los dieciséis episodios de la serie.',
    ],
    keyTerms: [
      {
        hebrew: 'יֵשׁוּעַ',
        transliteration: 'Yeshúa',
        meaning: 'Forma abreviada común del nombre bíblico Yehoshúa («El Eterno salva») en el Segundo Templo.',
      },
      {
        hebrew: 'בֵּית הַמִּקְדָּשׁ הַשֵּׁנִי',
        transliteration: 'Beit HaMikdash HaShení',
        meaning: 'Período del Segundo Templo (516 a.e.c. – 70 e.c.), marco plural del judaísmo antiguo.',
      },
      {
        hebrew: 'גָּלִיל',
        transliteration: 'Galil',
        meaning: 'Región norte de Israel, hogar de comunidades judías devotas, sinagogas y maestros populares.',
      },
    ],
    sections: [
      {
        heading: '1. Volver al nombre y al idioma del siglo I',
        paragraphs: [
          'Antes de que los siglos posteriores tradujeran su figura a categorías griegas y latinas, el nombre Yeshúa era uno de los nombres judíos más frecuentes en Judea y Galilea, atestiguado en el libro de Ezrá-Nejemyá y en decenas de osarios arqueológicos del siglo I. No era un título extranjero, sino un nombre arraigado en la memoria bíblica de Israel.',
          'La población judía de Galilea hablaba arameo en la vida diaria y empleaba el hebreo en la liturgia, la lectura de la Torá y la enseñanza rabínica. Leer los relatos antiguos escuchando ese sustrato semítico transforma inmediatamente expresiones que en traducción suenan ajenas.',
        ],
        quote: {
          source: 'Pirkei Avot 1:1',
          hebrew: 'מֹשֶׁה קִבֵּל תּוֹרָה מִסִּינַי וּמְסָרָהּ לִיהוֹשֻׁעַ',
          transliteration: 'Moshé kibel Torá miSinai umesará liYhoshúa',
          translation: '«Moshé recibió la Torá en el Sinaí y la transmitió a Yehoshúa...»',
          commentary:
            'La cadena de transmisión sitúa a todo maestro judío del siglo I dentro de una conversación viva con la Torá y los Sabios, nunca fuera de ella.',
        },
      },
      {
        heading: '2. La Galilea judía: arqueología y vida comunitaria',
        paragraphs: [
          'Durante décadas se repitió la idea imprecisa de que Galilea era una provincia desconectada del judaísmo de Jerusalén. Sin embargo, las excavaciones en Séforis, Magdala, Cafarnaúm y Gamla muestran exactamente lo contrario: mikvaot (baños rituales de pureza), vasijas de piedra según la halajá, sinagogas tempranas y peregrinaciones constantes a Jerusalén en Pésaj, Shavuot y Sucot.',
          'Entender este entorno evita proyectar conflictos medievales sobre un escenario que era profundamente judío en su calendario, sus rezos y sus preguntas.',
        ],
        quote: {
          source: 'Flavio Josefo, Antigüedades Judías XVIII',
          translation: '«Los habitantes de Galilea se distinguen por su apego a las leyes ancestrales y acuden en multitud a Jerusalén durante las festividades.»',
          commentary:
            'El testimonio contemporáneo de Josefo confirma la vitalidad judía de Galilea y su vínculo constante con el Templo.',
        },
      },
      {
        heading: '3. Reglas de lectura para esta serie de investigación',
        paragraphs: [
          'Estudiar a Yeshúa desde una lectura judía seria no busca polémicas ni apologética superficial. Se apoya en tres criterios: fidelidad a las fuentes del siglo I, distinción entre historia y dogma posterior, y dominio de la terminología hebrea y rabínica.',
        ],
      },
    ],
    practicalTakeaway:
      'Antes de interpretar un texto antiguo, pregúntate qué idioma, calendario y preguntas comunitarias compartían quienes lo escucharon por primera vez.',
    reflectionQuestions: [
      '¿Qué evidencia arqueológica e histórica desmiente la idea de una Galilea desligada de la halajá y de Jerusalén?',
      '¿Por qué recuperar el sustrato hebreo y arameo cambia la comprensión de las narrativas del siglo I?',
      '¿Qué diferencia existe entre una lectura histórica rigurosa y una lectura anacrónica proyectada desde siglos posteriores?',
    ],
  },

  'galileo-ep2-era-jesus-fariseo': {
    thesis:
      'El judaísmo del Segundo Templo era plural y apasionado en el debate; muchas discusiones atribuidas a Yeshúa reflejan controversias internas típicas entre las escuelas fariseas de Beit Hilel y Beit Shamai.',
    objectives: [
      'Diferenciar los enfoques de fariseos, saduceos, esenios y círculos populares del siglo I.',
      'Comprender que la crítica interna en los textos antiguos no equivale al rechazo del mundo fariseo.',
      'Identificar paralelismos concretos entre las enseñanzas de Hilel el Anciano y las discusiones éticas del período.',
    ],
    keyTerms: [
      {
        hebrew: 'פְּרוּשִׁים',
        transliteration: 'Perushim (Fariseos)',
        meaning: 'Sabios y discípulos que defendían la Torá Oral, la resurrección y la santificación de la vida cotidiana.',
      },
      {
        hebrew: 'בֵּית הִלֵּל / בֵּית שַׁמַּאי',
        transliteration: 'Beit Hilel y Beit Shamai',
        meaning: 'Las dos grandes academias fariseas del siglo I cuyos debates dieron forma a la Mishná.',
      },
      {
        hebrew: 'מַחֲלֹקֶת לְשֵׁם שָׁמַיִם',
        transliteration: 'Majlóket leshem Shamayim',
        meaning: 'Discrepancia académica por amor a la verdad, considerada constructiva en el judaísmo.',
      },
    ],
    sections: [
      {
        heading: '1. El mapa real de las corrientes judías del siglo I',
        paragraphs: [
          'Flavio Josefo describe las principales escuelas del judaísmo antes del año 70: los saduceos (vinculados a la aristocracia sacerdotal y limitados a la letra escrita), los esenios (comunidades monásticas retiradas al desierto en espera apocalíptica) y los fariseos (maestros cercanos al pueblo que desarrollaban la Torá Oral para aplicar la santidad a cada hogar).',
          'Lejos de la caricatura negativa popularizada siglos después, los fariseos eran los herederos de los Soferim y los antecesores directos del judaísmo rabínico clásico.',
        ],
        quote: {
          source: 'Talmud Bavlí, Shabat 31a (Hilel el Anciano)',
          hebrew: 'דַּעֲלָךְ סְנִי לְחַבְרָךְ לָא תַעֲבֵיד, זוֹ הִיא כָּל הַתּוֹרָה כֻּלָּהּ וְאִידַךְ פֵּרוּשָׁהּ הוּא, זִיל גְּמוֹר',
          transliteration: 'Daalaj saní lejavraj lo taavid, zo hi kol haTorá kulá veidaj perushá hu, zil guemor',
          translation: '«Lo que es odioso para ti, no se lo hagas a tu prójimo: esa es toda la Torá; el resto es su comentario. ¡Ve y estúdialo!»',
          commentary:
            'Hilel resume la orientación ética del fariseísmo clásico: el amor al prójimo es el eje integrador que conduce al estudio diligente de toda la Torá.',
        },
      },
      {
        heading: '2. Crítica interna: cuando el propio Talmud critica la hipocresía',
        paragraphs: [
          'Uno de los errores más frecuentes al leer debates antiguos consiste en confundir la crítica a la hipocresía con un rechazo a la comunidad farisea. El propio Talmud (Sotá 22b) enumera siete tipos de «fariseos», criticando con dureza cinco actitudes hipócritas y elogiando a quienes sirven por amor.',
          'Al situar las controversias sobre el divorcio, la pureza de las manos o el principio más grande de la Torá en su contexto original, descubrimos que pertenecen al lenguaje exacto de los debates entre Beit Hilel y Beit Shamai.',
        ],
        quote: {
          source: 'Mishná Avot 5:17',
          hebrew: 'כָּל מַחֲלֹקֶת שֶׁהִיא לְשֵׁם שָׁמַיִם סוֹפָהּ לְהִתְקַיֵּם... אֵיזוֹ הִיא? זוֹ מַחֲלֹקֶת הִלֵּל וְשַׁמַּאי',
          transliteration: 'Kol majlóket shehí leshem Shamayim sofá lehitkayem... eizo hi? Zo majlóket Hilel veShamai',
          translation: '«Toda controversia en aras del Cielo perdurará... ¿Cuál es? La controversia entre Hilel y Shamai.»',
          commentary:
            'Debatir intensamente en el judaísmo no es señal de ruptura, sino prueba de pertenencia a una misma casa de estudio.',
        },
      },
      {
        heading: '3. Cercanía y singularidad en la Galilea rabínica',
        paragraphs: [
          'Aunque Yeshúa comparte gran parte de las premisas fariseas —resurrección, autoridad de la Torá, oración comunitaria y centralidad de la compasión—, su estilo itinerante y sus parábolas también lo acercan al círculo carismático de los hombres piadosos de Galilea que examinaremos en el siguiente episodio.',
        ],
      },
    ],
    practicalTakeaway:
      'Cuando leas una polémica en textos antiguos, identifica primero quiénes debaten y qué premisas comparten; la mayoría de las discusiones judías son diálogos internos en torno a la Torá.',
    reflectionQuestions: [
      '¿Qué diferencia histórica existe entre el fariseísmo real del siglo I y la caricatura heredada posteriormente?',
      '¿Qué revela el hecho de que el propio Talmud (Sotá 22b) critique duramente la hipocresía religiosa?',
      '¿Cómo cambia tu lectura de los debates del siglo I al entender el concepto de majlóket leshem Shamayim?',
    ],
  },

  'galileo-ep3-hasidim-de-galilea': {
    thesis:
      'La tradición de los Jasidim HaRishonim de Galilea —como Joni HaMeaguel y Rabí Janiná ben Dosá— ofrece el paralelo histórico más estrecho con la espiritualidad, las plegarias y el estilo popular de Yeshúa.',
    objectives: [
      'Conocer las fuentes talmúdicas sobre los «primeros piadosos» (Jasidim HaRishonim) del norte de Israel.',
      'Analizar la tensión respetuosa entre la piedad carismática galilea y el rigor institucional de las academias.',
      'Comprender el uso afectuoso de «Abba» (Padre) en la oración judía antigua.',
    ],
    keyTerms: [
      {
        hebrew: 'חֲסִידִים הָרִאשׁוֹנִים',
        transliteration: 'Jasidim HaRishonim',
        meaning: 'Hombres piadosos del Segundo Templo célebres por su oración intensa, humildad y desprendimiento.',
      },
      {
        hebrew: 'אַבָּא',
        transliteration: 'Abba',
        meaning: 'Término arameo de confianza filial empleado también por maestros galileos en su relación con Dios.',
      },
      {
        hebrew: 'לִפְנִים מִשּׁוּרַת הַדִּין',
        transliteration: 'Lifnim mishurat hadín',
        meaning: 'Actuar más allá de la estricta línea legal por compasión y rectitud interior.',
      },
    ],
    sections: [
      {
        heading: '1. Los hombres piadosos del norte: Joni HaMeaguel y Janiná ben Dosá',
        paragraphs: [
          'Historiadores judíos clásicos como Shmuel Safrai y Geza Vermes documentaron una corriente fascinante dentro del judaísmo del siglo I: los Jasidim HaRishonim, muchos de ellos oriundos de Galilea. Vivían en pobreza voluntaria, dedicaban largas horas a la preparación de la tefilá y eran buscados por el pueblo en momentos de sequía o enfermedad.',
          'Figuras como Joni HaMeaguel («el trazador de círculos») y Rabí Janiná ben Dosá aparecen en la Mishná y el Talmud intercediendo con una confianza filial sorprendente ante el Creador.',
        ],
        quote: {
          source: 'Mishná Taanit 3:8',
          hebrew: 'אָמַר לוֹ שִׁמְעוֹן בֶּן שָׁטַח: מָה אֶעֱשֶׂה לְךָ, שֶׁאַתָּה מִתְחַטֵּא לִפְנֵי הַמָּקוֹם כְּבֵן שֶׁהוּא מִתְחַטֵּא עַל אָבִיו',
          transliteration: 'Amar lo Shimón ben Shataj: ma eesé lejá, sheatá mitjaté lifnéi HaMakom keben shehú mitjaté al aviv',
          translation: '«Le dijo Shimón ben Shataj: ¿Qué puedo hacer contigo, si te diriges al Omnipresente como un hijo confiado que se dirige a su padre?»',
          commentary:
            'El diálogo entre el líder del Sanhedrín y Joni muestra cómo el judaísmo reconocía la autenticidad de la oración filial de los jasidim incluso cuando su estilo sorprendía a la academia.',
        },
      },
      {
        heading: '2. Oración, sanidad y humildad en Berajot 34b',
        paragraphs: [
          'El Talmud relata que incluso Rabán Yojanán ben Zakai —el gran sabio que salvó el judaísmo en Yavne— pidió a su discípulo galileo Rabí Janiná ben Dosá que orara por la salud de su hijo. Cuando le preguntaron por qué, explicó que él era como un ministro ante el rey, mientras que Janiná era como un servidor íntimo que entra y sale sin protocolo.',
          'Estos relatos confirman que las narrativas de sanidad por medio de la oración y la cercanía a los humildes formaban parte reconocible del paisaje espiritual judío de Galilea.',
        ],
        quote: {
          source: 'Talmud Bavlí, Berajot 34b',
          hebrew: 'אִם שְׁגוּרָה תְּפִלָּתִי בְּפִי יוֹדֵעַ אֲנִי שֶׁהוּא מְקֻבָּל',
          transliteration: 'Im shegurá tefilatí befí yodea aní shehú mekubal',
          translation: '«Si mi plegaria fluye con claridad en mis labios, sé que ha sido aceptada.»',
          commentary:
            'Para Rabí Janiná ben Dosá, el milagro nunca es poder propio del maestro, sino respuesta soberana de Dios a una oración limpia y humilde.',
        },
      },
      {
        heading: '3. Prioridad ética: el carácter antes que la ostentación',
        paragraphs: [
          'En Pirkei Avot 3:9, el propio Janiná ben Dosá enseña que aquel cuya reverencia precede a su sabiduría logrará que su sabiduría perdure. Esta radicalización ética —unir estudio de Torá con pureza de intención— es el corazón mismo de la espiritualidad galilea.',
        ],
      },
    ],
    practicalTakeaway:
      'La erudición sin humildad se vacía; el estudio serio en el Beit Midrash busca siempre afinar la reverencia, la oración sincera y la compasión práctica.',
    reflectionQuestions: [
      '¿Qué rasgos compartían los Jasidim HaRishonim de Galilea como Joni HaMeaguel y Rabí Janiná ben Dosá?',
      '¿Cómo explica Berajot 34b la relación entre el estudio académico y la piedad intercesora?',
      '¿Por qué la expresión filial «Abba» pertenece de lleno a la espiritualidad judía de Galilea?',
    ],
  },

  'galileo-ep4-habla-el-talmud-de-jesus': {
    thesis:
      'Las escasas menciones talmúdicas habitualmente citadas en polémicas pertenecen a estratos tardíos de Babilonia, sufrieron censura medieval y responden a diálogos literarios del siglo III–V más que a crónicas históricas del siglo I.',
    objectives: [
      'Distinguir los estratos cronológicos de la Mishná (siglo II–III) frente a la Guemará babilónica (siglos IV–VI).',
      'Entender el impacto de la censura inquisitorial europea en los manuscritos impresos del Talmud.',
      'Aplicar el rigor histórico de la crítica textual frente a citas descontextualizadas en internet.',
    ],
    keyTerms: [
      {
        hebrew: 'תַּלְמוּד בַּבְלִי',
        transliteration: 'Talmud Bavlí',
        meaning: 'Compilación rabínica de Babilonia (siglos III–VI e.c.) que combina halajá y agadá.',
        glossaryQuery: 'Talmud',
      },
      {
        hebrew: 'אַגָּדָה',
        transliteration: 'Agadá',
        meaning: 'Narrativa homilética y simbólica del Talmud, distinta de la crónica histórica literal.',
      },
      {
        hebrew: 'כְּתַב יָד',
        transliteration: 'Ketav Yad',
        meaning: 'Manuscrito antiguo (como el Códice de Múnich) esencial para verificar el texto original.',
      },
    ],
    sections: [
      {
        heading: '1. El silencio de las fuentes más tempranas',
        paragraphs: [
          'Un dato crucial rara vez señalado en debates populares es que la Mishná (compilada hacia el año 200 e.c. en la Tierra de Israel) y el Talmud de Jerusalén prácticamente no contienen narrativas directas sobre Yeshúa de Nazaret. Los pasajes célebres aparecen casi exclusivamente en la Guemará del Talmud de Babilonia, redactada siglos después y a cientos de kilómetros de Judea.',
          'Además, en esos relatos aparecen discrepancias cronológicas evidentes —situando personajes en época de Yehoshúa ben Perajyá (siglo II a.e.c.) o de Rabí Akiva (siglo II e.c.)—, lo cual indica que estamos ante literatura agádica y contranarrativa tardía.',
        ],
        quote: {
          source: 'Talmud Bavlí, Sanhedrín 107b (principio pedagógico)',
          hebrew: 'לְעוֹלָם תְּהֵא שְׂמֹאל דּוֹחָה וְיָמִין מְקָרֶבֶת',
          transliteration: 'Leolam tehé semol dojá veyamín mekarevet',
          translation: '«Siempre debe la mano izquierda corregir y la mano derecha acercar.»',
          commentary:
            'El propio relato de Sanhedrín 107b critica la severidad excesiva de un maestro que alejó a su discípulo, convirtiendo el episodio en una lección de responsabilidad pedagógica.',
        },
      },
      {
        heading: '2. Censura medieval y lectura crítica de manuscritos',
        paragraphs: [
          'A partir del siglo XIII en Europa, censores eclesiásticos suprimieron o alteraron líneas del Talmud en ediciones impresas, reemplazando nombres o dejando espacios en blanco. Solo al comparar con manuscritos no censurados —como el manuscrito de Múnich (1342)— los historiadores modernos como Peter Schäfer lograron reconstruir la historia redaccional exacta de cada pasaje.',
        ],
        quote: {
          source: 'Principio de crítica histórica rabínica (Rambam, Introducción a Pérek Jélek)',
          translation: '«Quien toma las narraciones agádicas de los Sabios únicamente en su superficie literal sin comprender su género literario e intención didáctica distorsiona su sentido.»',
          commentary:
            'Diferenciar géneros literarios (halajá, agadá, crónica, polémica) es imprescindible para leer el Talmud con seriedad.',
        },
      },
      {
        heading: '3. Cómo responder a citas manipuladas',
        paragraphs: [
          'Hoy circulan en redes fragmentos arrancados de contexto o incluso inventados que pretenden usar el Talmud como arma polémica en uno u otro sentido. El método del Beit Midrash exige verificar siempre el tratado, el folio exacto, el manuscrito, la época de redacción y el contexto literario completo.',
        ],
      },
    ],
    practicalTakeaway:
      'Nunca cites un pasaje talmúdico de segunda mano sin verificar su folio, su época de redacción y si pertenece al género legal (halajá) o narrativo-didáctico (agadá).',
    reflectionQuestions: [
      '¿Qué indica cronológicamente el hecho de que las narrativas más citadas aparezcan en Babilonia siglos después y no en la Mishná?',
      '¿Cómo afectó la censura medieval a las ediciones impresas del Talmud y por qué importan los manuscritos antiguos?',
      '¿Qué lección pedagógica encierra la máxima de Sanhedrín 107b («la izquierda corrige y la derecha acerca»)?',
    ],
  },

  'galileo-ep5-lekayem': {
    thesis:
      'En la terminología rabínica del siglo I, «anular» (levatel) y «cumplir» (lekayem) significan interpretar erróneamente la Torá o sostenerla e interpretarla correctamente, iluminando por completo Mateo 5:17 y el concepto de «cerca para la Torá».',
    objectives: [
      'Dominar el par técnico rabínico levatel (invalidar) frente a lekayem (sostener/confirmar la Torá).',
      'Comprender el concepto de «seyag laTorá» (cerco protector de la Torá) en Pirkei Avot 1:1.',
      'Leer las antítesis éticas del siglo I como intensificación preventiva y no como abolición de la ley.',
    ],
    keyTerms: [
      {
        hebrew: 'לְקַיֵּם',
        transliteration: 'Lekayem',
        meaning: 'Sostener, confirmar, dar plena vigencia práctica a un mandamiento de la Torá.',
      },
      {
        hebrew: 'לְבַטֵּל',
        transliteration: 'Levatel',
        meaning: 'Invalidar, anular o despojar de vigencia una norma mediante una interpretación incorrecta.',
      },
      {
        hebrew: 'סְיָג לַתּוֹרָה',
        transliteration: 'Seyag laTorá',
        meaning: '«Cerco alrededor de la Torá»: medida preventiva de los Sabios para evitar acercarse a la transgresión.',
      },
    ],
    sections: [
      {
        heading: '1. El lenguaje jurídico detrás de «no he venido a abrogar sino a cumplir»',
        paragraphs: [
          'En español moderno, la palabra «cumplir» suele entenderse como «dar por terminado un contrato para que deje de regir». En el hebreo rabínico del Segundo Templo ocurría exactamente lo opuesto: los verbos levatel («anular») y lekayem («sostener», «confirmar») eran términos técnicos de la casa de estudio.',
          'Cuando un sabio afirmaba que venía a lekayem la Torá, declaraba que su interpretación consolidaba la vigencia eterna de cada precepto —hasta la letra más pequeña (yod) y su trazo ornamental (kotz)— frente a lecturas que la debilitaban.',
        ],
        quote: {
          source: 'Pirkei Avot 4:9',
          hebrew: 'כָּל הַמְקַיֵּם אֶת הַתּוֹרָה מֵעֹנִי סוֹפוֹ לְקַיְּמָהּ מֵעֹשֶׁר',
          transliteration: 'Kol hamekayem et haTorá meoní sofó lekayemá meósher',
          translation: '«Todo aquel que sostiene y cumple la Torá en la pobreza, terminará sosteniéndola en la abundancia.»',
          commentary:
            'El verbo lekayem designa la fidelidad práctica que mantiene viva la Torá en toda circunstancia, jamás su cancelación.',
        },
      },
      {
        heading: '2. La cerca de la Torá (Seyag laTorá) y la ética preventiva',
        paragraphs: [
          'La primera enseñanza de los Hombres de la Gran Asamblea en Pirkei Avot 1:1 incluye el mandato: «Hagan un cerco alrededor de la Torá». Un cerco no reemplaza el jardín; lo protege colocando un límite ético anterior al borde de la caída.',
          'Bajo esta luz rabínica, advertir contra la ira humillante para proteger el mandamiento «no asesinarás», o cuidar la mirada para proteger la fidelidad matrimonial, constituye un ejemplo clásico de seyag laTorá: radicalización ética que refuerza el mandamiento desde la raíz del corazón.',
        ],
        quote: {
          source: 'Pirkei Avot 1:1',
          hebrew: 'הֱווּ מְתוּנִים בַּדִּין, וְהַעֲמִידוּ תַלְמִידִים הַרְבֵּה, וַעֲשׂוּ סְיָג לַתּוֹרָה',
          transliteration: 'Hevú metunim badín, vehaamidu talmidim harbé, vaasú seyag laTorá',
          translation: '«Sean prudentes en el juicio, formen muchos discípulos y hagan un cerco alrededor de la Torá.»',
          commentary:
            'Lejos de oponerse a la tradición rabínica, la prevención interior de la transgresión coincide con el método formativo del musar y de los Sabios.',
        },
      },
      {
        heading: '3. Precisión filológica contra malentendidos teológicos',
        paragraphs: [
          'Recuperar el sentido hebreo de lekayem devuelve coherencia interna a los textos del siglo I y disipa falsas oposiciones entre «letra» y «espíritu»: en el judaísmo, la letra de la mitzvá es el cuerpo concreto que da realidad a la intención interior.',
        ],
      },
    ],
    practicalTakeaway:
      'El «cerco protector» (seyag) en la vida diaria significa cuidar los pequeños hábitos del habla, la ira y la atención mucho antes de cruzar un límite grave.',
    reflectionQuestions: [
      '¿Qué diferencia decisiva existe entre entender «cumplir» como terminar una norma y entender lekayem como sostenerla?',
      '¿Cómo explica el concepto de seyag laTorá (Avot 1:1) la prevención de la ira o del engaño antes del acto externo?',
      '¿Por qué el dominio de la terminología hebrea previene lecturas antagónicas entre ética interior y halajá?',
    ],
  },

  'galileo-ep6-violo-la-ley': {
    thesis:
      'Los debates sobre sanidad en Shabat no representan una ruptura con la ley judía, sino una discusión clásica dentro de la halajá en torno al principio de pikuaj néfesh: la preservación de la vida y la dignidad humana.',
    objectives: [
      'Estudiar el fundamento bíblico y rabínico del principio de pikuaj néfesh (Vayikrá 18:5, Yomá 85b).',
      'Analizar la máxima de la Mejiltá sobre el Shabat entregado al ser humano.',
      'Diferenciar entre transgredir una prohibición bíblica y debatir los alcances de la asistencia médica o verbal en Shabat.',
    ],
    keyTerms: [
      {
        hebrew: 'פִּקּוּחַ נֶפֶשׁ',
        transliteration: 'Pikuaj Néfesh',
        meaning: 'Principio halájico supremo según el cual salvar una vida humana prevalece sobre casi toda norma, incluido el Shabat.',
        glossaryQuery: 'Pikuaj Néfesh',
      },
      {
        hebrew: 'שַׁבָּת',
        transliteration: 'Shabat',
        meaning: 'Séptimo día consagrado al descanso, la familia, la oración y el estudio de la Torá.',
        glossaryQuery: 'Shabat',
      },
      {
        hebrew: 'וָחַי בָּהֶם',
        transliteration: 'Vajái bahem',
        meaning: '«Y vivirá por medio de ellos» (Vayikrá 18:5): los mandamientos fueron dados para la vida, no para la muerte.',
      },
    ],
    sections: [
      {
        heading: '1. «El Shabat ha sido entregado a ustedes»: una enseñanza rabínica clásica',
        paragraphs: [
          'Una de las frases más célebres del siglo I —«el Shabat fue hecho por causa del hombre, y no el hombre por causa del Shabat»— suele presentarse erróneamente como una ruptura frente al judaísmo. En realidad, aparece casi palabra por palabra en la Mejiltá de Rabí Ishmael y en el Talmud Bavlí (Yomá 85b) en labios de Rabí Shimón ben Menasyá.',
          'La halajá del Shabat jamás fue concebida como una carga fría que antepone el ritual al sufrimiento humano; su centro es la celebración de la vida creada por Dios.',
        ],
        quote: {
          source: 'Talmud Bavlí, Yomá 85b (Mejiltá Ki Tisá)',
          hebrew: 'לָכֶם שַׁבָּת מְסוּרָה וְלֹא אַתֶּם מְסוּרִים לַשַּׁבָּת',
          transliteration: 'Lajem Shabat mesurá veló atem mesurim laShabat',
          translation: '«El Shabat les ha sido entregado a ustedes, y no ustedes entregados al Shabat.»',
          commentary:
            'Los Sabios derivan de Shemot 31:14 y Vayikrá 18:5 que preservar la vida suspende el Shabat: «profana un Shabat por él para que pueda guardar muchos Shabatot».',
        },
      },
      {
        heading: '2. ¿Qué ocurría realmente en las sanidades mediante palabras?',
        paragraphs: [
          'Un análisis halájico riguroso revela además un detalle notable: en los relatos de sanidad del siglo I, hablar, bendecir o extender la mano no viola ninguna de las treinta y nueve labores prohibidas (melajot) de la Torá. Las discusiones giraban en torno a decretos preventivos rabínicos sobre remedios en casos sin peligro inmediato de muerte.',
          'Además, el argumento «si la circuncisión (Brit Milá) en el octavo día desplaza el Shabat, cuánto más la curación de todo el cuerpo» emplea el clásico razonamiento rabínico kal vajómer (de lo menor a lo mayor), documentado también en Tosefta Shabat 15:16.',
        ],
        quote: {
          source: 'Vayikrá 18:5 · Talmud Bavlí, Yomá 85b',
          hebrew: 'אֲשֶׁר יַעֲשֶׂה אֹתָם הָאָדָם וָחַי בָּהֶם — וְלֹא שֶׁיָּמוּת בָּהֶם',
          transliteration: 'Asher yaasé otam haadam vajái bahem — veló sheyamut bahem',
          translation: '«Los cuales si el ser humano cumpliere, vivirá por ellos — y no que muera a causa de ellos.»',
          commentary:
            'Esta glosa de Shmuel en el Talmud consolida el carácter humanista y vital de toda la jurisprudencia judía.',
        },
      },
      {
        heading: '3. Santidad del tiempo y compasión inseparable',
        paragraphs: [
          'Comprender el Shabat desde la halajá desmonta el falso dilema entre observancia y misericordia: guardar el Shabat con alegría incluye honrar la vida, aliviar la angustia y sostener la dignidad de cada persona.',
        ],
      },
    ],
    practicalTakeaway:
      'Estudiar halajá con profundidad revela la sensibilidad humana que habita dentro de las normas: la ley judía protege tanto la santidad del tiempo como el valor supremo de cada vida.',
    reflectionQuestions: [
      '¿Qué coincidencia textual existe entre la enseñanza sobre el Shabat en el siglo I y la Mejiltá / Yomá 85b?',
      '¿Por qué el principio de pikuaj néfesh demuestra que el debate era interno a la halajá y no una abolición del Shabat?',
      '¿Cómo se utiliza el argumento rabínico kal vajómer en la comparación entre el Brit Milá y la sanidad en Shabat?',
    ],
  },

  'galileo-ep7-maljut-shamayim': {
    thesis:
      '«Maljut Shamayim» (Reino de los Cielos) no designa un escape geográfico fuera de la tierra, sino una expresión litúrgica judía —presente cada día en el Shemá y el Alenu— para aceptar la soberanía moral de Dios en la historia.',
    objectives: [
      'Traducir el término «Shamayim» (Cielos) como metonimia reverente del Nombre Divino en el hebreo rabínico.',
      'Conectar Maljut Shamayim con el recitado diario del Shemá Israel en Mishná Berajot 2:2.',
      'Comprender la dimensión ética, comunitaria y terrenal de la reparación del mundo en la liturgia judía.',
    ],
    keyTerms: [
      {
        hebrew: 'מַלְכוּת שָׁמַיִם',
        transliteration: 'Maljut Shamayim',
        meaning: 'Soberanía de Dios reconocida activamente mediante la ética, la justicia y las mitzvot.',
        glossaryQuery: 'Maljut Shamayim',
      },
      {
        hebrew: 'עֹל מַלְכוּת שָׁמַיִם',
        transliteration: 'Ol Maljut Shamayim',
        meaning: '«Yugo de la soberanía del Cielo»: aceptación consciente de Dios al recitar el Shemá.',
      },
      {
        hebrew: 'שְׁמַע יִשְׂרָאֵל',
        transliteration: 'Shemá Israel',
        meaning: 'Proclamación central diaria de la unidad y soberanía del Creador (Devarim 6:4).',
        glossaryQuery: 'Shemá',
      },
    ],
    sections: [
      {
        heading: '1. Por qué los Sabios decían «Cielos» al hablar de Dios',
        paragraphs: [
          'En el hebreo del Segundo Templo, el respeto hacia el Nombre Divino llevó a los Sabios a emplear la palabra Shamayim («Cielos») como sinónimo reverente de Dios —de ahí expresiones como Yirat Shamayim («temor del Cielo») o Leshem Shamayim («en aras del Cielo»).',
          'Por ello, Maljut Shamayim nunca significó «un reino ubicado entre las nubes al que se huye tras la muerte», sino el reinado efectivo de Dios cuando el ser humano orienta su voluntad, su sociedad y su conducta diaria hacia la justicia y la verdad.',
        ],
        quote: {
          source: 'Mishná Berajot 2:2',
          hebrew: 'כְּדֵי שֶׁיְּקַבֵּל עָלָיו עֹל מַלְכוּת שָׁמַיִם תְּחִלָּה, וְאַחַר כָּךְ יְקַבֵּל עָלָיו עֹל מִצְוֹת',
          transliteration: 'Kedéi sheyekabel alav ol Maljut Shamayim tejilá, veajar kaj yekabel alav ol mitzvot',
          translation: '«Para que la persona acepte primero sobre sí el yugo de la soberanía del Cielo, y después acepte sobre sí el yugo de los mandamientos.»',
          commentary:
            'Rabí Yehoshúa ben Korjá explica por qué la primera sección del Shemá precede a la segunda: toda ética auténtica nace de reconocer que no somos dueños absolutos del mundo, sino servidores responsables ante el Creador.',
        },
      },
      {
        heading: '2. Alenu Leshabéaj: reparar el mundo bajo la soberanía divina',
        paragraphs: [
          'Al finalizar cada servicio diario —mañana, tarde y noche—, la comunidad judía recita la oración Alenu Leshabéaj, que expresa la esperanza última de Israel: «reparar el mundo bajo la soberanía del Todopoderoso» (letakén olam bemaljut Shadái).',
          'Esta visión rechaza el dualismo platónico que desprecia el cuerpo o la materia. La tierra, el trabajo honesto, la familia y la justicia social son el escenario mismo donde se manifiesta Maljut Shamayim.',
        ],
        quote: {
          source: 'Sidur · Alenu Leshabéaj (Zejaryá 14:9)',
          hebrew: 'לְתַקֵּן עוֹלָם בְּמַלְכוּת שַׁדַּי ... בַּיּוֹם הַהוּא יִהְיֶה יְיָ אֶחָד וּשְׁמוֹ אֶחָד',
          transliteration: 'Letakén olam bemaljut Shadái... bayom hahú yihyé Adonái ejad ushmó ejad',
          translation: '«Reparar el mundo bajo la soberanía del Todopoderoso... En aquel día el Eterno será Uno y Su Nombre Uno.»',
          commentary:
            'La meta final de la historia en el pensamiento judío no es abandonar la creación, sino sanarla y elevarla.',
        },
      },
      {
        heading: '3. El «yugo» como liberación interior',
        paragraphs: [
          'Aceptar el yugo de Maljut Shamayim libera al ser humano de someterse a ídolos modernos —el poder, el prestigio o la ansiedad— al situar su dignidad y su propósito bajo un horizonte eterno.',
        ],
      },
    ],
    practicalTakeaway:
      'Cada vez que recites o leas el Shemá, detente unos segundos para asumir de manera consciente tu responsabilidad ética en las decisiones concretas del día.',
    reflectionQuestions: [
      '¿Qué cambia en la lectura del siglo I al comprender que Shamayim es una forma reverente de referirse a Dios?',
      '¿Por qué Mishná Berajot 2:2 coloca la aceptación de Maljut Shamayim antes del cumplimiento de las mitzvot?',
      '¿Cómo contrasta la esperanza de Alenu Leshabéaj con la idea de escapar del mundo material?',
    ],
  },

  'galileo-ep8-fisica-espiritual-milagros': {
    thesis:
      'La Torá y la Mishná trazan una frontera nítida entre la hechicería prohibida (kishuf) —que pretende manipular fuerzas ocultas— y la tefilá intercesora de los sabios, que atribuye toda sanidad únicamente a la voluntad del Creador.',
    objectives: [
      'Distinguir las categorías legales de Devarim 18 y Mishná Sanhedrín 7 sobre prácticas prohibidas.',
      'Comprender cómo entendía el mundo antiguo los prodigios y por qué en el judaísmo un milagro nunca invalida la Torá.',
      'Analizar el criterio de Devarim 13: fidelidad doctrinal y ética por encima de cualquier signo extraordinario.',
    ],
    keyTerms: [
      {
        hebrew: 'כִּשּׁוּף',
        transliteration: 'Kishuf',
        meaning: 'Práctica mágica o hechicería prohibida por la Torá (Devarim 18:10).',
      },
      {
        hebrew: 'תְּפִלָּה',
        transliteration: 'Tefilá',
        meaning: 'Oración consciente que reconoce la dependencia absoluta del ser humano respecto de Dios.',
        glossaryQuery: 'Tefilá',
      },
      {
        hebrew: 'אוֹת וּמוֹפֵת',
        transliteration: 'Ot uMofet',
        meaning: '«Señal y prodigio»: en Devarim 13, nunca sustituyen la fidelidad al Pacto del Sinaí.',
      },
    ],
    sections: [
      {
        heading: '1. La frontera bíblica frente a la magia en el Mediterráneo antiguo',
        paragraphs: [
          'En el mundo grecorromano del siglo I abundaban encantadores itinerantes, amuletos y fórmulas esotéricas. Frente a esa cultura, la Torá (Devarim 18:10–13) prohíbe tajantemente la adivinación, el augurio y la hechicería, exigiendo en su lugar tamim —integridad confiada ante el Eterno.',
          'Cuando surgían acusaciones de hechicería en polémicas antiguas, se buscaba desacreditar a un rival situándolo fuera de los límites de Devarim 18; por el contrario, la tradición de los jasidim insistía en que el poder no reside en fórmulas secretas, sino en la súplica humilde a Dios.',
        ],
        quote: {
          source: 'Devarim 18:13',
          hebrew: 'תָּמִים תִּהְיֶה עִם יְיָ אֱלֹהֶיךָ',
          transliteration: 'Tamim tihyé im Adonái Elohéja',
          translation: '«Íntegro serás con el Eterno, tu Dios.»',
          commentary:
            'Rashí explica: camina delante de Él con sencillez y confianza, sin buscar controlar el futuro mediante artes ocultas.',
        },
      },
      {
        heading: '2. El principio de Devarim 13 y el pensamiento del Rambam',
        paragraphs: [
          'En el judaísmo clásico, un hecho extraordinario nunca sirve por sí solo para validar una enseñanza teológica ni para abrogar un mandamiento de la Torá. Devarim 13 establece con claridad meridiana que incluso si alguien presentara una señal portentosa, la piedra de toque permanece inalterable: la fidelidad al Dios Uno y a Su Torá.',
          'Rambam (Hiljot Yesodei HaTorá 8:1) subraya que la fe de Israel no se funda en prodigios aislados, sino en la revelación histórica pública del Sinaí y en la coherencia moral de la Torá.',
        ],
        quote: {
          source: 'Rambam, Hiljot Yesodei HaTorá 8:1',
          hebrew: 'מֹשֶׁה רַבֵּנוּ לֹא הֶאֱמִינוּ בּוֹ יִשְׂרָאֵל מִפְּנֵי הָאוֹתוֹת שֶׁעָשָׂה',
          transliteration: 'Moshé Rabenu lo heeminu bo Israel mipnéi haotot sheasá',
          translation: '«Israel no confió en Moshé nuestro maestro únicamente a causa de las señales que realizó.»',
          commentary:
            'La espiritualidad judía madura desconfía del sensacionalismo y busca solidez textual, ética y comunitaria.',
        },
      },
      {
        heading: '3. Dignidad espiritual en lo cotidiano',
        paragraphs: [
          'Más que perseguir lo espectacular, el Beit Midrash enseña a reconocer el milagro sostenido de la creación diaria, el valor de la medicina legítima y la serenidad de una tefilá honesta.',
        ],
      },
    ],
    practicalTakeaway:
      'Evalúa toda enseñanza espiritual por su fidelidad a las fuentes, su claridad racional y sus frutos éticos, nunca por el sensacionalismo.',
    reflectionQuestions: [
      '¿Qué diferencia fundamental existe entre el kishuf prohibido en Devarim 18 y la oración intercesora de los Sabios?',
      '¿Por qué Devarim 13 y Rambam enseñan que los prodigios no son el fundamento último de la emuná?',
      '¿Cómo nos invita la palabra tamim (integridad) a cultivar una espiritualidad serena y madura?',
    ],
  },

  'galileo-ep9-mafia-del-templo': {
    thesis:
      'El propio Talmud (Pesajim 57a) y la Tosefta documentan severas críticas rabínicas contra la corrupción de ciertas familias sacerdotales impuestas por Roma, iluminando la tensión política en la Jerusalén de Pésaj.',
    objectives: [
      'Distinguir entre la santidad del Templo (Beit HaMikdash) y la corrupción política de sumos sacerdotes designados por el poder imperial.',
      'Estudiar la célebre lamentación talmúdica de Pesajim 57a contra las casas aristocráticas sacerdotales.',
      'Comprender por qué los fariseos no formaban bloque con la oligarquía saducea del Templo.',
    ],
    keyTerms: [
      {
        hebrew: 'בֵּית הַמִּקְדָּשׁ',
        transliteration: 'Beit HaMikdash',
        meaning: 'El Santo Templo de Jerusalén, corazón espiritual y de peregrinación de todo Israel.',
      },
      {
        hebrew: 'צְדוּקִים',
        transliteration: 'Tzedukim (Saduceos)',
        meaning: 'Élite sacerdotal y política de Jerusalén, frecuentemente alineada con la administración romana.',
      },
      {
        hebrew: 'פֶּסַח',
        transliteration: 'Pésaj',
        meaning: 'Fiesta de la liberación que congregaba multitudes en Jerusalén bajo estrecha vigilancia imperial.',
      },
    ],
    sections: [
      {
        heading: '1. La voz crítica del propio Talmud en Pesajim 57a',
        paragraphs: [
          'Durante el siglo I, el sumo sacerdocio dejó de heredarse conforme al orden tradicional y pasó a ser nombrado y depuesto por los gobernadores romanos en función de intereses políticos. Familias acaudaladas como las casas de Boetos, Janín (Anás), Katros e Ishmael ben Piabí concentraron poder económico y judicial.',
          'Lejos de encubrir estos abusos, el propio Talmud Bavlí preserva un poema de protesta recitado en los atrios de Jerusalén denunciando el nepotismo y la violencia de sus servidores.',
        ],
        quote: {
          source: 'Talmud Bavlí, Pesajim 57a',
          hebrew: 'אוֹי לִי מִבֵּית חָנִין, אוֹי לִי מִלְּחִישָׁתָן... שֶׁהֵם כֹּהֲנִים גְּדוֹלִים וּבְנֵיהֶם גִּזְבָּרִין',
          transliteration: 'Oi li miBeit Janín, oi li milejishatan... shehem kohanim guedolim uveneihem guizbarín',
          translation: '«¡Ay de mí por la casa de Janín, ay de mí por sus intrigas! Porque ellos son sumos sacerdotes, sus hijos tesoreros y sus yernos administradores...»',
          commentary:
            'Esta fuente rabínica demuestra que la protesta contra los abusos administrativos en los atrios del Templo era compartida por los Sabios y el pueblo devoto.',
        },
      },
      {
        heading: '2. El silencio de los fariseos durante la crisis de Pésaj',
        paragraphs: [
          'Un detalle histórico decisivo es que en los relatos sobre los incidentes en el atrio del Templo y el arresto en Jerusalén, el conflicto directo se produce con la guardia del Templo y la aristocracia saducea vinculada a Caifás —no con las academias fariseas.',
          'Durante Pésaj, Jerusalén multiplicaba su población con peregrinos de Galilea y la diáspora. Cualquier alteración en los patios del Templo disparaba la alarma inmediata tanto del procurador romano en la fortaleza Antonia como de la élite sacerdotal que temía represalias masivas.',
        ],
        quote: {
          source: 'Yeshayahu 56:7',
          hebrew: 'כִּי בֵיתִי בֵּית־תְּפִלָּה יִקָּרֵא לְכָל־הָעַמִּים',
          transliteration: 'Ki beití beit-tefilá yikaré lejol-haamim',
          translation: '«Porque Mi Casa será llamada Casa de oración para todos los pueblos.»',
          commentary:
            'El ideal profético de Yeshayahu —nombre que inspira a Beit LaAmim— chocaba frontalmente con la mercantilización del poder político.',
        },
      },
      {
        heading: '3. Diferenciar instituciones sagradas de abusos humanos',
        paragraphs: [
          'La tradición judía enseña a sostener el amor por Jerusalén y por la santidad del servicio divino sin perder la lucidez ética para denunciar la corrupción cuando el poder se desvía de su propósito.',
        ],
      },
    ],
    practicalTakeaway:
      'Leer fuentes históricas paralelas (Talmud, Tosefta y Josefo) evita culpar a todo un pueblo o a una escuela espiritual por decisiones de una élite política.',
    reflectionQuestions: [
      '¿Qué denuncia concreta registra el Talmud en Pesajim 57a sobre las casas sacerdotales nombradas por Roma?',
      '¿Por qué resulta históricamente erróneo confundir a los fariseos con la aristocracia saducea del Templo?',
      '¿Qué visión del Templo proyecta Yeshayahu 56:7 frente a las tensiones políticas del siglo I?',
    ],
  },

  'galileo-ep10-mishna-vs-caifas': {
    thesis:
      'Contrastado con las estrictas garantías procesales del tratado Mishná Sanhedrín, el interrogatorio nocturno en casa de Caifás no cumple los requisitos de un juicio capital judío y responde a una audiencia política de entrega a Roma.',
    objectives: [
      'Conocer las garantías procesales de Mishná Sanhedrín 4:1 en causas capitales (dinéi nefashot).',
      'Identificar la severa restricción rabínica frente a la pena capital en Mishná Makot 1:10.',
      'Diferenciar un juicio halájico formal del Sanhedrín de una audiencia política extraordinaria bajo ocupación romana.',
    ],
    keyTerms: [
      {
        hebrew: 'דִּינֵי נְפָשׁוֹת',
        transliteration: 'Dinéi Nefashot',
        meaning: 'Causas capitales sometidas en la ley judía a salvaguardas extremas a favor del acusado.',
      },
      {
        hebrew: 'לִשְׁכַּת הַגָּזִית',
        transliteration: 'Lishkat HaGazit',
        meaning: 'Cámara de Piedra Tallada en el Templo, única sede válida para juicios capitales del Sanhedrín.',
      },
      {
        hebrew: 'עֵדִים זְמָמִים',
        transliteration: 'Drishá vaJakirá',
        meaning: 'Interrogatorio riguroso de testigos independientes; cualquier contradicción anula el testimonio.',
      },
    ],
    sections: [
      {
        heading: '1. Las garantías del derecho penal judío en Mishná Sanhedrín 4:1',
        paragraphs: [
          'El tratado Sanhedrín de la Mishná consagra un sistema de garantías procesales sorprendentemente avanzado para la Antigüedad. En causas capitales (dinéi nefashot), el tribunal solo podía sesionar de día y en la Cámara de Piedra Tallada del Templo; estaba prohibido juzgar de noche, en víspera de Shabat o en víspera de festividad.',
          'Además, una sentencia condenatoria no podía emitirse el mismo día del juicio —exigía una noche de reflexión y ayuno de los jueces—, requería al menos dos testigos presenciales sin contradicciones y prohibía condenar a alguien por autoincriminación.',
        ],
        quote: {
          source: 'Mishná Sanhedrín 4:1',
          hebrew: 'דִּינֵי נְפָשׁוֹת דָּנִין בַּיּוֹם וְגוֹמְרִין בַּיּוֹם... אֵין דָּנִין לֹא בְּעֶרֶב שַׁבָּת וְלֹא בְּעֶרֶב יוֹם טוֹב',
          transliteration: 'Dinéi nefashot danín bayom vegomrín bayom... ein danín lo beérev Shabat veló beérev Yom Tov',
          translation: '«Las causas capitales se juzgan de día y se concluyen de día... No se juzga ni en víspera de Shabat ni en víspera de festividad.»',
          commentary:
            'Casi cada rasgo de la sesión nocturna ante Caifás —noche, domicilio privado, víspera de Pésaj, testimonios contradictorios— viola abiertamente el procedimiento judicial judío.',
        },
      },
      {
        heading: '2. La aversión de los Sabios hacia la pena capital',
        paragraphs: [
          'Lejos de ser un tribunal sediento de condenas, el derecho rabínico clásico restringió al máximo la ejecución capital hasta hacerla casi inaplicable. La famosa declaración de Mishná Makot refleja el peso moral con el que los Sabios protegían toda vida humana.',
        ],
        quote: {
          source: 'Mishná Makot 1:10',
          hebrew: 'סַנְהֶדְרִין הַהוֹרֶגֶת אֶחָד בְּשָׁבוּעַ נִקְרֵאת חוֹבְלָנִית',
          transliteration: 'Sanhedrín hahoréguet ejad beshavúa nikret jovelanit',
          translation: '«Un Sanhedrín que ejecuta a una persona una vez cada siete años es llamado destructivo.»',
          commentary:
            'Rabí Elazar ben Azaryá añade: «incluso una vez cada setenta años»; Rabí Tarfón y Rabí Akiva declararon que, de haber estado en el Sanhedrín, jamás se habría ejecutado a nadie.',
        },
      },
      {
        heading: '3. Audiencia política bajo ocupación imperial',
        paragraphs: [
          'El Talmud (Sanhedrín 41a) confirma además que cuarenta años antes de la destrucción del Templo, Roma ya había retirado al Sanhedrín la jurisdicción sobre causas capitales. Lo ocurrido ante Caifás fue una indagación política apresurada para entregar un expediente de sedición ante el prefecto romano.',
        ],
      },
    ],
    practicalTakeaway:
      'Conocer las fuentes jurídicas de la Mishná ilumina el profundo respeto del judaísmo por la dignidad humana y desarma siglos de lecturas históricas imprecisas.',
    reflectionQuestions: [
      '¿Qué requisitos concretos de Mishná Sanhedrín 4:1 quedaban incumplidos en una audiencia nocturna en víspera de Pésaj?',
      '¿Qué revela Mishná Makot 1:10 sobre la postura moral de los Sabios frente a la pena capital?',
      '¿Por qué el retiro romano del poder capital (Sanhedrín 41a) explica la entrega directa a Poncio Pilato?',
    ],
  },

  'galileo-ep11-por-que-crucificado': {
    thesis:
      'La crucifixión era un método de ejecución exclusivamente imperial romano reservado a esclavos rebeldes y acusados de sedición política (crimen maiestatis), jamás una pena de la ley judía.',
    objectives: [
      'Conocer el perfil histórico de Poncio Pilato en Filón de Alejandría y Flavio Josefo.',
      'Comprender el significado político del cargo romano «Rey de los Judíos» como delito de sedición.',
      'Distinguir las penas históricas de la ley judía frente a la práctica penal del Imperio Romano.',
    ],
    keyTerms: [
      {
        hebrew: 'מַלְכוּת רוֹמִי',
        transliteration: 'Maljut Romí',
        meaning: 'El poder imperial de Roma en Judea, celoso de cualquier título real o agitación en Pésaj.',
      },
      {
        hebrew: 'צְלִיבָה',
        transliteration: 'Tzelivá (Crucifixión)',
        meaning: 'Pena pública romana de disuasión imperial, completamente ajena a la halajá judía.',
      },
      {
        hebrew: 'דִּין מוֹרֵד בַּמַּלְכוּת',
        transliteration: 'Sedición (Perduellio)',
        meaning: 'Delito político romano castigado sumariamente por los prefectos provinciales.',
      },
    ],
    sections: [
      {
        heading: '1. Poncio Pilato según las fuentes contemporáneas',
        paragraphs: [
          'Las fuentes históricas independientes del siglo I —especialmente Filón de Alejandría (Legatio ad Gaium) y Flavio Josefo— retratan a Poncio Pilato de una manera muy distinta a la imagen vacilante popularizada tardíamente. Pilato gobernó Judea del 26 al 36 e.c. con mano implacable, provocando matanzas de peregrinos y enfrentamientos repetidos hasta ser destituido por Roma por exceso de crueldad.',
          'En la mentalidad de un prefecto romano en Judea durante Pésaj, cualquier figura popular aclamada con expectativas mesiánicas constituía una amenaza política inmediata contra la autoridad de Tiberio César.',
        ],
        quote: {
          source: 'Filón de Alejandría, Legatio ad Gaium 302',
          translation: '«Pilato era inflexible, obstinado y de carácter despiadado... responsable de sobornos, atropellos, violencias y ejecuciones reiteradas sin juicio legal.»',
          commentary:
            'El testimonio contemporáneo de Filón confirma que Pilato actuaba con autonomía despótica para sofocar cualquier chispa política.',
        },
      },
      {
        heading: '2. El titulus crucis: una acusación estrictamente romana',
        paragraphs: [
          'En las ejecuciones romanas, el cartel colocado sobre el condenado (titulus) anunciaba el delito por el cual el Imperio lo ejecutaba como escarmiento público. La inscripción «Rey de los Judíos» no es una categoría teológica rabínica —ni un delito en la Torá—; es la fórmula jurídica exacta de sedición contra el César.',
          'Además, la ley judía nunca conoció la crucifixión como método judicial; la crucifixión fue el instrumento con el que Roma ejecutó a miles de judíos durante el siglo I.',
        ],
        quote: {
          source: 'Devarim 21:22–23 (principio de dignidad humana)',
          hebrew: 'לֹא־תָלִין נִבְלָתוֹ עַל־הָעֵץ כִּי־קָבוֹר תִּקְבְּרֶנּוּ בַּיּוֹם הַהוּא',
          transliteration: 'Lo talín nivlató al haetz ki kavor tikberenu bayom hahú',
          translation: '«No dejarás su cuerpo durante la noche, sino que ciertamente lo sepultarás en aquel mismo día.»',
          commentary:
            'La Torá protege la dignidad de la imagen divina incluso en la muerte, en radical contraste con la crueldad exhibicionista de la crucifixión romana.',
        },
      },
      {
        heading: '3. Claridad histórica para sanar la memoria',
        paragraphs: [
          'Reconocer el carácter estrictamente imperial y romano de la crucifixión devuelve rigor a la historia del siglo I y desactiva la falsa narrativa que desplazó la culpa del Imperio hacia el pueblo sometido.',
        ],
      },
    ],
    practicalTakeaway:
      'En historia antigua, el tipo de condena y la autoridad que la ejecuta revelan de forma objetiva qué poder político tomó la decisión.',
    reflectionQuestions: [
      '¿Cómo contrasta el retrato histórico de Pilato en Filón y Josefo con las representaciones posteriores?',
      '¿Por qué el método de la crucifixión y el título «Rey de los Judíos» prueban que se trató de un proceso político romano?',
      '¿Qué postura ética expresa Devarim 21:23 respecto a la dignidad del cuerpo humano?',
    ],
  },

  'galileo-ep12-mito-deicidio': {
    thesis:
      'La acusación colectiva de «deicidio» surgió gradualmente entre los siglos II y IV cuando comunidades no judías buscaron distanciarse de las revueltas judías contra Roma y obtener legitimidad dentro del Imperio.',
    objectives: [
      'Rastrear el contexto geopolítico tras la destrucción del Templo (70 e.c.) y la revuelta de Bar Kojvá (132–135 e.c.).',
      'Analizar cómo el desplazamiento narrativo exoneró progresivamente a Roma mientras culpabilizaba a Israel.',
      'Conocer el principio ético bíblico de responsabilidad individual (Devarim 24:16, Yejezkel 18:20).',
    ],
    keyTerms: [
      {
        hebrew: 'חֻרְבַּן הַבַּיִת',
        transliteration: 'Jurbán HaBayit',
        meaning: 'Destrucción del Segundo Templo en el año 70 e.c., punto de inflexión de la historia antigua.',
      },
      {
        hebrew: 'אַחֲרָיוּת אִישִׁית',
        transliteration: 'Ajarayut Ishit',
        meaning: 'Responsabilidad moral individual establecida por la Torá y los Profetas.',
      },
      {
        hebrew: 'זִכָּרוֹן הִיסְטוֹרִי',
        transliteration: 'Zikarón Histori',
        meaning: 'Memoria histórica rigurosa necesaria para desmontar prejuicios heredados.',
      },
    ],
    sections: [
      {
        heading: '1. Política imperial y desplazamiento de la culpa',
        paragraphs: [
          'Tras la guerra judeo-romana del año 70 y el aplastamiento de la revuelta de Bar Kojvá en el 135, mostrarse simpatizante de un líder ejecutado por Roma por sedición resultaba políticamente peligroso dentro del Imperio. A medida que el movimiento se expandió en el mundo grecorromano, sus textos y apologistas tendieron a suavizar la imagen del procurador romano y a cargar el peso dramático sobre «los judíos» como bloque indiferenciado.',
          'Autores del siglo II como Melitón de Sardes formularon por primera vez la acusación retórica de «deicidio», una noción tan absurda desde el punto de vista histórico como devastadora en sus consecuencias durante dieciocho siglos.',
        ],
        quote: {
          source: 'Devarim 24:16',
          hebrew: 'לֹא־יוּמְתוּ אָבוֹת עַל־בָּנִים וּבָנִים לֹא־יוּמְתוּ עַל־אָבוֹת אִישׁ בְּחֶטְאוֹ יוּמָתוּ',
          transliteration: 'Lo yumtú avot al banim uvanim lo yumtú al avot, ish bejetó yumatu',
          translation: '«No morirán los padres por los hijos ni los hijos morirán por los padres; cada persona responderá por su propia falta.»',
          commentary:
            'El principio bíblico de responsabilidad personal prohíbe tajantemente toda culpa colectiva o hereditaria contra un pueblo entero.',
        },
      },
      {
        heading: '2. El absurdo histórico de la culpa colectiva',
        paragraphs: [
          'En el siglo I, la inmensa mayoría del pueblo judío vivía en Galilea, Babilonia, Alejandría, Asia Menor y aldeas remotas que jamás presenciaron ni conocieron los hechos de Jerusalén. Incluso dentro de Jerusalén, el propio Yeshúa, su familia y sus discípulos eran judíos observantes.',
          'Atribuir responsabilidad colectiva a generaciones enteras por una ejecución romana contradice simultáneamente la historia documental y la ética de Yejezkel 18.',
        ],
        quote: {
          source: 'Yejezkel 18:20',
          hebrew: 'בֵּן לֹא־יִשָּׂא בַּעֲוֺן הָאָב וְאָב לֹא־יִשָּׂא בַּעֲוֺן הַבֵּן',
          transliteration: 'Ben lo yisá baavón haav veav lo yisá baavón habén',
          translation: '«El hijo no cargará con la falta del padre, ni el padre cargará con la falta del hijo.»',
          commentary:
            'El estudio honesto de la historia es una forma concreta de reparación moral contra mitos que produjeron odio y violencia.',
        },
      },
      {
        heading: '3. Estudiar para construir verdad y respeto',
        paragraphs: [
          'Conocer cómo se fabricó este mito permite a estudiantes judíos y no judíos desactivar prejuicios con serenidad, datos verificables y apego a las fuentes.',
        ],
      },
    ],
    practicalTakeaway:
      'Cuando escuches una generalización contra un pueblo entero, recuerda las dos preguntas del historiador: ¿quién gobernaba realmente y qué interés político tenía el relato tardío?',
    reflectionQuestions: [
      '¿Qué contexto político tras los años 70 y 135 incentivó que se suavizara el papel de Roma en los relatos tardíos?',
      '¿Por qué Devarim 24:16 y Yejezkel 18:20 descartan de raíz cualquier concepto de culpa colectiva?',
      '¿Qué papel cumple el estudio histórico riguroso en la prevención del antisemitismo?',
    ],
  },

  'galileo-ep13-bnei-noaj': {
    thesis:
      'La tradición judía jamás exigió que toda la humanidad se convirtiera al judaísmo para tener dignidad ante Dios: el marco talmúdico de los Bnei Noaj y los Yirei Shamayim ofrece un pacto ético universal plenamente arraigado en la Torá.',
    objectives: [
      'Estudiar las Siete Leyes Universales de los Bnei Noaj en Tosefta Avodá Zará 8:4 y Sanhedrín 56a.',
      'Conocer la figura histórica de los Yirei Shamayim («temerosos del Cielo») presentes en las sinagogas del siglo I.',
      'Analizar la codificación de Rambam en Hiljot Melajim 8:11 sobre los justos de las naciones.',
    ],
    keyTerms: [
      {
        hebrew: 'בְּנֵי נֹחַ',
        transliteration: 'Bnei Noaj',
        meaning: '«Hijos de Nóaj»: toda la humanidad vinculada al pacto ético universal de Bereshit 9.',
        glossaryQuery: 'Bnei Noaj',
      },
      {
        hebrew: 'חֲסִידֵי אֻמּוֹת הָעוֹלָם',
        transliteration: 'Jasidei Umot HaOlam',
        meaning: '«Los justos de las naciones del mundo», quienes tienen parte en el Mundo Venidero.',
      },
      {
        hebrew: 'יִרְאֵי שָׁמַיִם',
        transliteration: 'Yirei Shamayim',
        meaning: 'Personas no judías simpatizantes del monoteísmo que frecuentaban las sinagogas antiguas.',
      },
    ],
    sections: [
      {
        heading: '1. El pacto universal en la Torá y el Talmud',
        paragraphs: [
          'Antes de la elección de Avraham y de la entrega de la Torá en el Sinaí, Bereshit 9 establece un pacto eterno entre Dios y toda la humanidad simbolizado por el arcoíris. La tradición rabínica sistematiza ese marco en las Siete Leyes de los Hijos de Nóaj: rechazo de la idolatría, la blasfemia, el asesinato, el robo, las relaciones ilícitas, la crueldad hacia los animales y el deber positivo de establecer tribunales de justicia.',
          'Este horizonte explica por qué el judaísmo nunca fue una religión misionera excluyente: Israel tiene una vocación sacerdotal particular (613 mitzvot), mientras toda nación está llamada a una vida justa y monoteísta.',
        ],
        quote: {
          source: 'Tosefta Sanhedrín 13:2 · Rambam, Hiljot Melajim 8:11',
          hebrew: 'חֲסִידֵי אֻמּוֹת הָעוֹלָם יֵשׁ לָהֶם חֵלֶק לָעוֹלָם הַבָּא',
          transliteration: 'Jasidei umot haolam yesh lahem jélek laOlam HaBá',
          translation: '«Los justos de las naciones del mundo tienen participación en el Mundo Venidero.»',
          commentary:
            'Esta enseñanza de Rabí Yehoshúa, adoptada como halajá por Rambam, expresa la amplitud moral del pensamiento judío clásico.',
        },
      },
      {
        heading: '2. Los Yirei Shamayim en el siglo I y el debate sobre las naciones',
        paragraphs: [
          'Inscripciones arqueológicas como la estela de Afrodisias confirman que las sinagogas del mundo antiguo acogían a numerosos theosebeis / Yirei Shamayim: ciudadanos no judíos atraídos por el monoteísmo, la ética y el Shabat sin asumir la conversión formal.',
          'El célebre debate del siglo I sobre qué debían observar los gentiles que se acercaban al Dios de Israel (abstenerse de idolatría, inmoralidad y sangre) refleja directamente la tradición jurídica de los Bnei Noaj.',
        ],
        quote: {
          source: 'Talmud Bavlí, Sanhedrín 56a',
          hebrew: 'שֶׁבַע מִצְוֹת נִצְטַוּוּ בְּנֵי נֹחַ: דִּינִין, וּבִרְכַּת הַשֵּׁם, עֲבוֹדָה זָרָה, גִּלּוּי עֲרָיוֹת, וּשְׁפִיכוּת דָּמִים, וְגֶזֶל, וְאֵבֶר מִן הַחַי',
          transliteration: 'Sheva mitzvot nitztavú Bnei Noaj: dinín, uvirkat HaShem, avodá zará, guilúi arayot, ushefijut damim, veguezel, veéver min hajái',
          translation: '«Siete preceptos fueron encomendados a los hijos de Nóaj: tribunales de justicia, respeto al Nombre divino, rechazo de la idolatría, pureza familiar, respeto a la vida, honestidad y compasión animal.»',
          commentary:
            'Destaca que el primer precepto positivo es dinín —establecer justicia—, fundamento de toda convivencia humana digna.',
        },
      },
      {
        heading: '3. Identidad clara sin sincretismo',
        paragraphs: [
          'El marco de los Bnei Noaj permite relaciones de profundo respeto entre Israel y las naciones sin borrar identidades ni caer en apropiaciones confusas: cada uno honra su lugar en el propósito del Creador.',
        ],
      },
    ],
    practicalTakeaway:
      'El respeto auténtico entre pueblos no requiere uniformidad: comienza por practicar la justicia, la honestidad y la claridad sobre nuestra propia responsabilidad.',
    reflectionQuestions: [
      '¿Qué principios éticos articulan las Siete Leyes de los Bnei Noaj y por qué el establecimiento de justicia ocupa un lugar central?',
      '¿Quiénes eran históricamente los Yirei Shamayim en las sinagogas del siglo I?',
      '¿Cómo contribuye el concepto de Jasidei Umot HaOlam a una visión judía madura hacia las naciones?',
    ],
  },

  'galileo-ep14-de-jerusalen-a-roma': {
    thesis:
      'La separación definitiva entre el judaísmo y el cristianismo no ocurrió en una sola jornada en Galilea, sino a lo largo de más de un siglo tras la caída de Jerusalén y la traducción de conceptos hebreos a categorías filosóficas grecorromanas.',
    objectives: [
      'Analizar el impacto histórico de las guerras judeo-romanas (70 y 135 e.c.) en la reconfiguración de ambos caminos.',
      'Identificar cómo el paso del hebreo al griego transformó nociones como Mashíaj, Torá y redención.',
      'Comprender la preservación del judaísmo en Yavne frente a la helenización imperial en Roma.',
    ],
    keyTerms: [
      {
        hebrew: 'יַבְנֶה',
        transliteration: 'Yavne',
        meaning: 'Centro de estudio fundado por Rabán Yojanán ben Zakai tras el año 70 que aseguró la continuidad de la Torá.',
      },
      {
        hebrew: 'מָשִׁיחַ',
        transliteration: 'Mashíaj',
        meaning: '«Ungido»: rey davídico humano en el Tanaj, traducido al griego como Christós con nuevos sentidos teológicos.',
      },
      {
        hebrew: 'תַּקָּנוֹת',
        transliteration: 'Takanot',
        meaning: 'Disposiciones de los Sabios para sostener la vida judía y litúrgica tras la pérdida del Templo.',
      },
    ],
    sections: [
      {
        heading: '1. Dos respuestas opuestas tras la caída del año 70',
        paragraphs: [
          'La destrucción de Jerusalén y del Segundo Templo obligó a todas las corrientes judías a redefinir cómo servir a Dios sin el altar. Los Sabios reunidos en Yavne bajo el liderazgo de Rabán Yojanán ben Zakai eligieron profundizar en la Torá, la oración (tefilá) y los actos de bondad (jésed), manteniendo la fidelidad inquebrantable a la halajá.',
          'Al mismo tiempo, las comunidades fuera de Judea —cada vez más compuestas por creyentes de origen grecorromano— se desplazaron hacia Antioquía, Alejandría y Roma, desconectándose progresivamente del idioma hebreo, del calendario judío y de las mitzvot.',
        ],
        quote: {
          source: 'Avot deRabí Natán 4 (Rabán Yojanán ben Zakai)',
          hebrew: 'יֵשׁ לָנוּ כַּפָּרָה אַחֶרֶת שֶׁהִיא כְּמוֹתָהּ — וְאֵיזוֹ? זוֹ גְּמִילוּת חֲסָדִים, שֶׁנֶּאֱמַר: כִּי חֶסֶד חָפַצְתִּי וְלֹא זָבַח',
          transliteration: 'Yesh lanu kapará ajéret shehí kemotá — veéizo? Zo guemilut jasadim, sheneemar: ki jésed jafatzti veló závaj',
          translation: '«Tenemos otro medio de expiación equivalente a él — ¿cuál es? Los actos de bondad, como está dicho: Porque bondad deseo y no sacrificio.»',
          commentary:
            'Con la cita de Hoshea 6:6, los Sabios de Yavne mostraron que el corazón vivo del judaísmo podía florecer en cada sinagoga y hogar del mundo.',
        },
      },
      {
        heading: '2. Cuando cambiar de idioma cambia la cosmovisión',
        paragraphs: [
          'Traducir Torá («instrucción», «guía de vida») por el griego nómos («ley legalista externa»), o traducir el monoteísmo relacional hebreo a ontologías neoplatónicas de esencias y sustancias, produjo un desplazamiento conceptual profundo. Dos tradiciones que habían nacido en las mismas calles de Galilea terminaron hablando lenguajes filosóficos irreconciliables.',
        ],
        quote: {
          source: 'Hoshea 6:6',
          hebrew: 'כִּי חֶסֶד חָפַצְתִּי וְלֹא־זָבַח וְדַעַת אֱלֹהִים מֵעֹלוֹת',
          transliteration: 'Ki jésed jafatzti veló závaj vedáat Elohim meolot',
          translation: '«Porque bondad leal deseo más que sacrificio, y conocimiento de Dios más que holocaustos.»',
          commentary:
            'El conocimiento de Dios (dáat Elohim) en la Biblia hebrea es ético y relacional, muy distinto de la especulación metafísica abstracta.',
        },
      },
      {
        heading: '3. Comprender la bifurcación sin resentimiento',
        paragraphs: [
          'Entender este proceso histórico de separación aclara por qué el judaísmo preservó su pacto en continuidad directa con Yavne y la Mishná, y por qué el diálogo serio exige reconocer con respeto las diferencias reales entre ambas tradiciones.',
        ],
      },
    ],
    practicalTakeaway:
      'Nunca des por sentado que una palabra traducida significa lo mismo que su raíz hebrea: volver a la lengua original despeja siglos de confusión.',
    reflectionQuestions: [
      '¿Cómo respondió la academia de Yavne a la destrucción del Segundo Templo sin abandonar el pacto de la Torá?',
      '¿Qué transformación conceptual ocurrió al traducir términos hebreos como Torá y Mashíaj a categorías filosóficas griegas?',
      '¿Por qué conocer la historia de la bifurcación favorece un diálogo más honesto y libre de sincretismo?',
    ],
  },

  'galileo-ep15-luz-para-las-naciones': {
    thesis:
      'Desde la profecía de Yeshayahu hasta las célebres reflexiones de Rambam en Hiljot Melajim 11, el pensamiento judío contempla con amplitud histórica cómo el conocimiento del Dios de Israel y de la ética bíblica se ha difundido entre las naciones.',
    objectives: [
      'Estudiar el significado de «Or laGoyim» (luz para las naciones) en Yeshayahu 42:6 y 49:6.',
      'Leer la visión histórico-filosófica de Maimónides en Mishné Torá, Hiljot Melajim 11 (edición no censurada).',
      'Distinguir la vocación testimonial de Israel de cualquier forma de proselitismo agresivo.',
    ],
    keyTerms: [
      {
        hebrew: 'אוֹר גּוֹיִם',
        transliteration: 'Or Goyim',
        meaning: '«Luz para las naciones»: vocación ética y espiritual de Israel mediante su fidelidad a la Torá.',
      },
      {
        hebrew: 'יְמוֹת הַמָּשִׁיחַ',
        transliteration: 'Yemot HaMashíaj',
        meaning: 'Era mesiánica concebida por Rambam como un tiempo histórico de paz, justicia y conocimiento universal.',
      },
      {
        hebrew: 'קִדּוּשׁ הַשֵּׁם',
        transliteration: 'Kidush HaShem',
        meaning: 'Santificación del Nombre Divino a través de la rectitud, la verdad y la nobleza de conducta.',
      },
    ],
    sections: [
      {
        heading: '1. La visión profética de Yeshayahu: luz por irradiación ética',
        paragraphs: [
          'En los capítulos 42, 49 y 56 de Yeshayahu, la misión de Israel hacia las naciones nunca se describe como conquista ni imposición, sino como luz: una luz no fuerza a nadie a mirarla, pero ilumina el camino por su sola claridad y coherencia.',
          'Cuando Israel estudia la Torá con seriedad, practica la justicia y cultiva hogares de paz, se convierte naturalmente en un referente moral y espiritual para los pueblos del mundo.',
        ],
        quote: {
          source: 'Yeshayahu 42:6',
          hebrew: 'אֲנִי יְיָ קְרָאתִיךָ בְצֶדֶק ... וְאֶתֶּנְךָ לִבְרִית עָם לְאוֹר גּוֹיִם',
          transliteration: 'Aní Adonái keratija vetzédek... veetenjá livrit am leor goyim',
          translation: '«Yo, el Eterno, te he llamado en justicia... y te pondré por pacto de pueblo y por luz para las naciones.»',
          commentary:
            'El texto enlaza tzédek (justicia) con or goyim (luz para las naciones): solo la coherencia ética irradia luz verdadera.',
        },
      },
      {
        heading: '2. La mirada histórica de Maimónides en Hiljot Melajim 11',
        paragraphs: [
          'En el cierre de su obra monumental Mishné Torá —pasaje censurado durante siglos en Europa y restituido gracias a manuscritos yemenitas—, Rambam reflexiona con extraordinaria serenidad histórica: señala que los pensamientos del Creador superan el entendimiento humano, y observa cómo la difusión de las Escrituras hebreas, los preceptos morales y la esperanza de redención hasta los confines de la tierra prepararon el terreno para que la humanidad entera reconozca al Dios Único.',
        ],
        quote: {
          source: 'Rambam, Mishné Torá, Hiljot Melajim 12:5 (Yeshayahu 11:9)',
          hebrew: 'כִּי מָלְאָה הָאָרֶץ דֵּעָה אֶת־יְיָ כַּמַּיִם לַיָּם מְכַסִּים',
          transliteration: 'Ki maleá haáretz deá et Adonái kamáyim layam mejasim',
          translation: '«Porque la tierra estará llena del conocimiento del Eterno como las aguas cubren el mar.»',
          commentary:
            'Para Maimónides, la meta de la era mesiánica no es el dominio político sobre otros pueblos, sino la paz y el tiempo libre para el conocimiento, la sabiduría y el bien.',
        },
      },
      {
        heading: '3. Beit LaAmim en este horizonte',
        paragraphs: [
          'Compartir el estudio riguroso de la tradición judía en español responde directamente a esta vocación: tender puentes de comprensión, claridad y respeto sin diluir la autenticidad de las fuentes.',
        ],
      },
    ],
    practicalTakeaway:
      'La mejor manera de honrar una tradición espiritual es vivirla con rectitud, claridad intelectual y hospitalidad hacia quien pregunta con sinceridad.',
    reflectionQuestions: [
      '¿Por qué Yeshayahu utiliza la metáfora de la «luz» (or goyim) vinculada explícitamente a la justicia (tzédek)?',
      '¿Qué caracteriza la visión de la era mesiánica en el cierre del Mishné Torá de Rambam?',
      '¿Cómo podemos practicar el kidush HaShem en nuestra forma de estudiar y dialogar con otras personas?',
    ],
  },

  'galileo-ep16-profecia-de-jose': {
    thesis:
      'La reconciliación de Yosef con sus hermanos en Bereshit 45 ofrece el paradigma judío de la redención histórica: reconocer el dolor sin negarlo, asumir la responsabilidad del pasado y transformar la fractura en vida y tikún olam.',
    objectives: [
      'Analizar el encuentro de Yosef y Yehudá en Bereshit 44–45 como modelo de teshuvá y reconciliación.',
      'Comprender el significado de Tikún Olam (reparación del mundo) como cierre integrador de toda la serie.',
      'Sintetizar los aprendizajes históricos, filológicos y espirituales de los dieciséis episodios.',
    ],
    keyTerms: [
      {
        hebrew: 'תִּקּוּן עוֹלָם',
        transliteration: 'Tikún Olam',
        meaning: 'Reparación activa del mundo mediante justicia, verdad, compasión y responsabilidad moral.',
        glossaryQuery: 'Tikún Olam',
      },
      {
        hebrew: 'אָנִי יוֹסֵף',
        transliteration: 'Aní Yosef',
        meaning: '«Yo soy Yosef»: momento de revelación mutua que sana décadas de extrañamiento.',
      },
      {
        hebrew: 'שָׁלוֹם',
        transliteration: 'Shalom',
        meaning: 'Plenitud, integridad y paz construida sobre la verdad y la justicia.',
      },
    ],
    sections: [
      {
        heading: '1. Cuando el rostro desconocido se revela como hermano',
        paragraphs: [
          'En los capítulos finales de Bereshit, Yosef aparece vestido con ropajes egipcios, hablando a través de un intérprete y gobernando con un nombre extranjero. Sus hermanos no logran reconocerlo bajo ese disfraz cultural. Solo cuando Yehudá da un paso al frente asumiendo plena responsabilidad moral por Binyamín, Yosef despide a los intérpretes y pronuncia en hebreo las palabras que rompen el silencio: «Aní Yosef — Yo soy Yosef».',
          'Esta escena bíblica ilumina también todo nuestro recorrido por el siglo I: despojar las capas ajenas acumuladas por el tiempo y volver al idioma hebreo nos permite mirar la historia con verdad, dignidad y serenidad.',
        ],
        quote: {
          source: 'Bereshit 45:3–5',
          hebrew: 'אֲנִי יוֹסֵף הַעוֹד אָבִי חָי ... לְמִחְיָה שְׁלָחַנִי אֱלֹהִים לִפְנֵיכֶם',
          transliteration: 'Aní Yosef haod aví jái... lemijyá shelajaní Elohim lifneijem',
          translation: '«Yo soy Yosef, ¿vive aún mi padre?... Para preservar vida me envió Dios delante de ustedes.»',
          commentary:
            'Yosef no borra la realidad de lo ocurrido ni justifica el mal, pero rehúsa quedarse atrapado en el rencor y orienta el dolor pasado hacia el sustento y la vida.',
        },
      },
      {
        heading: '2. La tradición sobre Mashíaj ben Yosef y Mashíaj ben David',
        paragraphs: [
          'En el Talmud (Sucá 52a), los Sabios evocan dos dimensiones complementarias de la redención en el pensamiento judío: la dimensión de Yosef —esfuerzo histórico, sufrimiento, construcción material y reparación paso a paso— y la dimensión de David —plenitud espiritual, paz duradera y soberanía moral.',
          'Ambas enseñan que la redención no espera pasivamente un milagro externo: nos convoca a trabajar con integridad en nuestra propia generación.',
        ],
        quote: {
          source: 'Yejezkel 37:17',
          hebrew: 'וְקָרַב אֹתָם אֶחָד אֶל־אֶחָד לְךָ לְעֵץ אֶחָד וְהָיוּ לַאֲחָדִים בְּיָדֶךָ',
          transliteration: 'Vekarev otam ejad el ejad lejá leetz ejad vehayú laajadim beyadeja',
          translation: '«Y acércalos el uno al otro como un solo madero, y vendrán a ser uno en tu mano.»',
          commentary:
            'La haftará de Vayigash une la madera de Yosef y la de Yehudá como símbolo de sanación de las fracturas históricas.',
        },
      },
      {
        heading: '3. Del conocimiento al compromiso ético',
        paragraphs: [
          'Al concluir esta serie de dieciséis episodios, el fruto más valioso del estudio no es acumular datos históricos, sino haber ganado claridad, humildad intelectual y herramientas sólidas para seguir estudiando la Torá y la tradición de Israel con profundidad.',
        ],
      },
    ],
    practicalTakeaway:
      'Convierte lo aprendido en la serie en un puente de claridad: corrige malentendidos con datos y serenidad, y continúa tu formación en las rutas de Torá Oral, Parashá y Liturgia.',
    reflectionQuestions: [
      '¿Qué paralelismo existe entre el reconocimiento de Yosef en hebreo (Bereshit 45) y el método histórico de toda esta serie?',
      '¿Por qué la reconciliación de Bereshit 45 requiere primero la responsabilidad moral de Yehudá?',
      '¿Cuál ha sido el descubrimiento más transformador de estos dieciséis episodios y qué ruta deseas estudiar ahora?',
    ],
  },

  'glosario-liturgia': {
    thesis:
      'El Sidur no es una colección arbitraria de fórmulas, sino una arquitectura espiritual construida durante milenios que une la gratitud cotidiana, el estudio de la Torá y el diálogo sereno del corazón ante el Creador.',
    objectives: [
      'Dominar el significado hebreo y la raíz de términos centrales: Tefilá, Kavaná, Berajá, Shemá y Amidá.',
      'Comprender la estructura progresiva del servicio diario (Birkot HaShajar, Pesukei DeZimrá, Shemá y Amidá).',
      'Apreciar cómo Kidush y Havdalá marcan los umbrales sagrados del Shabat y las festividades.',
    ],
    keyTerms: [
      {
        hebrew: 'תְּפִלָּה',
        transliteration: 'Tefilá',
        meaning: 'De la raíz p-l-l («evaluarse»): situarse con verdad y humildad ante el Creador.',
        glossaryQuery: 'Tefilá',
      },
      {
        hebrew: 'כַּוָּנָה',
        transliteration: 'Kavaná',
        meaning: 'Dirección interior, presencia consciente y sentido vivo de las palabras pronunciadas.',
        glossaryQuery: 'Kavaná',
      },
      {
        hebrew: 'בְּרָכָה',
        transliteration: 'Berajá',
        meaning: 'Bendición que despierta la gratitud al reconocer la fuente divina de cada don cotidiano.',
        glossaryQuery: 'Berajá',
      },
      {
        hebrew: 'עֲמִידָה',
        transliteration: 'Amidá',
        meaning: '«De pie»: la plegaria central silenciosa de alabanza, súplica y agradecimiento.',
        glossaryQuery: 'Amidá',
      },
    ],
    sections: [
      {
        heading: '1. Tefilá y Kavaná: orar desde el examen interior',
        paragraphs: [
          'En hebreo, el verbo «orar» (lehitpalel) tiene forma reflexiva y proviene de una raíz asociada al juicio y a la evaluación honesta. Orar en el judaísmo no consiste en intentar convencer a Dios de cambiar, sino en examinarnos y alinear nuestro corazón con la verdad, la gratitud y la responsabilidad.',
          'Por eso los Sabios destacan el concepto de kavaná: la orientación interior que transforma una lectura mecánica en un encuentro real. Más vale recitar pocas palabras con atención plena que muchas páginas con prisa.',
        ],
        quote: {
          source: 'Mishná Berajot 5:1',
          hebrew: 'אֵין עוֹמְדִין לְהִתְפַּלֵּל אֶלָּא מִתּוֹךְ כֹּבֶד רֹאשׁ',
          transliteration: 'Ein omdín lehitpalel elá mitoj kóved rosh',
          translation: '«No se pone uno de pie para orar sino desde una actitud de serenidad y reverencia.»',
          commentary:
            'La Mishná relata que los primeros piadosos aguardaban una hora en silencio antes de comenzar la tefilá para serenar sus pensamientos.',
        },
      },
      {
        heading: '2. La arquitectura del rezo diario: de la gratitud a la Amidá',
        paragraphs: [
          'El orden del Sidur (séder significa literalmente «orden») acompaña un ascenso gradual del ánimo. Por la mañana comienza con Modé Aní y las Birkot HaShajar —agradeciendo el alma renovada, la vista, el paso firme y la Torá—; continúa con los Salmos de alabanza (Pesukei DeZimrá) que armonizan la emoción; culmina en la proclamación del Shemá Israel y alcanza su cumbre en el silencio de la Amidá.',
          'La Amidá (también llamada Shemoné Esré en días de semana) sigue una pedagogía precisa: tres bendiciones iniciales de alabanza, trece peticiones por sabiduría, teshuvá, salud, sustento y redención (formuladas siempre en plural por toda la comunidad), y tres bendiciones finales de gratitud y paz.',
        ],
        quote: {
          source: 'Rambam, Hiljot Tefilá 1:2',
          hebrew: 'מִצְוַת עֲשֵׂה לְהִתְפַּלֵּל בְּכָל יוֹם ... וּלְעָבְדוֹ בְּכָל לְבַבְכֶם — אֵיזוֹ הִיא עֲבוֹדָה שֶׁבַּלֵּב? זוֹ תְּפִלָּה',
          transliteration: 'Mitzvat asé lehitpalel bejol yom... uleavdó bejol levavjem — eizo hi avodá shebalev? Zo tefilá',
          translation: '«“Y servirle con todo vuestro corazón”: ¿cuál es el servicio que reside en el corazón? Esa es la tefilá.»',
          commentary:
            'El servicio del corazón convierte el ritmo cotidiano de la mañana, la tarde y la noche en anclas de conciencia espiritual.',
        },
      },
      {
        heading: '3. Berajot cotidianas, Kidush y Havdalá: santificar el tiempo',
        paragraphs: [
          'La liturgia judía no queda confinada al edificio de la sinagoga: entra en la cocina, la mesa y los momentos de asombro mediante las berajot (bendiciones antes del pan, el vino, los frutos o al contemplar la naturaleza).',
          'En el ciclo semanal, el Kidush consagra la entrada del Shabat recordando la Creación y la salida de Egipto, mientras la Havdalá (con vino, especias aromáticas y una vela trenzada) despide la paz del séptimo día con gratitud al ingresar a la nueva semana.',
        ],
      },
    ],
    practicalTakeaway:
      'Empieza por dominar tres momentos breves con kavaná plena: Modé Aní al despertar, el primer versículo del Shemá y una bendición consciente antes de comer.',
    reflectionQuestions: [
      '¿Qué revela la forma reflexiva del verbo hebreo lehitpalel sobre el sentido profundo de la oración judía?',
      '¿Por qué las peticiones de la Amidá se formulan en plural («concédenos», «sánanos») incluso cuando oramos en privado?',
      '¿Cómo transforman las berajot cotidianas y el Kidush nuestra relación con el tiempo y los alimentos?',
    ],
  },

  'hoja-fuentes-teshuva': {
    thesis:
      'En la tradición judía, la teshuvá no es culpa paralizante ni renuncia a la responsabilidad, sino un camino lúcido de retorno, reparación activa ante el prójimo y transformación verificable del carácter.',
    objectives: [
      'Comprender la etimología hebrea de teshuvá («retorno») en Devarim 30.',
      'Aplicar los cuatro pasos prácticos definidos por Rambam en Hiljot Teshuvá 2:2.',
      'Asimilar la distinción esencial de Mishná Yomá 8:9 entre faltas ante Dios y daños hacia el prójimo.',
    ],
    keyTerms: [
      {
        hebrew: 'תְּשׁוּבָה',
        transliteration: 'Teshuvá',
        meaning: 'Retorno consciente al camino recto y a la mejor versión de nuestra propia alma.',
        glossaryQuery: 'Teshuvá',
      },
      {
        hebrew: 'וִדּוּי',
        transliteration: 'Vidúi',
        meaning: 'Reconocimiento verbal honesto y específico del error sin excusas ni evasivas.',
      },
      {
        hebrew: 'בֵּין אָדָם לַחֲבֵרוֹ',
        transliteration: 'Bein Adam leJaveró',
        meaning: 'Ámbito ético entre seres humanos, donde el perdón exige restitución y reconciliación directa.',
      },
    ],
    sections: [
      {
        heading: '1. La cercanía del retorno en Devarim 30',
        paragraphs: [
          'En los últimos discursos de Moshé, la Torá ofrece una promesa de extraordinaria esperanza antropológica: incluso después de haberse extraviado hasta los confines de la tierra, el ser humano conserva intacta su libertad moral para volver (shuv).',
          'La teshuvá presupone dignidad: Dios no trata a la persona como un ser irremediablemente quebrado, sino como un agente libre capaz de aprender de sus tropiezos y rectificar su rumbo.',
        ],
        quote: {
          source: 'Devarim 30:11–14',
          hebrew: 'כִּי־קָרוֹב אֵלֶיךָ הַדָּבָר מְאֹד בְּפִיךָ וּבִלְבָבְךָ לַעֲשֹׂתוֹ',
          transliteration: 'Ki karov eléja hadavar meod befija uvilvavejá laasotó',
          translation: '«Porque muy cerca de ti está la palabra, en tu boca y en tu corazón, para cumplirla.»',
          commentary:
            'Rambán señala que este pasaje alude directamente a la mitzvá de la teshuvá: el cambio verdadero comienza hoy, en la palabra honesta y la decisión del corazón.',
        },
      },
      {
        heading: '2. Los cuatro pasos concretos de Rambam (Hiljot Teshuvá)',
        paragraphs: [
          'Para evitar que la teshuvá se diluya en emociones pasajeras, Maimónides codifica cuatro etapas precisas: (1) abandonar de hecho la conducta dañina (azivat hajet), (2) sentir pesar sincero por el mal causado (jaratá), (3) verbalizar el reconocimiento con claridad (vidúi), y (4) resolver firmemente no repetirlo (kabalá leatid).',
          'Según Rambam, la «teshuvá completa» (teshuvá guemurá) se verifica cuando la persona vuelve a encontrarse ante la misma tentación, con las mismas posibilidades, y esta vez elige libremente actuar con rectitud.',
        ],
        quote: {
          source: 'Rambam, Hiljot Teshuvá 2:2',
          hebrew: 'וּמַה הִיא הַתְּשׁוּבָה? הוּא שֶׁיַּעֲזֹב הַחוֹטֵא חֶטְאוֹ וִיסִירוֹ מִמַּחֲשַׁבְתּוֹ',
          transliteration: 'Umá hi hateshuvá? Hu sheyaazov hajoté jetó visiró mimajshavtó',
          translation: '«¿Y qué es la teshuvá? Que la persona abandone su falta, la aparte de su pensamiento y resuelva en su corazón no volver a cometerla.»',
          commentary:
            'El Talmud (Yomá 86b) enseña que cuando la teshuvá nace del amor, incluso los errores pasados se transforman en fuente de sabiduría y mérito.',
        },
      },
      {
        heading: '3. Reparar primero con el prójimo (Bein Adam leJaveró)',
        paragraphs: [
          'El judaísmo rechaza cualquier espiritualidad que pretenda estar «en paz con Dios» mientras ignora el daño causado a otra persona. La Mishná establece una regla ética irrenunciable: ni siquiera Yom Kipur expía una ofensa interpersonal hasta que se haya restituido lo debido y pedido disculpas con humildad.',
        ],
        quote: {
          source: 'Mishná Yomá 8:9',
          hebrew: 'עֲבֵרוֹת שֶׁבֵּין אָדָם לַחֲבֵרוֹ אֵין יוֹם הַכִּפּוּרִים מְכַפֵּר עַד שֶׁיְּרַצֶּה אֶת חֲבֵרוֹ',
          transliteration: 'Averot shebéin adam lejaveró ein Yom HaKipurim mejaper ad sheyeratzé et javeró',
          translation: '«Las transgresiones entre una persona y su prójimo no son expiadas por Yom Kipur hasta que se haya reconciliado con su prójimo.»',
          commentary:
            'Esta enseñanza coloca la ética relacional en el centro mismo de la vida religiosa.',
        },
      },
    ],
    practicalTakeaway:
      'Dedica cinco minutos al final del día a un breve balance sereno (jeshbón hanéfesh): reconoce un acierto para agradecer y un gesto concreto que puedes reparar mañana.',
    reflectionQuestions: [
      '¿Qué diferencia práctica existe entre sentir culpa estéril y recorrer los cuatro pasos de la teshuvá descritos por Rambam?',
      '¿Por qué la Mishná en Yomá 8:9 exige la reconciliación humana antes de esperar el perdón divino?',
      '¿Qué relación o hábito concreto puedes reparar esta semana con un gesto claro y sincero?',
    ],
  },

  'fundamentos-que-es-el-judaismo': {
    thesis:
      'El judaísmo es un pacto vivo que integra estudio riguroso (Torá), servicio consciente (Avodá) y bondad ética (Guemilut Jasadim) a través de una biblioteca orgánica que dialoga desde el Sinaí hasta hoy.',
    objectives: [
      'Comprender los tres pilares que sostienen el mundo según Shimón HaTzadik en Pirkei Avot 1:2.',
      'Orientarse con claridad entre las cuatro capas de la biblioteca judía: Tanaj, Mishná/Talmud, Mefarshim y códigos halájicos.',
      'Asimilar el significado de «halajá» como arte de caminar con propósito en la vida diaria.',
    ],
    keyTerms: [
      {
        hebrew: 'תַּנַ״ךְ',
        transliteration: 'Tanaj',
        meaning: 'Acrónimo de Torá (Pentateuco), Neviím (Profetas) y Ketuvim (Escritos).',
        glossaryQuery: 'Tanaj',
      },
      {
        hebrew: 'מִשְׁנָה',
        transliteration: 'Mishná',
        meaning: 'Primera compilación escrita de la Torá Oral, redactada por Rabí Yehudá HaNasí (~200 e.c.).',
        glossaryQuery: 'Mishná',
      },
      {
        hebrew: 'גְּמִילוּת חֲסָדִים',
        transliteration: 'Guemilut Jasadim',
        meaning: 'Actos de bondad personal —visitar enfermos, consolar, acompañar— que exceden la simple donación material.',
      },
      {
        hebrew: 'בֵּית מִדְרָשׁ',
        transliteration: 'Beit Midrash',
        meaning: '«Casa de estudio e indagación»: espacio donde el texto se pregunta, se dialoga y se comprende.',
      },
    ],
    sections: [
      {
        heading: '1. Tres pilares inseparables: Torá, Avodá y Guemilut Jasadim',
        paragraphs: [
          'Quien se acerca por primera vez al judaísmo suele esperar una lista cerrada de dogmas abstractos. Sin embargo, la tradición judía se presenta ante todo como una forma integral de habitar el mundo: pensar con rigor, orar con gratitud y actuar con responsabilidad concreta hacia el prójimo.',
          'Shimón HaTzadik, uno de los últimos miembros de la Gran Asamblea, condensó esa arquitectura en tres columnas que deben sostenerse juntas: sin estudio la devoción pierde brújula; sin bondad el estudio se vuelve frío; sin servicio interior la acción corre el riesgo de vaciarse.',
        ],
        quote: {
          source: 'Pirkei Avot 1:2',
          hebrew: 'עַל שְׁלֹשָׁה דְּבָרִים הָעוֹלָם עוֹמֵד: עַל הַתּוֹרָה וְעַל הָעֲבוֹדָה וְעַל גְּמִילוּת חֲסָדִים',
          transliteration: 'Al shloshá devarim haolam omed: al haTorá veal haavodá veal guemilut jasadim',
          translation: '«Sobre tres cosas se sostiene el mundo: sobre la Torá, sobre el servicio divino y sobre los actos de bondad.»',
          commentary:
            'El estudio judío nunca es teoría desconectada: conduce al refinamiento del corazón y al cuidado efectivo de los demás.',
        },
      },
      {
        heading: '2. Mapa de la biblioteca judía clásica',
        paragraphs: [
          'Para estudiar con método y sin perderse, conviene ubicar cuatro niveles históricos que conversan permanentemente entre sí: (1) el Tanaj (las veinticuatro obras bíblicas con la Torá en su centro); (2) la Mishná y el Talmud (el laboratorio de la Torá Oral donde los Sabios analizan, preguntan y preservan los debates); (3) los Mefarshim (comentaristas clásicos como Rashí, Rambán e Ibn Ezra que iluminan cada palabra del texto); y (4) los códigos halájicos (Mishné Torá del Rambam y Shulján Aruj de Rabí Yosef Caro).',
          'En una página impresa del Talmud, el texto central está rodeado físicamente por comentaristas separados por siglos: el judaísmo estudia en conversación intergeneracional.',
        ],
        quote: {
          source: 'Devarim 6:6–7',
          hebrew: 'וְשִׁנַּנְתָּם לְבָנֶיךָ וְדִבַּרְתָּ בָּם בְּשִׁבְתְּךָ בְּבֵיתֶךָ וּבְלֶכְתְּךָ בַדֶּרֶךְ',
          transliteration: 'Veshinantam levanéja vedibartá bam beshivtejá beveitéja uvelejtejá vadérej',
          translation: '«Y las enseñarás diligentemente a tus hijos, y hablarás de ellas al estar en tu casa y al andar por el camino.»',
          commentary:
            'Rashí explica que «tus hijos» incluye también a tus discípulos: el estudio constante es la columna vertebral de la transmisión.',
        },
      },
      {
        heading: '3. Halajá: caminar con orden y sentido',
        paragraphs: [
          'La palabra halajá deriva del verbo halaj («caminar»). Traduce valores universales —como honrar el descanso, agradecer el alimento o proteger la palabra limpia— en pasos tangibles y repetibles que educan el carácter día tras día.',
        ],
      },
    ],
    practicalTakeaway:
      'Organiza tu estudio con un ritmo sostenible: una porción semanal de Parashá con Rashí, un término del Glosario y una sesión de lectura reflexiva.',
    reflectionQuestions: [
      '¿Qué sucede cuando falta alguno de los tres pilares de Pirkei Avot 1:2 (Torá, avodá o guemilut jasadim)?',
      '¿Por qué resulta clave conocer la diferencia entre Tanaj, Talmud, Mefarshim y códigos halájicos al abrir una fuente?',
      '¿Qué revela la raíz hebrea «caminar» (halaj) sobre la naturaleza dinámica y práctica del judaísmo?',
    ],
  },

  'parasha-bereshit-rashi': {
    thesis:
      'El primer comentario de Rashí sobre la Torá enseña a leer la Creación no como crónica física aislada, sino como fundamento ético de la soberanía divina, la dignidad de cada ser humano y la santidad del Shabat.',
    objectives: [
      'Analizar la pregunta inaugural de Rabí Itzjak citada por Rashí sobre Bereshit 1:1.',
      'Entender la observación gramatical de Rashí sobre el estado constructo «Bereshit bará».',
      'Profundizar en la dignidad humana (Tzelem Elohim) y la coronación de la Creación en el Shabat.',
    ],
    keyTerms: [
      {
        hebrew: 'פְּשָׁט / דְּרָשׁ',
        transliteration: 'Peshat y Derash',
        meaning: 'Sentido llano contextual del texto hebreo y enseñanza homilética clásica de los Sabios.',
        glossaryQuery: 'Peshat',
      },
      {
        hebrew: 'צֶלֶם אֱלֹהִים',
        transliteration: 'Tzelem Elohim',
        meaning: '«Imagen de Dios»: dignidad moral y libertad inherentes a todo ser humano sin distinción.',
      },
      {
        hebrew: 'רַשִׁ״י',
        transliteration: 'Rashí',
        meaning: 'Rabí Shlomó Itzjaki (1040–1105), el comentarista por excelencia de la Torá y del Talmud.',
        glossaryQuery: 'Rashí',
      },
    ],
    sections: [
      {
        heading: '1. La pregunta inaugural de Rabí Itzjak en Rashí',
        paragraphs: [
          'En lugar de abrir su comentario resumiendo el relato de los seis días, Rashí plantea una pregunta desconcertante tomada de Rabí Itzjak: si la Torá es ante todo un libro de instrucción y mitzvot, ¿por qué no comienza en Shemot 12:2 con el primer mandamiento entregado a todo Israel («Este mes será para ustedes cabeza de meses»)?',
          'Esta apertura demuestra que la exégesis judía comienza escuchando las preguntas del texto: el relato de la Creación fundamenta que toda la tierra pertenece al Creador y que la historia entera responde a un orden moral, no al derecho del más fuerte.',
        ],
        quote: {
          source: 'Bereshit 1:1 · Rashí',
          hebrew: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ',
          transliteration: 'Bereshit bará Elohim et hashamayim veet haáretz',
          translation: '«En el comienzo de la creación de Dios de los cielos y la tierra...»',
          commentary:
            'Rashí muestra con rigor gramatical que «Bereshit» está en estado constructo: la Torá no pretende ser un manual cronológico de física, sino revelar el propósito espiritual y moral del universo.',
        },
      },
      {
        heading: '2. Tzelem Elohim: la dignidad irrepetible de cada ser humano',
        paragraphs: [
          'Mientras las especies vegetales y animales son creadas en pluralidad inmediata, el ser humano (Adam) es formado como un solo individuo del cual desciende toda la humanidad. La Mishná (Sanhedrín 4:5) extrae dos lecciones inmortales: nadie puede decir a otro «mi antepasado es más noble que el tuyo», y quien salva una sola vida salva un mundo entero.',
        ],
        quote: {
          source: 'Bereshit 1:27 · Mishná Sanhedrín 4:5',
          hebrew: 'וַיִּבְרָא אֱלֹהִים אֶת־הָאָדָם בְּצַלְמוֹ בְּצֶלֶם אֱלֹהִים בָּרָא אֹתוֹ',
          transliteration: 'Vayivrá Elohim et haadam betzalmó, betzelem Elohim bará otó',
          translation: '«Y creó Dios al ser humano a Su imagen; a imagen de Dios lo creó.»',
          commentary:
            'La imagen divina no es una forma física, sino la conciencia moral, la palabra responsable y la capacidad de elegir el bien.',
        },
      },
      {
        heading: '3. La corona del séptimo día: santidad en el tiempo',
        paragraphs: [
          'En Bereshit 2:3, la palabra «santo» (kadosh) aparece por primera vez en toda la Torá, y no se aplica a una montaña ni a un palacio, sino a un día: el Shabat. Como señaló Abraham Joshua Heschel, el judaísmo construye catedrales en el tiempo que nadie puede destruir y que invitan a cada ser humano a detener la producción para celebrar el ser.',
        ],
      },
    ],
    practicalTakeaway:
      'Al leer la Parashá semanal, detente en el primer comentario de Rashí y pregunta qué dificultad gramatical o ética del versículo está resolviendo.',
    reflectionQuestions: [
      '¿Qué nos enseña sobre el método del estudio judío el hecho de que Rashí inaugure su comentario con una pregunta?',
      '¿Qué consecuencias éticas concretas extrae la Mishná (Sanhedrín 4:5) de la creación de un solo ser humano inicial?',
      '¿Por qué la primera realidad declarada «santa» en la Torá es el tiempo (Shabat) y no un espacio físico?',
    ],
  },

  'parasha-lej-leja-caminar': {
    thesis:
      'El llamado «Lej Lejá» dirigido a Avraham y Sará inaugura una espiritualidad de movimiento consciente: salir de la inercia heredada para descubrir el propio propósito y convertirse en fuente de bendición para todas las familias de la tierra.',
    objectives: [
      'Descubrir el matiz gramatical reflexivo de «Lej Lejá» en el comentario de Rashí.',
      'Comprender la relación entre emuná (confianza activa), hospitalidad y justicia en el camino de Avraham.',
      'Conectar la promesa universal de Bereshit 12:3 con la misión ética de Israel.',
    ],
    keyTerms: [
      {
        hebrew: 'לֶךְ־לְךָ',
        transliteration: 'Lej Lejá',
        meaning: '«Vete para ti»: caminar hacia el descubrimiento del propio ser y propósito.',
      },
      {
        hebrew: 'אֱמוּנָה',
        transliteration: 'Emuná',
        meaning: 'Fidelidad firme y confianza activa verificada en decisiones concretas.',
        glossaryQuery: 'Emuná',
      },
      {
        hebrew: 'בְּרָכָה',
        transliteration: 'Berajá',
        meaning: 'Bendición que crece al compartirse con el prójimo y con las naciones.',
      },
    ],
    sections: [
      {
        heading: '1. «Para tu bien»: la lectura precisa de Rashí',
        paragraphs: [
          'En Bereshit 12:1, el mandato divino no dice simplemente «sal», sino Lej Lejá («vete para ti») de tu tierra, de tu parentela y de la casa de tu padre. Rashí se detiene en el aparente pleonasmo de la partícula lejá («para ti») y explica: «para tu propio provecho y para tu bien».',
          'A menudo tememos soltar costumbres o seguridades pasadas creyendo que perderemos identidad; la Torá enseña lo contrario: hay momentos en que dar el paso hacia lo desconocido es la única vía para llegar a ser plenamente quienes estamos llamados a ser.',
        ],
        quote: {
          source: 'Bereshit 12:1–2 · Rashí',
          hebrew: 'לֶךְ־לְךָ מֵאַרְצְךָ וּמִמּוֹלַדְתְּךָ ... וֶהְיֵה בְּרָכָה',
          transliteration: 'Lej lejá meartzejá umimoladtejá... vehyé berajá',
          translation: '«Vete para ti de tu tierra y de tu lugar natal... y sé una bendición.»',
          commentary:
            'El Midrash (Bereshit Rabá 39:11) subraya el giro imperativo final: no solo «recibirás bendición», sino «sé tú mismo una fuente activa de bendición».',
        },
      },
      {
        heading: '2. El palacio iluminado: la búsqueda racional de Avraham',
        paragraphs: [
          'En el Midrash (Bereshit Rabá 39:1), los Sabios comparan a Avraham con un viajero que contempla un palacio iluminado y pregunta: «¿Es posible que este palacio carezca de dueño?». Entonces el Dueño del palacio se asoma y le responde.',
          'La emuná de Avraham no es credulidad ciega: nace del asombro lúcido, de la pregunta valiente y de la disposición a comprometer la vida entera con la justicia y la bondad.',
        ],
        quote: {
          source: 'Bereshit 18:19',
          hebrew: 'כִּי יְדַעְתִּיו לְמַעַן אֲשֶׁר יְצַוֶּה אֶת־בָּנָיו ... לַעֲשׂוֹת צְדָקָה וּמִשְׁפָּט',
          transliteration: 'Ki yedativ lemáan asher yetzavé et banav... laasot tzedaká umishpat',
          translation: '«Porque lo he conocido, a fin de que instruya a sus hijos... para practicar la rectitud y la justicia.»',
          commentary:
            'El pacto de Avraham se define explícitamente por dos columnas éticas: tzedaká (solidaridad recta) y mishpat (justicia imparcial).',
        },
      },
      {
        heading: '3. Particularidad que bendice lo universal',
        paragraphs: [
          'La promesa «en ti serán bendecidas todas las familias de la tierra» (Bereshit 12:3) muestra que la fidelidad particular a un camino no excluye a los demás: al contrario, forma una comunidad capaz de aportar hospitalidad, verdad y esperanza al mundo entero.',
        ],
      },
    ],
    practicalTakeaway:
      'Identifica una inercia cómoda que hoy te impide crecer en tu estudio o en tu carácter, y da esta semana un primer paso concreto hacia adelante.',
    reflectionQuestions: [
      '¿Qué añade la explicación de Rashí («para tu bien») a la comprensión espiritual del llamado de Avraham?',
      '¿Qué nos dice la parábola del palacio iluminado (Bereshit Rabá 39:1) sobre la relación entre razón y emuná?',
      '¿Cómo se complementan tzedaká (bondad solidaria) y mishpat (justicia) en la vocación de «ser una bendición»?',
    ],
  },

  'pensamiento-midot-pirkei-avot': {
    thesis:
      'Pirkei Avot enseña que el estudio de la Torá alcanza su propósito cuando refina nuestras midot (rasgos de carácter): humildad para aprender de todos, dominio interior y fidelidad constante sin parálisis perfeccionista.',
    objectives: [
      'Estudiar las cuatro definiciones éticas de Ben Zomá en Pirkei Avot 4:1.',
      'Analizar el equilibrio entre responsabilidad personal y comunidad en la máxima de Hilel (Avot 1:14).',
      'Aplicar el principio de continuidad responsable de Rabí Tarfón (Avot 2:16) al estudio diario.',
    ],
    keyTerms: [
      {
        hebrew: 'מִדּוֹת',
        transliteration: 'Midot',
        meaning: '«Medidas» o rasgos del carácter (paciencia, humildad, generosidad, veracidad) cultivados conscientemente.',
        glossaryQuery: 'Midot',
      },
      {
        hebrew: 'עֲנָוָה',
        transliteration: 'Anavá',
        meaning: 'Humildad sana: ocupar con verdad el espacio propio sin soberbia ni autodesprecio.',
      },
      {
        hebrew: 'מוּסָר',
        transliteration: 'Musar',
        meaning: 'Disciplina judía clásica de introspección y refinamiento ético cotidiano.',
      },
    ],
    sections: [
      {
        heading: '1. La inversión ética de Ben Zomá (Pirkei Avot 4:1)',
        paragraphs: [
          'En medio de culturas obsesionadas con el estatus externo, Ben Zomá redefine cuatro valores universales desde el gobierno interior: sabio es quien aprende de toda persona; fuerte es quien domina su propio impulso; rico es quien se alegra con su porción; y honorable es quien honra a los demás.',
          'Estas cuatro definiciones convierten la ética en un ejercicio diario de libertad: no dependen de la fama ni del dinero, sino de nuestra mirada y autodominio.',
        ],
        quote: {
          source: 'Pirkei Avot 4:1',
          hebrew: 'אֵיזֶהוּ חָכָם? הַלּוֹמֵד מִכָּל אָדָם... אֵיזֶהוּ גִּבּוֹר? הַכּוֹבֵשׁ אֶת יִצְרוֹ',
          transliteration: 'Eizehu jajam? Halomed mikol adam... Eizehu guibor? Hakovesh et yitzró',
          translation: '«¿Quién es sabio? Quien aprende de toda persona... ¿Quién es fuerte? Quien gobierna su propio impulso.»',
          commentary:
            'La apertura humilde para aprender de cualquiera —incluso de un niño o de un interlocutor difícil— es la señal más segura de verdadera sabiduría.',
        },
      },
      {
        heading: '2. El triángulo de equilibrio de Hilel (Avot 1:14)',
        paragraphs: [
          'En tres preguntas cortas e inolvidables, Hilel traza la madurez humana: «Si no soy para mí, ¿quién será por mí?» (responsabilidad personal y cuidado propio); «y si soy solo para mí, ¿qué soy?» (apertura ética y servicio a la comunidad); «y si no ahora, ¿cuándo?» (urgencia serena frente a la postergación).',
        ],
        quote: {
          source: 'Pirkei Avot 1:14',
          hebrew: 'אִם אֵין אֲנִי לִי מִי לִי, וּכְשֶׁאֲנִי לְעַצְמִי מָה אֲנִי, וְאִם לֹא עַכְשָׁו אֵימָתַי',
          transliteration: 'Im ein aní li mi li, ujesheaní leatzmí ma aní, veim lo ajshav eimatái',
          translation: '«Si no soy para mí, ¿quién será por mí? Y siendo solo para mí, ¿qué soy? Y si no es ahora, ¿cuándo?»',
          commentary:
            'El equilibrio entre dignidad propia y generosidad evita tanto el egoísmo como el descuido de uno mismo.',
        },
      },
      {
        heading: '3. Fidelidad constante sin perfeccionismo paralizante',
        paragraphs: [
          'Muchos estudiantes abandonan sus metas porque creen que si no pueden estudiar horas enteras cada día, no vale la pena empezar. Rabí Tarfón responde con una de las máximas más liberadoras de la tradición judía: no nos corresponde terminar solos la obra del mundo, pero tampoco somos libres de abandonarla.',
        ],
        quote: {
          source: 'Pirkei Avot 2:16',
          hebrew: 'לֹא עָלֶיךָ הַמְּלָאכָה לִגְמֹר, וְלֹא אַתָּה בֶן חוֹרִין לִבָּטֵל מִמֶּנָּה',
          transliteration: 'Lo aleja hamelajá ligmor, veló atá ben jorín libatel mimena',
          translation: '«No te corresponde completar toda la obra, pero tampoco eres libre de desistir de ella.»',
          commentary:
            'La constancia humilde —quince minutos diarios de estudio y un acto fiel de bondad— construye más que los impulsos breves.',
        },
      },
    ],
    practicalTakeaway:
      'Elige una sola mida (por ejemplo, escuchar sin interrumpir o agradecer antes de quejarte) y practícala conscientemente durante los próximos siete días.',
    reflectionQuestions: [
      '¿Cuál de las cuatro definiciones de Ben Zomá (sabiduría, fortaleza, riqueza u honor) desafía más tus hábitos actuales?',
      '¿Cómo puedes equilibrar mejor hoy las tres preguntas de Hilel (Avot 1:14) en tu vida diaria?',
      '¿En qué proyecto o hábito de estudio necesitas aplicar la serenidad constante de Rabí Tarfón (Avot 2:16)?',
    ],
  },
};

/**
 * Resolves the complete enriched study guide for any ShiurData entry,
 * falling back cleanly to the entry's inline study_guide if needed.
 */
export function getStudyGuideForShiur(shiur: ShiurData): EnrichedStudyGuide {
  const dedicated = STUDY_GUIDES_BY_SLUG[shiur.slug];
  if (dedicated) return dedicated;

  return {
    thesis: shiur.description,
    objectives: [
      `Comprender el contexto histórico y textual de «${shiur.title}».`,
      'Analizar las fuentes clásicas citadas junto a su trasfondo hebreo.',
      'Aplicar los principios clave de esta sesión al estudio continuo en el Beit Midrash.',
    ],
    keyTerms: [],
    sections: shiur.study_guide || [],
    practicalTakeaway:
      'Anota tus preguntas clave en Mi Cuaderno y contrasta cada idea con las fuentes citadas al final de la guía.',
    reflectionQuestions: shiur.reflection_questions || [],
  };
}

/**
 * Estimates reading time in minutes from all prose, quotes, and terms in a study guide.
 */
export function estimateGuideReadingMinutes(guide: EnrichedStudyGuide): number {
  const chunks: string[] = [
    guide.thesis,
    ...guide.objectives,
    guide.practicalTakeaway,
    ...guide.reflectionQuestions,
  ];
  for (const term of guide.keyTerms) {
    chunks.push(term.transliteration, term.meaning);
  }
  for (const sec of guide.sections) {
    chunks.push(sec.heading, ...sec.paragraphs);
    if (sec.quote) {
      chunks.push(sec.quote.source, sec.quote.translation, sec.quote.commentary);
    }
  }
  const words = chunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(4, Math.round(words / 165));
}
