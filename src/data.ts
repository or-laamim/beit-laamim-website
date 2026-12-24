import { episodios, enlaceSpotify } from './utils/audio.ts';

export type MaterialType = 'own_pdf' | 'shared_series_pdf' | 'none';
export type StudyLevel = 'Introductorio' | 'Intermedio' | 'Avanzado';
export type StudyFormat = 'video' | 'podcast' | 'pdf';

export interface StudySourceQuote {
  source: string;
  hebrew?: string;
  transliteration?: string;
  translation: string;
  commentary: string;
}

export interface StudyGuideSection {
  heading: string;
  paragraphs: string[];
  quote?: StudySourceQuote;
}

export interface ShiurData {
  id: string;
  title: string;
  subtitle?: string;
  slug: string;
  series: string;
  subseries?: string;
  episodeNumber?: number;
  category: string;
  libraryCategory?: string;
  level: StudyLevel;
  format: StudyFormat[];
  tags: string[];
  youtube_url?: string;
  podcast_youtube_url?: string;
  spotify_url?: string;
  duration: string;
  description: string;
  sources?: string[];
  material_type: MaterialType;
  pdf_title?: string;
  pdf_url?: string;
  has_pdf_file?: boolean;
  material_group_id?: string;
  study_guide?: StudyGuideSection[];
  reflection_questions?: string[];
  is_duplicate_rss: boolean;
  canonical_page: boolean;
  featured?: boolean;
  path?: string;
}

export type TorahBook = 'Bereshit' | 'Shemot' | 'Vayikrá' | 'Bamidbar' | 'Devarim';

export interface ParashaStudyItem {
  id: string;
  name: string;
  hebrew: string;
  book: TorahBook;
  torahReading: string;
  haftarah: string;
  theme: string;
  summary: string;
  rashiFocus: {
    verse: string;
    hebrew: string;
    transliteration: string;
    insight: string;
  };
  relatedShiurSlug?: string;
}

export type GlossaryCategory =
  | 'Torá y Fuentes'
  | 'Liturgia y Sidur'
  | 'Halajá y Vida'
  | 'Pensamiento'
  | 'Segundo Templo';

export interface HebrewGlossaryTerm {
  id: string;
  hebrew: string;
  transliteration: string;
  root?: string;
  category: GlossaryCategory;
  shortMeaning: string;
  definition: string;
  relatedSlug?: string;
}

export interface SeriesCollection {
  id: string;
  title: string;
  filterKey: string;
  description: string;
  bgImg: string;
  level: string;
  isAdvanced?: boolean;
}

export interface LearningPathModule {
  id: string;
  title: string;
  summary: string;
  shiurSlug?: string;
  readerSlug?: string;
  duration: string;
  formatLabel: string;
}

export interface LearningPathData {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  audience: string;
  outcomes: string[];
  level: StudyLevel;
  estimatedTime: string;
  heroImage: string;
  cardTone: 'navy' | 'ivory' | 'white' | 'charcoal' | 'sand' | 'slate';
  modules: LearningPathModule[];
}

export const SPOTIFY_SHOW_URL = 'https://open.spotify.com/show/1mQhZOAPwMojT5o3MrHs6i';
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@beitlaamim';

export const BRAND_IDENTITY = {
  beitLaAmim: {
    name: 'Beit LaAmim',
    hebrew: 'בית לעמים',
    tagline: 'La tradición judía estudiada y comprendida.',
    subtitle: 'Beit Midrash Digital',
    pillarsLabel: 'Torá · Estudio · Investigación · Formación · Pensamiento judío',
    shortDesc:
      'Beit LaAmim es la casa de estudio y el sello editorial de Or LaAmim. Actualmente desarrolla su labor formativa a través de un Beit Midrash digital en español.',
  },
  orLaAmim: {
    name: 'Or LaAmim',
    hebrew: 'אור לעמים',
    tagline: 'La tradición judía vivida y transmitida.',
    pillarsLabel: 'Torá · Tefilá · Familia · Tradición · Comunidad',
    shortDesc:
      'Or LaAmim es un proyecto comunitario, cultural y editorial dedicado a la transmisión y la vivencia de la tradición judía en el mundo de habla hispana.',
  },
  principle: 'La tradición judía estudiada y comprendida.',
  publicEmail: 'orlaamimoficial@gmail.com',
  formEmail: 'orlaamimoficial+beitlaamim@gmail.com',
};

export const SERIES_CATALOG: SeriesCollection[] = [
  {
    id: 'fundamentos',
    title: 'Fundamentos del Judaísmo',
    filterKey: 'Fundamentos',
    description: 'Conceptos esenciales, Torá Oral, halajá y estructura para comenzar a estudiar con orden.',
    bgImg: '/vissual-assets/images/hebrew_text_macro.webp',
    level: 'Introductorio · Intermedio',
  },
  {
    id: 'tora-oral',
    title: 'Torá Oral y Tradición',
    filterKey: 'Torá Oral',
    description: 'La transmisión, autoridad interpretativa y estructura viva del judaísmo rabínico.',
    bgImg: '/vissual-assets/images/study_table_books.webp',
    level: 'Intermedio',
  },
  {
    id: 'festividades',
    title: 'Festividades Judías',
    filterKey: 'Festividades',
    description: 'El calendario de Israel como camino de memoria, formación, Meguilot y santidad.',
    bgImg: '/vissual-assets/images/water_golden_reflection.webp',
    level: 'Todos los niveles',
  },
  {
    id: 'parasha',
    title: 'Parashá y Torá con Rashí',
    filterKey: 'Parashá',
    description: 'Estudio semanal de la Torá junto a los mefarshim y la tradición exegética clásica.',
    bgImg: '/vissual-assets/images/clouds_golden_sky.webp',
    level: 'Introductorio · Intermedio',
  },
  {
    id: 'pensamiento',
    title: 'Pensamiento Judío',
    filterKey: 'Pensamiento judío',
    description: 'Emuná, ética, teshuvá, midot, desarrollo espiritual y vida interior desde las fuentes.',
    bgImg: '/vissual-assets/images/warm_library_interior.webp',
    level: 'Intermedio',
  },
  {
    id: 'liturgia',
    title: 'Liturgia y Vida Judía',
    filterKey: 'Liturgia',
    description: 'Sidur, berajot, Shabat, Shaarei Tefilá y práctica consciente en el hogar y comunidad.',
    bgImg: '/vissual-assets/images/hebrew_text_macro.webp',
    level: 'Introductorio',
  },
  {
    id: 'meguilot',
    title: 'Meguilot y Textos Bíblicos',
    filterKey: 'Festividades',
    description: 'Lecturas profundas de Meguilat Rut, Ester, Kohelet y los textos del calendario.',
    bgImg: '/vissual-assets/images/study_table_books.webp',
    level: 'Intermedio',
  },
  {
    id: 'especiales',
    title: 'Estudios Especiales',
    filterKey: 'Fundamentos',
    description: 'Shiurim temáticos, historia del pueblo judío, identidad y documentos base de formación.',
    bgImg: '/vissual-assets/images/abstract_light_blur.webp',
    level: 'Todos los niveles',
  },
  {
    id: 'yeshua-lectura-judia',
    title: 'Yeshúa en lectura judía seria',
    filterKey: 'El Rabino Galileo',
    description: 'Serie documental y de investigación histórica dentro del judaísmo del Segundo Templo.',
    bgImg: '/vissual-assets/images/clouds_golden_sky.webp',
    level: 'Intermedio · Avanzado',
    isAdvanced: true,
  },
];

const GALILEO_BASE_STUDY_GUIDE: StudyGuideSection[] = [
  {
    heading: 'Marco histórico: el judaísmo del Segundo Templo',
    paragraphs: [
      'Comprender la figura histórica de Yeshúa exige situarlo en el paisaje plural y vibrante de la Galilea y Judea del siglo I. Antes de la destrucción del Segundo Templo en el año 70 e.c., la vida judía estaba articulada por escuelas de interpretación —fariseos, saduceos, esenios y círculos jasídicos de Galilea— que debatían en torno a la Torá, la halajá, la pureza ritual y la esperanza de redención.',
      'Esta serie de investigación histórica examina las fuentes del período del Segundo Templo, la Mishná, el Talmud y la literatura exegética para recuperar el contexto hebreo original de los conceptos, parábolas y discusiones éticas presentes en los relatos antiguos.',
    ],
    quote: {
      source: 'Pirkei Avot 1:1',
      hebrew: 'מֹשֶׁה קִבֵּל תּוֹרָה מִסִּינַי וּמְסָרָהּ לִיהוֹשֻׁעַ',
      transliteration: 'Moshé kibel Torá miSinai umesará liYhoshúa',
      translation: '«Moshé recibió la Torá en el Sinaí y la transmitió a Yehoshúa...»',
      commentary:
        'La cadena de transmisión establece el horizonte interpretativo en el cual todo maestro del siglo I dialogaba con la tradición viva de Israel.',
    },
  },
  {
    heading: 'Claves metodológicas de la serie El Rabino Galileo',
    paragraphs: [
      'A lo largo de los dieciséis episodios de la serie se abordan cuatro ejes principales: el trasfondo lingüístico hebreo y arameo de expresiones como Maljut Shamayim y Lekayem; los debates halájicos sobre el Shabat y el principio de pikuaj néfesh; el contexto político bajo la ocupación romana y el sacerdocio del Templo; y el marco universal de los Bnei Noaj junto a la esperanza de redención en el pensamiento judío.',
      'Cada episodio puede escucharse de forma independiente o en secuencia progresiva, apoyándose en esta hoja base compartida para toda la serie.',
    ],
  },
];

export const SHIURIM_DATA: ShiurData[] = [
  {
    id: '1',
    title: 'De Moav al Mashíaj: El Misterio de Rut y Shavuot',
    subtitle: 'El camino de la redención en Meguilat Rut',
    slug: 'de-moav-al-mashiaj',
    series: 'Festividades',
    category: 'Festividades',
    libraryCategory: 'Festividades',
    level: 'Intermedio',
    format: ['video', 'podcast', 'pdf'],
    tags: ['Shavuot', 'Meguilat Rut', 'Redención', 'Boaz', 'Torá Oral', 'Festividades', 'Mashíaj'],
    youtube_url: 'https://www.youtube.com/watch?v=VCDQh3JIhP4',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=Qdh0UtTCPi0',
    spotify_url: enlaceSpotify(episodios[0]),
    duration: '20:57',
    description:
      'Un estudio sobre Shavuot, Meguilat Rut, la redención familiar (gueulá), la figura de Boaz y cómo la Torá Oral resuelve la paradoja de Moav en el linaje davídico.',
    sources: ['Devarim 23:4', 'Meguilat Rut 1–4', 'Talmud Bavlí, Yevamot 76b–77a', 'Rut Rabá'],
    material_type: 'own_pdf',
    pdf_title: 'De Moav al Mashíaj — Cuaderno de estudio y fuentes',
    pdf_url: '/pdfs/de-moav-al-mashiaj.pdf',
    has_pdf_file: true,
    material_group_id: 'pdf-de-moav-al-mashiaj',
    study_guide: [
      {
        heading: 'La paradoja de Devarim 23:4 y el linaje de David',
        paragraphs: [
          'En el libro de Devarim, la Torá escrita establece una restricción contundente: «No entrará amonita ni moabita en la congregación del Eterno». Sin embargo, Meguilat Rut —leída tradicionalmente en la festividad de Shavuot— narra la historia de Rut la moabita, bisabuela del Rey David.',
          'Esta aparente tensión textual constituye una de las puertas más claras para comprender la relación indisoluble entre la Torá Escrita y la tradición interpretativa de los Sabios de Israel.',
        ],
        quote: {
          source: 'Talmud Bavlí, Yevamot 76b',
          hebrew: 'עַמּוֹנִי וְלֹא עַמּוֹנִית, מוֹאָבִי וְלֹא מוֹאָבִית',
          transliteration: 'Amoní veló amonit, moaví veló moavit',
          translation: '«Un varón amonita, y no una mujer amonita; un varón moabita, y no una mujer moabita.»',
          commentary:
            'La tradición oral enseña el principio halájico recibido en el Beit Midrash de Shmuel HaRamá: la prohibición recaía sobre los varones que no salieron con pan y agua al encuentro de Israel, validando el matrimonio de Boaz con Rut y el linaje del Rey David.',
        },
      },
      {
        heading: 'Shavuot, Jésed y la arquitectura de la redención',
        paragraphs: [
          'Shavuot conmemora la entrega de la Torá en el Sinaí, pero también celebra la recepción voluntaria de la Torá representada en Rut («Tu pueblo será mi pueblo y tu Dios será mi Dios»). La redención en el pensamiento judío no surge del aislamiento, sino de actos silenciosos de jésed (bondad comprometida), responsabilidad familiar y fidelidad a la ley.',
        ],
      },
    ],
    reflection_questions: [
      '¿Cómo resuelve la tradición rabínica (Yevamot 76b) la aparente tensión entre Devarim 23:4 y la ascendencia moabita del Rey David?',
      '¿Qué conexión existe entre la entrega de la Torá en Shavuot y la elección voluntaria de Rut?',
      '¿Por qué el concepto de jésed ocupa un lugar estructural en la redención según Meguilat Rut?',
    ],
    is_duplicate_rss: false,
    canonical_page: true,
    featured: true,
    path: '/series',
  },
  {
    id: '2',
    title: 'Sin Torá Oral no hay corona: El problema del Rey David y la Halajá',
    subtitle: 'Tradición, autoridad interpretativa y continuidad en el judaísmo',
    slug: 'es-yeshua-el-mesias-david-tora-oral',
    series: 'Torá Oral',
    category: 'Torá Oral',
    libraryCategory: 'Torá Oral',
    level: 'Intermedio',
    format: ['video', 'podcast', 'pdf'],
    tags: ['Torá Oral', 'Halajá', 'Rey David', 'Fundamentos', 'Moab', 'Yeshúa', 'Mishná', 'Talmud'],
    youtube_url: 'https://www.youtube.com/watch?v=EC9rpUD_nFY',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=0-uAsMYuRxs',
    spotify_url: enlaceSpotify(episodios[1]),
    duration: '28:44',
    description:
      'El error de leer la Biblia de forma puramente literal: por qué la legitimidad del Rey David, la halajá y la esperanza mesiánica dependen estructuralmente de la Torá Oral.',
    sources: ['Devarim 17:8–11', 'Devarim 23:4–5', 'Mishná Yevamot 8:3', 'Rambam, Hiljot Mamrim 1:1'],
    material_type: 'own_pdf',
    pdf_title: 'Sin Torá Oral no hay corona — Documento base de estudio',
    pdf_url: '/pdfs/sin-torah-oral-no-hay-corona.pdf',
    has_pdf_file: true,
    material_group_id: 'pdf-sin-tora-oral',
    study_guide: [
      {
        heading: 'Por qué el literalismo desarma el propio texto bíblico',
        paragraphs: [
          'Una lectura aislada de la letra escrita —desconectada de la tradición interpretativa recibida por Israel— tropieza con preguntas que el propio Tanaj presupone resueltas: cómo observar Shabat, qué constituye la shejitá, cómo se calcula el calendario o por qué la casa de David es legítima a pesar de su ascendencia moabita.',
          'Este estudio muestra cómo la Torá Escrita y la Torá Oral forman una única revelación orgánica confiada al estudio responsable de las generaciones.',
        ],
        quote: {
          source: 'Devarim 17:11',
          hebrew: 'עַל־פִּי הַתּוֹרָה אֲשֶׁר יוֹרוּךָ ... לֹא תָסוּר מִן־הַדָּבָר אֲשֶׁר־יַגִּידוּ לְךָ',
          transliteration: 'Al pi haTorá asher yoruja... lo tasur min hadavar asher yaguidu lejá',
          translation: '«Conforme a la instrucción que te enseñen... no te apartarás de la palabra que te declaren.»',
          commentary:
            'El propio texto de Devarim establece la autoridad del tribunal y de los Sabios para interpretar y aplicar la Torá en cada generación.',
        },
      },
    ],
    reflection_questions: [
      '¿Por qué una lectura estrictamente literal y aislada del Tanaj resulta insuficiente para aplicar mandamientos prácticos como Shabat o el calendario?',
      '¿Qué principio de autoridad interpretativa establece Devarim 17:8–11 dentro del propio texto bíblico?',
      '¿Cómo se vincula la continuidad de la casa de David con la preservación de la Torá Oral?',
    ],
    is_duplicate_rss: false,
    canonical_page: true,
    featured: true,
    path: '/series',
  },
  {
    id: '101',
    title: 'Ep 01: ¿Quién es Yeshúa? El Retorno al Origen',
    subtitle: 'El Jesús heredado frente al contexto histórico galileo',
    slug: 'galileo-ep1-quien-es-yeshua',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 1,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Introductorio',
    format: ['video', 'podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Yeshúa', 'Segundo Templo', 'Historia', 'Galilea'],
    youtube_url: 'https://www.youtube.com/watch?v=zk60Q7sS8wY',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=QBSdXIF8YGw',
    spotify_url: enlaceSpotify(episodios[2]),
    duration: '12:53',
    description:
      'Introducción histórica a la figura de Yeshúa dentro del judaísmo del siglo I: su nombre hebreo, su entorno familiar en Galilea y la distancia respecto a lecturas helenizadas posteriores.',
    sources: ['Flavio Josefo, Antigüedades Judías', 'Talmud de Jerusalén', 'Fuentes del Segundo Templo'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '102',
    title: 'Ep 02: ¿Era Yeshúa un fariseo? Las corrientes judías del siglo I',
    subtitle: 'Fariseos, saduceos, esenios y el mundo de los Sabios',
    slug: 'galileo-ep2-era-jesus-fariseo',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 2,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Introductorio',
    format: ['video', 'podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Fariseos', 'Segundo Templo', 'Beit Hilel', 'Beit Shamai', 'Historia'],
    youtube_url: 'https://www.youtube.com/watch?v=rsGOI-TOQCs',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=o0IU6Zz0gDM',
    spotify_url: enlaceSpotify(episodios[3]),
    duration: '12:49',
    description:
      'Un recorrido riguroso por las corrientes del judaísmo del Segundo Templo y cómo las discusiones internas entre escuelas —como Beit Hilel y Beit Shamai— iluminan los debates del siglo I.',
    sources: ['Mishná Avot 1', 'Flavio Josefo, Guerra de los Judíos II', 'Talmud Bavlí, Shabat 31a'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '103',
    title: 'Ep 03: Yeshúa y los Jasidim de Galilea',
    subtitle: 'La tradición espiritual de los hombres piadosos del norte de Israel',
    slug: 'galileo-ep3-hasidim-de-galilea',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 3,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Introductorio',
    format: ['video', 'podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Jasidim', 'Galilea', 'Joni HaMeaguel', 'Janiná ben Dosá', 'Historia'],
    youtube_url: 'https://www.youtube.com/watch?v=iL46JUep8Kk',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=9NINiPa-MDk',
    spotify_url: enlaceSpotify(episodios[4]),
    duration: '14:25',
    description:
      'Análisis histórico de los Jasidim HaRishonim de Galilea —como Joni HaMeaguel y Rabí Janiná ben Dosá— y su paralelismo con la espiritualidad y las narrativas galileas del siglo I.',
    sources: ['Mishná Taanit 3:8', 'Talmud Bavlí, Berajot 34b', 'Shmuel Safrai'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '104',
    title: 'Ep 04: ¿Qué dice realmente el Talmud sobre Yeshúa? Censura y cronología',
    subtitle: 'Lectura crítica de las fuentes talmúdicas y medievales',
    slug: 'galileo-ep4-habla-el-talmud-de-jesus',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 4,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['video', 'podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Talmud', 'Fuentes Rabínicas', 'Historia', 'Censura'],
    youtube_url: 'https://www.youtube.com/watch?v=E3lgKFpvuCI',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=_E8uDLDv4Bw',
    spotify_url: enlaceSpotify(episodios[5]),
    duration: '12:59',
    description:
      'Examen serio y cronológico de los pasajes del Talmud de Babilonia frecuentemente citados en polémicas, diferenciando estratos históricos, censura medieval y contexto literario.',
    sources: ['Talmud Bavlí, Sanhedrín 43a y 107b', 'Peter Schäfer', 'Manuscritos de Múnich'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '105',
    title: 'Ep 05: Lekayem: La Cerca de la Torá y la Radicalización Ética',
    subtitle: 'El sentido hebreo de «anular» y «cumplir» la Torá',
    slug: 'galileo-ep5-lekayem',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 5,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Avanzado',
    format: ['video', 'podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Lekayem', 'Torá', 'Hermenéutica', 'Halajá', 'Ética'],
    youtube_url: 'https://www.youtube.com/watch?v=eOr-Z4iPrkI',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=lCsPuOoxZZc',
    spotify_url: enlaceSpotify(episodios[6]),
    duration: '17:41',
    description:
      'Estudio filológico y halájico de los términos rabínicos levatel (invalidar) y lekayem (sostener/confirmar la Torá), y cómo iluminan el debate interpretativo en Mateo 5:17.',
    sources: ['Pirkei Avot 1:1', 'Pirkei Avot 4:9', 'Terminología rabínica del siglo I'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '106',
    title: 'Ep 06: ¿Violó la Ley? Sanidad, Vida y Halajá en el Shabat',
    subtitle: 'Pikuaj néfesh y la discusión legal sobre el Shabat',
    slug: 'galileo-ep6-violo-la-ley',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 6,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['video', 'podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Shabat', 'Halajá', 'Pikuaj Néfesh', 'Torá Oral'],
    youtube_url: 'https://www.youtube.com/watch?v=Yj_kVoGD_8Y',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=59z_Am_S9vw',
    spotify_url: enlaceSpotify(episodios[7]),
    duration: '11:11',
    description:
      'Análisis de los relatos de sanidad en Shabat a la luz de la Mishná y la Mejiltá: el principio rabínico de que el Shabat fue entregado al ser humano y que la vida prevalece.',
    sources: ['Mejiltá de Rabí Ishmael, Ki Tisá', 'Talmud Bavlí, Yomá 85b', 'Mishná Shabat 18:3'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '107',
    title: 'Ep 07: ¿Cielo o Tierra? El significado de «Maljut Shamayim»',
    subtitle: 'El Reino de los Cielos en la liturgia y el pensamiento judío',
    slug: 'galileo-ep7-maljut-shamayim',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 7,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['video', 'podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Maljut Shamayim', 'Shemá', 'Liturgia', 'Pensamiento judío'],
    youtube_url: 'https://www.youtube.com/watch?v=VZm70EhsL4o',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=qWEtrNcLZbo',
    spotify_url: enlaceSpotify(episodios[8]),
    duration: '10:23',
    description:
      'Por qué «Maljut Shamayim» no significa abandonar la tierra hacia las nubes, sino aceptar el yugo de la soberanía divina en la historia, la ética y el recitado diario del Shemá.',
    sources: ['Mishná Berajot 2:2', 'Sidur — Alenu Leshabéaj', 'Sifré Devarim'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '108',
    title: 'Ep 08: ¿Magia o Santidad? Los sanadores y el mundo espiritual de Israel',
    subtitle: 'El contexto galileo frente a las acusaciones de hechicería',
    slug: 'galileo-ep8-fisica-espiritual-milagros',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 8,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['video', 'podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Milagros', 'Segundo Templo', 'Tefilá', 'Historia'],
    youtube_url: 'https://www.youtube.com/watch?v=nDs7tTI4Q_E',
    podcast_youtube_url: 'https://www.youtube.com/watch?v=ZaEXn9PgRwI',
    spotify_url: enlaceSpotify(episodios[9]),
    duration: '11:25',
    description:
      'Cómo diferenciaba el judaísmo antiguo entre prácticas mágicas prohibidas por la Torá y la tefilá intercesora de los sabios y hombres piadosos de Israel.',
    sources: ['Devarim 18:10–12', 'Mishná Sanhedrín 7:11', 'Talmud Bavlí, Berajot 34b'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '109',
    title: 'Ep 09: La aristocracia del Templo y el silencio de los Fariseos',
    subtitle: 'Tensiones políticas y económicas en la Jerusalén del siglo I',
    slug: 'galileo-ep9-mafia-del-templo',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 9,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Templo', 'Fariseos', 'Pesaj', 'Jerusalén', 'Historia'],
    podcast_youtube_url: 'https://www.youtube.com/watch?v=xHJgw3AWSH4',
    spotify_url: enlaceSpotify(episodios[10]),
    duration: '11:42',
    description:
      'Las críticas documentadas en el propio Talmud contra la corrupción de ciertas casas sacerdotales nombradas por Roma y su relación con los sucesos de Pesaj en Jerusalén.',
    sources: ['Talmud Bavlí, Pesajim 57a', 'Tosefta Menajot 13:21', 'Flavio Josefo'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '110',
    title: 'Ep 10: La Mishná frente a Caifás: Procedimiento judicial judío',
    subtitle: 'Las garantías procesales del Sanhedrín en el tratado Sanhedrín',
    slug: 'galileo-ep10-mishna-vs-caifas',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 10,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Mishná', 'Sanhedrín', 'Caifás', 'Halajá', 'Derecho judío'],
    podcast_youtube_url: 'https://www.youtube.com/watch?v=_IRWm_0MrcM',
    spotify_url: enlaceSpotify(episodios[11]),
    duration: '11:46',
    description:
      'Comparación detallada entre los requisitos de la Mishná Sanhedrín para juicios capitales —prohibición de sesiones nocturnas o en víspera de festividad— y la audiencia política ante Caifás.',
    sources: ['Mishná Sanhedrín 4:1', 'Mishná Makot 1:10', 'Historia jurídica del Segundo Templo'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '111',
    title: 'Ep 11: ¿Por qué fue crucificado? La jurisdicción imperial romana',
    subtitle: 'La crucifixión como pena política de Roma en Judea',
    slug: 'galileo-ep11-por-que-crucificado',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 11,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Roma', 'Pilato', 'Segundo Templo', 'Historia'],
    podcast_youtube_url: 'https://www.youtube.com/watch?v=yH6Tq0qhcUI',
    spotify_url: enlaceSpotify(episodios[12]),
    duration: '11:04',
    description:
      'Análisis histórico del gobierno de Poncio Pilato, el delito de sedición bajo la ley romana y por qué la pena de crucifixión era exclusivamente un instrumento imperial.',
    sources: ['Filón de Alejandría, Legatio ad Gaium', 'Flavio Josefo', 'Derecho romano provincial'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '112',
    title: 'Ep 12: El origen histórico del mito del deicidio',
    subtitle: 'Cómo se gestó una distorsión teológica y su refutación histórica',
    slug: 'galileo-ep12-mito-deicidio',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 12,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Historia', 'Segundo Templo', 'Fuentes Rabínicas'],
    podcast_youtube_url: 'https://www.youtube.com/watch?v=riXByAFnUvY',
    spotify_url: enlaceSpotify(episodios[13]),
    duration: '11:16',
    description:
      'Investigación histórica sobre cómo las tensiones posteriores al siglo I desplazaron la responsabilidad imperial hacia el pueblo judío, y las claves documentales que desmontan el mito.',
    sources: ['Historia del siglo I–IV', 'Fuentes patrísticas y rabínicas comparadas'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '113',
    title: 'Ep 13: La misión a las naciones y el marco de los Bnei Noaj',
    subtitle: 'El pacto universal en la tradición de Israel',
    slug: 'galileo-ep13-bnei-noaj',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 13,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Avanzado',
    format: ['podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Bnei Noaj', 'Naciones', 'Rambam', 'Pensamiento judío'],
    podcast_youtube_url: 'https://www.youtube.com/watch?v=5m9g9NKF3L0',
    spotify_url: enlaceSpotify(episodios[14]),
    duration: '11:21',
    description:
      'Estudio sobre el concepto rabínico de los Bnei Noaj (los hijos de Noaj), los temerosos de Dios (Yirei Shamayim) en las sinagogas antiguas y el debate del siglo I sobre las naciones.',
    sources: ['Tosefta Avodá Zará 8:4', 'Talmud Bavlí, Sanhedrín 56a', 'Rambam, Hiljot Melajim 8'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '114',
    title: 'Ep 14: De Jerusalén a Roma: La helenización del mensaje',
    subtitle: 'La separación progresiva entre el mundo judío y el Imperio',
    slug: 'galileo-ep14-de-jerusalen-a-roma',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 14,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Jerusalén', 'Roma', 'Helenización', 'Historia'],
    podcast_youtube_url: 'https://www.youtube.com/watch?v=o-VH8YoUAaM',
    spotify_url: enlaceSpotify(episodios[15]),
    duration: '11:46',
    description:
      'Cómo las revueltas judías contra Roma y la adopción de categorías filosóficas grecorromanas transformaron una discusión interna judía en una religión separada.',
    sources: ['Historia del período tanaítico', 'Transición del siglo I al II e.c.'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '115',
    title: 'Ep 15: Instrumento de luz: Yeshayahu y la visión hacia las naciones',
    subtitle: 'El pensamiento de Rambam y los profetas sobre el monoteísmo en el mundo',
    slug: 'galileo-ep15-luz-para-las-naciones',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 15,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Intermedio',
    format: ['podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Yeshayahu', 'Rambam', 'Naciones', 'Pensamiento judío'],
    podcast_youtube_url: 'https://www.youtube.com/watch?v=Qz_J9FiYvZc',
    spotify_url: enlaceSpotify(episodios[16]),
    duration: '9:16',
    description:
      'Reflexión a partir de los textos de Yeshayahu y las famosas observaciones del Rambam (Hiljot Melajim 11) sobre la difusión del conocimiento de la Torá y el monoteísmo entre las naciones.',
    sources: ['Yeshayahu 42:6 y 49:6', 'Yeshayahu 56:7', 'Rambam, Mishné Torá, Hiljot Melajim 11'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '116',
    title: 'Ep 16: La profecía de Yosef y la reparación del mundo',
    subtitle: 'Tikún Olam, memoria histórica y esperanza de redención',
    slug: 'galileo-ep16-profecia-de-jose',
    series: 'Yeshúa en lectura judía seria',
    subseries: 'El Rabino Galileo',
    episodeNumber: 16,
    category: 'El Rabino Galileo',
    libraryCategory: 'Historia y Segundo Templo',
    level: 'Avanzado',
    format: ['podcast', 'pdf'],
    tags: ['El Rabino Galileo', 'Yosef', 'Tikún Olam', 'Redención', 'Pensamiento judío'],
    podcast_youtube_url: 'https://www.youtube.com/watch?v=ByTfxk-liWM',
    spotify_url: enlaceSpotify(episodios[17]),
    duration: '9:19',
    description:
      'Cierre de la serie: la figura de Yosef en la narrativa bíblica y rabínica como símbolo de reconciliación, dignidad y esperanza de redención en el horizonte de Israel.',
    sources: ['Bereshit 45', 'Talmud Bavlí, Sucá 52a', 'Pensamiento judío clásico'],
    material_type: 'shared_series_pdf',
    pdf_title: 'Yeshúa en lectura judía seria / El Rabino Galileo — Material base de estudio',
    has_pdf_file: false,
    material_group_id: 'shared-galileo-base',
    study_guide: GALILEO_BASE_STUDY_GUIDE,
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/series',
  },
  {
    id: '200',
    title: 'Glosario introductorio de Liturgia y Sidur',
    subtitle: 'Vocabulario esencial para acercarse a la tefilá con claridad',
    slug: 'glosario-liturgia',
    series: 'Liturgia',
    category: 'Liturgia',
    libraryCategory: 'Liturgia',
    level: 'Introductorio',
    format: ['pdf'],
    tags: ['Liturgia', 'Sidur', 'Tefilá', 'Glosario', 'Berajot', 'Shabat', 'Recursos introductorios'],
    duration: '15 min lectura',
    description:
      'Guía terminológica con definiciones claras y transliteraciones de los conceptos fundamentales del Sidur: Tefilá, Berajá, Kavaná, Shemá, Amidá, Kidush y Havdalá.',
    sources: ['Sidur tradicional', 'Mishná Berajot', 'Rambam, Hiljot Tefilá'],
    material_type: 'own_pdf',
    pdf_title: 'Glosario de Liturgia — Guía interactiva de consulta',
    has_pdf_file: false,
    material_group_id: 'guide-glosario-liturgia',
    study_guide: [
      {
        heading: 'Conceptos fundamentales del Sidur',
        paragraphs: [
          'El estudio de la liturgia judía comienza por familiarizarse con su lenguaje propio. Cada término del Sidur encierra siglos de reflexión bíblica, poesía litúrgica y estructura comunitaria.',
          'Tefilá (תְּפִלָּה): suele traducirse como «oración», aunque su raíz hebrea (p-l-l) remite al acto de evaluarse y situarse con honestidad ante el Creador. Kavaná (כַּוָּנָה): dirección interior, atención plena y conciencia de las palabras pronunciadas.',
        ],
        quote: {
          source: 'Mishná Berajot 5:1',
          hebrew: 'אֵין עוֹמְדִין לְהִתְפַּלֵּל אֶלָּא מִתּוֹךְ כֹּבֶד רֹאשׁ',
          transliteration: 'Ein omdín lehitpalel elá mitoj kóved rosh',
          translation: '«No se pone uno de pie para orar sino desde una actitud de serenidad y reverencia.»',
          commentary:
            'Los primeros piadosos (Jasidim HaRishonim) aguardaban en silencio antes de la tefilá para orientar su corazón hacia el Creador.',
        },
      },
      {
        heading: 'Estructura básica de los rezos diarios y de Shabat',
        paragraphs: [
          'Berajá (בְּרָכָה): bendición que reconoce el origen divino de cada momento cotidiano —alimentos, estudio de la Torá, amanecer y festividades. Shemá Israel (שְׁמַע יִשְׂרָאֵל): declaración central de la unidad divina tomada de Devarim 6:4.',
          'Amidá (עֲמִידָה): la plegaria central recitada de pie y en silencio, compuesta por alabanza, peticiones y gratitud. Kidush y Havdalá: las santificaciones que marcan la entrada y la salida del Shabat y los días festivos.',
        ],
      },
    ],
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/biblioteca',
  },
  {
    id: '201',
    title: 'Hoja de fuentes: El concepto de Teshuvá en la tradición judía',
    subtitle: 'El retorno como proceso ético, consciente y transformador',
    slug: 'hoja-fuentes-teshuva',
    series: 'Pensamiento judío',
    category: 'Pensamiento judío',
    libraryCategory: 'Pensamiento judío',
    level: 'Intermedio',
    format: ['pdf'],
    tags: ['Teshuvá', 'Pensamiento judío', 'Rambam', 'Ética', 'Hojas de fuentes', 'Midot'],
    duration: '20 min lectura',
    description:
      'Selección comentada de fuentes clásicas sobre la teshuvá —desde el Tanaj hasta Hiljot Teshuvá del Rambam— entendida como retorno consciente, reparación y crecimiento moral.',
    sources: ['Devarim 30:1–14', 'Talmud Bavlí, Yomá 86a–b', 'Rambam, Hiljot Teshuvá 1–2'],
    material_type: 'own_pdf',
    pdf_title: 'Hoja de fuentes: Teshuvá — Guía interactiva de estudio',
    has_pdf_file: false,
    material_group_id: 'guide-fuentes-teshuva',
    study_guide: [
      {
        heading: 'Qué significa realmente Teshuvá',
        paragraphs: [
          'En hebreo, Teshuvá (תְּשׁוּבָה) proviene de la raíz shuv («volver», «retornar»). No se reduce a un sentimiento pasajero de culpa, sino a un proceso lúcido de revisión personal, reconocimiento del error, reparación del daño causado al prójimo y decisión firme para el futuro.',
          'En el pensamiento judío, la capacidad de hacer teshuvá expresa la libertad moral del ser humano: nadie queda definitivamente encerrado en sus errores pasados cuando asume la responsabilidad de corregir su camino.',
        ],
        quote: {
          source: 'Rambam, Hiljot Teshuvá 2:2',
          hebrew: 'וּמַה הִיא הַתְּשׁוּבָה? הוּא שֶׁיַּעֲזֹב הַחוֹטֵא חֶטְאוֹ וִיסִירוֹ מִמַּחֲשַׁבְתּוֹ',
          transliteration: 'Umá hi hateshuvá? Hu sheyaazov hajoté jetó visiró mimajshavtó',
          translation: '«¿Y qué es la teshuvá? Que la persona abandone su falta, la aparte de su pensamiento y resuelva en su corazón no volver a cometerla.»',
          commentary:
            'Rambam sintetiza cuatro pasos concretos: abandono del acto, arrepentimiento sincero, confesión verbal (vidúi) y resolución verificable ante una situación equivalente.',
        },
      },
      {
        heading: 'Entre el ser humano y su prójimo (Bein Adam leJaveró)',
        paragraphs: [
          'La Mishná en el tratado Yomá (8:9) establece un principio ético irrenunciable: las faltas cometidas contra otra persona no quedan reparadas únicamente mediante la oración o el ayuno hasta que se haya restituido el daño y pedido disculpas con sinceridad.',
        ],
      },
    ],
    reflection_questions: [
      '¿Qué diferencia práctica existe entre sentir culpa pasajera y realizar el proceso de teshuvá descrito por Rambam?',
      '¿Por qué la Mishná en Yomá 8:9 distingue entre faltas ante Dios y faltas entre seres humanos?',
      '¿Qué hábito concreto puedes revisar esta semana desde el principio de retorno y reparación?',
    ],
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/biblioteca',
  },
  {
    id: '202',
    title: 'Fundamentos del Judaísmo: Torá, Halajá y Tradición Viva',
    subtitle: 'Mapa introductorio para estudiar con orden desde las fuentes',
    slug: 'fundamentos-que-es-el-judaismo',
    series: 'Fundamentos del Judaísmo',
    category: 'Fundamentos',
    libraryCategory: 'Fundamentos',
    level: 'Introductorio',
    format: ['pdf'],
    tags: ['Fundamentos', 'Torá', 'Halajá', 'Tanaj', 'Mishná', 'Talmud', 'Introducción'],
    duration: '18 min lectura',
    description:
      'Guía estructurada que presenta los pilares del judaísmo —Tanaj, Torá Oral, halajá, ciclo litúrgico y estudio en comunidad— para orientar a quien inicia su recorrido en el Beit Midrash.',
    sources: ['Pirkei Avot 1:2', 'Devarim 6:4–9', 'Rambam, Introducción al Comentario de la Mishná'],
    material_type: 'own_pdf',
    pdf_title: 'Fundamentos del Judaísmo — Guía introductoria de estudio',
    has_pdf_file: false,
    material_group_id: 'guide-fundamentos-judaismo',
    study_guide: [
      {
        heading: 'Una tradición que integra pensamiento, texto y vida cotidiana',
        paragraphs: [
          'El judaísmo no se define únicamente como una lista abstracta de creencias, sino como un pacto histórico y formativo expresado mediante el estudio de la Torá, el servicio interior (avodá) y los actos de bondad (guemilut jasadim).',
          'Quien se acerca por primera vez a las fuentes judías descubre rápidamente que la pregunta fundamental no es solo «qué dice el versículo», sino cómo lo recibió, comprendió y vivió el pueblo de Israel a lo largo de las generaciones.',
        ],
        quote: {
          source: 'Pirkei Avot 1:2',
          hebrew: 'עַל שְׁלֹשָׁה דְּבָרִים הָעוֹלָם עוֹמֵד: עַל הַתּוֹרָה וְעַל הָעֲבוֹדָה וְעַל גְּמִילוּת חֲסָדִים',
          transliteration: 'Al shloshá devarim haolam omed: al haTorá veal haavodá veal guemilut jasadim',
          translation: '«Sobre tres cosas se sostiene el mundo: sobre la Torá, sobre el servicio divino y sobre los actos de bondad.»',
          commentary:
            'Shimón HaTzadik resume la arquitectura entera del judaísmo en un equilibrio inseparable entre estudio riguroso, relación espiritual y responsabilidad ética hacia el prójimo.',
        },
      },
      {
        heading: 'La biblioteca esencial: del Tanaj al Shulján Aruj',
        paragraphs: [
          'Para estudiar con método conviene distinguir cuatro grandes capas de la biblioteca judía: el Tanaj (Torá, Neviím y Ketuvim), la Mishná y el Talmud (donde se cristaliza la discusión de la Torá Oral), los comentaristas clásicos (como Rashí, Rambán e Ibn Ezra) y los códigos halájicos (Mishné Torá del Rambam y Shulján Aruj).',
          'Cada nivel dialoga con el anterior: la halajá (de la raíz halaj, «caminar») traduce los principios eternos de la Torá en pasos concretos para el hogar, el tiempo sagrado y la ética diaria.',
        ],
      },
    ],
    reflection_questions: [
      '¿Cómo se complementan los tres pilares de Pirkei Avot 1:2 (Torá, avodá y guemilut jasadim) en la vida diaria?',
      '¿Por qué el término halajá proviene de la raíz hebrea «caminar» y qué revela eso sobre la práctica judía?',
      '¿Cuál de las cuatro capas de la biblioteca judía deseas explorar primero en tu estudio personal?',
    ],
    is_duplicate_rss: false,
    canonical_page: true,
    featured: true,
    path: '/biblioteca',
  },
  {
    id: '203',
    title: 'Parashat Bereshit con Rashí: ¿Por qué la Torá comienza con la Creación?',
    subtitle: 'Introducción a la lectura semanal de la Torá junto a los mefarshim',
    slug: 'parasha-bereshit-rashi',
    series: 'Parashá y Torá con Rashí',
    category: 'Parashá',
    libraryCategory: 'Parashá',
    level: 'Introductorio',
    format: ['pdf'],
    tags: ['Parashá', 'Bereshit', 'Rashí', 'Torá', 'Mefarshim', 'Creación'],
    duration: '16 min lectura',
    description:
      'Estudio del primer comentario de Rashí sobre Bereshit 1:1, la gramática de «Bereshit bará», la dignidad del ser humano creado a imagen divina y el sentido del Shabat.',
    sources: ['Bereshit 1:1–2:3', 'Rashí sobre Bereshit 1:1', 'Midrash Tanjumá Bereshit 11'],
    material_type: 'own_pdf',
    pdf_title: 'Parashat Bereshit con Rashí — Hoja de estudio semanal',
    has_pdf_file: false,
    material_group_id: 'guide-parasha-bereshit',
    study_guide: [
      {
        heading: 'La pregunta inaugural de Rabí Itzjak en el comentario de Rashí',
        paragraphs: [
          'Antes de explicar un solo relato de la Creación, Rashí abre todo su comentario a la Torá citando a Rabí Itzjak: si la Torá es ante todo un libro de instrucción y mandamientos, ¿por qué no comienza en Shemot 12 con la primera mitzvá entregada al pueblo de Israel?',
          'Esta pregunta revela la naturaleza misma del comentario judío clásico: cada palabra, orden y silencio del texto bíblico responde a un propósito pedagógico y moral.',
        ],
        quote: {
          source: 'Bereshit 1:1 · Rashí',
          hebrew: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ',
          transliteration: 'Bereshit bará Elohim et hashamayim veet haáretz',
          translation: '«En el comienzo de la creación de Dios de los cielos y la tierra...»',
          commentary:
            'Rashí observa que la palabra «Bereshit» está en estado constructo: invita a leer la Creación no como crónica científica, sino como fundamento de la soberanía del Creador y de la vocación moral de la humanidad.',
        },
      },
      {
        heading: 'Tzelem Elohim y la corona del séptimo día',
        paragraphs: [
          'La semana de la Creación culmina en dos realidades complementarias: la formación del ser humano (Adam) con libertad y responsabilidad moral, y la santificación del tiempo a través del Shabat (Bereshit 2:1–3).',
          'Estudiar la Parashá semanal con Rashí enseña a escuchar el hebreo con paciencia, diferenciando el sentido llano (peshat) de la homilética clásica (derash).',
        ],
      },
    ],
    reflection_questions: [
      '¿Qué nos enseña el hecho de que Rashí inicie el comentario de la Torá con una pregunta sobre su estructura?',
      '¿Qué diferencia hay entre leer Bereshit 1 como una crónica física y leerlo como fundamento ético del universo?',
      '¿Por qué la santificación del Shabat cierra el relato de la Creación en lugar de un objeto físico?',
    ],
    is_duplicate_rss: false,
    canonical_page: true,
    featured: true,
    path: '/biblioteca',
  },
  {
    id: '204',
    title: 'Parashat Lej Lejá: El llamado a caminar hacia uno mismo',
    subtitle: 'Avraham, la hospitalidad, la fe activa y la lectura de Rashí y Rambán',
    slug: 'parasha-lej-leja-caminar',
    series: 'Parashá y Torá con Rashí',
    category: 'Parashá',
    libraryCategory: 'Parashá',
    level: 'Intermedio',
    format: ['pdf'],
    tags: ['Parashá', 'Lej Lejá', 'Bereshit', 'Avraham', 'Rashí', 'Rambán', 'Emuná'],
    duration: '18 min lectura',
    description:
      'Análisis contextual de Bereshit 12:1–3: el significado hebreo de «Lej Lejá», el contraste entre Rashí y los sabios sobre el beneficio del viaje y la vocación de bendición para todas las familias de la tierra.',
    sources: ['Bereshit 12:1–7', 'Rashí sobre Bereshit 12:1', 'Bereshit Rabá 39:1'],
    material_type: 'own_pdf',
    pdf_title: 'Parashat Lej Lejá — Estudio con Rashí y Midrash',
    has_pdf_file: false,
    material_group_id: 'guide-parasha-lej-leja',
    study_guide: [
      {
        heading: '«Vete por tu bien»: el matiz hebreo de Lej Lejá',
        paragraphs: [
          'El mandato divino dirigido a Avraham se expresa con una fórmula hebrea doblemente reflexiva: Lej Lejá («vete para ti»). Rashí explica que esas dos palabras significan «para tu propio provecho y para tu bien»: abandonar la inercia del entorno heredado es la condición para desplegar el propio propósito.',
          'En el pensamiento judío, la emuná (fidelidad y confianza activa) de Avraham no consiste en renunciar a la razón, sino en dar el paso hacia la responsabilidad moral incluso cuando el camino se revela paso a paso.',
        ],
        quote: {
          source: 'Bereshit 12:1–2',
          hebrew: 'לֶךְ־לְךָ מֵאַרְצְךָ וּמִמּוֹלַדְתְּךָ ... וֶהְיֵה בְּרָכָה',
          transliteration: 'Lej lejá meartzejá umimoladtejá... vehyé berajá',
          translation: '«Vete para ti de tu tierra y de tu lugar natal... y sé una bendición.»',
          commentary:
            'El Midrash destaca que la promesa culmina en un imperativo ético: «sé una bendición». La elección de Avraham nunca es privilegio cerrado, sino vocación de servicio hacia todas las familias de la tierra.',
        },
      },
      {
        heading: 'El diálogo entre texto y horizonte universal',
        paragraphs: [
          'En Bereshit 12:3 aparece la promesa fundacional: «En ti serán bendecidas todas las familias de la tierra». Los comentaristas subrayan que la vida justa, la hospitalidad y el reconocimiento del Creador en la casa de Avraham se convierten en fuente de luz y orientación moral para las naciones.',
        ],
      },
    ],
    reflection_questions: [
      '¿Qué añade la traducción literal «para tu bien» (Rashí) a la comprensión del viaje de Avraham?',
      '¿Por qué el mandato «y sé una bendición» transforma la idea de pacto en una tarea ética diaria?',
      '¿Qué inercias personales conviene revisar hoy para responder a un camino de crecimiento consciente?',
    ],
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/biblioteca',
  },
  {
    id: '205',
    title: 'Midot y carácter en Pirkei Avot: La ética cotidiana de los Sabios',
    subtitle: 'Estudio práctico de humildad, escucha y responsabilidad personal',
    slug: 'pensamiento-midot-pirkei-avot',
    series: 'Pensamiento Judío',
    category: 'Pensamiento judío',
    libraryCategory: 'Pensamiento judío',
    level: 'Introductorio',
    format: ['pdf'],
    tags: ['Pensamiento judío', 'Pirkei Avot', 'Midot', 'Ética', 'Musar', 'Hilel'],
    duration: '15 min lectura',
    description:
      'Recorrido comentado por enseñanzas clave de Pirkei Avot —Hilel, Ben Zomá y Rabí Tarfón— sobre el perfeccionamiento del carácter (tikún hamidot) y el equilibrio entre estudio y acción.',
    sources: ['Pirkei Avot 1:14', 'Pirkei Avot 2:16', 'Pirkei Avot 4:1', 'Rambam, Shemoná Perakim'],
    material_type: 'own_pdf',
    pdf_title: 'Midot y Pirkei Avot — Hoja de fuentes comentada',
    has_pdf_file: false,
    material_group_id: 'guide-midot-pirkei-avot',
    study_guide: [
      {
        heading: '¿Quién es sabio, fuerte y rico? La inversión ética de Ben Zomá',
        paragraphs: [
          'El tratado Pirkei Avot («Ética de los Padres») ocupa un lugar singular dentro de la Mishná: en lugar de abordar una ley ritual específica, reúne el legado moral y formativo de las generaciones de Sabios.',
          'En Pirkei Avot 4:1, Ben Zomá redefine la sabiduría, la fortaleza, la riqueza y el honor desde el dominio interior: verdadero sabio es quien aprende de toda persona, y verdadero fuerte es quien gobierna su propio impulso.',
        ],
        quote: {
          source: 'Pirkei Avot 4:1',
          hebrew: 'אֵיזֶהוּ חָכָם? הַלּוֹמֵד מִכָּל אָדָם',
          transliteration: 'Eizehu jajam? Halomed mikol adam',
          translation: '«¿Quién es sabio? Quien aprende de toda persona.»',
          commentary:
            'La humildad intelectual (anavá) es la puerta de entrada al Beit Midrash: solo quien sabe escuchar descubre sabiduría incluso allí donde no esperaba encontrarla.',
        },
      },
      {
        heading: 'Responsabilidad y continuidad: la máxima de Rabí Tarfón',
        paragraphs: [
          'Frente a la parálisis del perfeccionismo, Rabí Tarfón enseña (Avot 2:16): «No te corresponde completar la obra, pero tampoco eres libre de desistir de ella». La vida ética se construye mediante fidelidad constante a nuestra parte de la tarea.',
        ],
      },
    ],
    reflection_questions: [
      '¿Cómo cambia nuestra manera de dialogar cuando aplicamos la definición de sabiduría de Ben Zomá?',
      '¿En qué área de tu estudio o vida diaria necesitas recordar hoy la enseñanza de Rabí Tarfón (Avot 2:16)?',
      '¿Por qué el judaísmo ubica un tratado de ética (Avot) dentro del cuerpo legal de la Mishná?',
    ],
    is_duplicate_rss: false,
    canonical_page: true,
    path: '/biblioteca',
  },
];

export const LEARNING_PATHS: LearningPathData[] = [
  {
    id: 'intro',
    slug: 'empieza-aqui',
    title: 'Ruta introductoria',
    shortTitle: 'Si eres nuevo, empieza aquí',
    subtitle: 'Primeros pasos en el Beit Midrash',
    description:
      'Para quienes comienzan a acercarse al estudio judío y desean una base clara, ordenada y respetuosa de las fuentes.',
    audience: 'Estudiantes nuevos y lectores que desean comprender cómo se estudia Torá, liturgia y tradición judía sin improvisación.',
    outcomes: [
      'Comprender qué es la tradición escrita y oral en el judaísmo.',
      'Familiarizarse con el vocabulario esencial del Sidur y la tefilá.',
      'Conocer cómo leer un texto bíblico junto a las fuentes rabínicas.',
    ],
    level: 'Introductorio',
    estimatedTime: '2 hrs de estudio',
    heroImage: '/vissual-assets/images/hero_beit_midrash.webp',
    cardTone: 'navy',
    modules: [
      {
        id: 'intro-m1',
        title: 'Glosario introductorio de Liturgia y Sidur',
        summary: 'Familiarízate con los términos esenciales de la vida litúrgica judía.',
        shiurSlug: 'glosario-liturgia',
        readerSlug: 'glosario-liturgia',
        duration: '15 min',
        formatLabel: 'Guía de lectura',
      },
      {
        id: 'intro-m2',
        title: 'Sin Torá Oral no hay corona',
        summary: 'Por qué el judaísmo no lee el texto bíblico de forma aislada de la transmisión de los Sabios.',
        shiurSlug: 'es-yeshua-el-mesias-david-tora-oral',
        readerSlug: 'es-yeshua-el-mesias-david-tora-oral',
        duration: '28:44',
        formatLabel: 'Video + Podcast + PDF',
      },
      {
        id: 'intro-m3',
        title: 'De Moav al Mashíaj: Rut y Shavuot',
        summary: 'Aplica el método contextual y rabínico sobre un texto completo del Tanaj.',
        shiurSlug: 'de-moav-al-mashiaj',
        readerSlug: 'de-moav-al-mashiaj',
        duration: '20:57',
        formatLabel: 'Video + Podcast + PDF',
      },
    ],
  },
  {
    id: 'tora-oral',
    slug: 'tora-oral',
    title: 'Ruta de Torá Oral',
    shortTitle: 'Ruta: Torá Oral',
    subtitle: 'Transmisión, halajá y continuidad',
    description:
      'Para comprender la centralidad de la tradición oral, la autoridad de los jajamim y la estructura viva de la halajá.',
    audience: 'Quienes desean superar el literalismo aislado y entender cómo dialogan Tanaj, Mishná, Talmud y halajá.',
    outcomes: [
      'Distinguir la relación orgánica entre Torá Escrita y Torá Oral.',
      'Analizar casos halájicos concretos en torno a Rut, Shabat y el Sanhedrín.',
      'Reconocer la terminología interpretativa clásica (levatel y lekayem).',
    ],
    level: 'Intermedio',
    estimatedTime: '2.5 hrs de estudio',
    heroImage: '/vissual-assets/images/hebrew_text_macro.webp',
    cardTone: 'ivory',
    modules: [
      {
        id: 'to-m1',
        title: 'Sin Torá Oral no hay corona: David y la Halajá',
        summary: 'Estudio central sobre Devarim 23:4, Yevamot 76b y la necesidad de la tradición interpretativa.',
        shiurSlug: 'es-yeshua-el-mesias-david-tora-oral',
        readerSlug: 'es-yeshua-el-mesias-david-tora-oral',
        duration: '28:44',
        formatLabel: 'Video + Podcast + PDF',
      },
      {
        id: 'to-m2',
        title: 'Lekayem: La Cerca de la Torá y la Radicalización Ética',
        summary: 'Terminología rabínica clásica para sostener e interpretar los mandamientos.',
        shiurSlug: 'galileo-ep5-lekayem',
        readerSlug: 'galileo-ep5-lekayem',
        duration: '17:41',
        formatLabel: 'Video + Podcast + Guía',
      },
      {
        id: 'to-m3',
        title: 'Sanidad, Vida y Halajá en el Shabat',
        summary: 'El principio de pikuaj néfesh en la Mishná y la Mejiltá.',
        shiurSlug: 'galileo-ep6-violo-la-ley',
        readerSlug: 'galileo-ep6-violo-la-ley',
        duration: '11:11',
        formatLabel: 'Video + Podcast + Guía',
      },
      {
        id: 'to-m4',
        title: 'La Mishná frente a Caifás: Procedimiento del Sanhedrín',
        summary: 'Garantías procesales de la ley judía en el tratado Sanhedrín.',
        shiurSlug: 'galileo-ep10-mishna-vs-caifas',
        readerSlug: 'galileo-ep10-mishna-vs-caifas',
        duration: '11:46',
        formatLabel: 'Podcast + Guía',
      },
    ],
  },
  {
    id: 'festividades',
    slug: 'festividades',
    title: 'Ruta de Festividades',
    shortTitle: 'Ruta: Festividades y Meguilot',
    subtitle: 'El calendario de Israel como camino formativo',
    description:
      'Para estudiar los mo\'adim del calendario judío desde sus fuentes bíblicas, Meguilot, símbolos y enseñanzas.',
    audience: 'Personas y familias que buscan vivir y comprender Shabat y las festividades con fundamento textual.',
    outcomes: [
      'Comprender la relación entre Shavuot, la entrega de la Torá y Meguilat Rut.',
      'Profundizar en el sentido halájico y espiritual del Shabat.',
      'Conocer el vocabulario litúrgico de los días festivos.',
    ],
    level: 'Introductorio',
    estimatedTime: '1.5 hrs de estudio',
    heroImage: '/vissual-assets/images/water_golden_reflection.webp',
    cardTone: 'white',
    modules: [
      {
        id: 'fest-m1',
        title: 'De Moav al Mashíaj: El Misterio de Rut y Shavuot',
        summary: 'Estudio completo sobre Shavuot, jésed, redención familiar y Meguilat Rut.',
        shiurSlug: 'de-moav-al-mashiaj',
        readerSlug: 'de-moav-al-mashiaj',
        duration: '20:57',
        formatLabel: 'Video + Podcast + PDF',
      },
      {
        id: 'fest-m2',
        title: 'Sanidad, Vida y Ritual en el Shabat',
        summary: 'Cómo la halajá protege la dignidad de la vida dentro de la santidad del Shabat.',
        shiurSlug: 'galileo-ep6-violo-la-ley',
        readerSlug: 'galileo-ep6-violo-la-ley',
        duration: '11:11',
        formatLabel: 'Video + Podcast + Guía',
      },
      {
        id: 'fest-m3',
        title: 'Glosario de Liturgia y Sidur',
        summary: 'Kidush, Havdalá, Berajot y términos clave del calendario hebreo.',
        shiurSlug: 'glosario-liturgia',
        readerSlug: 'glosario-liturgia',
        duration: '15 min',
        formatLabel: 'Guía de lectura',
      },
    ],
  },
  {
    id: 'parasha',
    slug: 'parasha',
    title: 'Ruta de Parashá y Tanaj',
    shortTitle: 'Ruta: Parashá y Fuentes Bíblicas',
    subtitle: 'Lectura contextual de la Torá y los Profetas',
    description:
      'Para acompañar la lectura bíblica semanal desde la hermenéutica judía, los mefarshim y la conexión entre textos.',
    audience: 'Estudiantes que desean profundizar en la lectura del Tanaj con atención al hebreo y a los comentaristas.',
    outcomes: [
      'Conectar textos de Devarim, Bereshit, Rut y Yeshayahu con comentarios clásicos.',
      'Identificar los límites de las lecturas descontextualizadas.',
    ],
    level: 'Intermedio',
    estimatedTime: '1.5 hrs de estudio',
    heroImage: '/vissual-assets/images/clouds_golden_sky.webp',
    cardTone: 'charcoal',
    modules: [
      {
        id: 'par-m1',
        title: 'De Moav al Mashíaj: Devarim 23 y Meguilat Rut',
        summary: 'Cómo dialogan la Torá y los Escritos a través de la tradición exegética.',
        shiurSlug: 'de-moav-al-mashiaj',
        readerSlug: 'de-moav-al-mashiaj',
        duration: '20:57',
        formatLabel: 'Video + Podcast + PDF',
      },
      {
        id: 'par-m2',
        title: 'La profecía de Yosef y la reparación del mundo',
        summary: 'Claves de Bereshit y del pensamiento rabínico en torno a la reconciliación.',
        shiurSlug: 'galileo-ep16-profecia-de-jose',
        readerSlug: 'galileo-ep16-profecia-de-jose',
        duration: '9:19',
        formatLabel: 'Podcast + Guía',
      },
      {
        id: 'par-m3',
        title: 'Yeshayahu y la visión hacia las naciones',
        summary: 'Lectura profética y su recepción en el pensamiento de Rambam.',
        shiurSlug: 'galileo-ep15-luz-para-las-naciones',
        readerSlug: 'galileo-ep15-luz-para-las-naciones',
        duration: '9:16',
        formatLabel: 'Podcast + Guía',
      },
    ],
  },
  {
    id: 'pensamiento',
    slug: 'pensamiento-judio',
    title: 'Ruta de Pensamiento Judío',
    shortTitle: 'Ruta: Pensamiento Judío',
    subtitle: 'Emuná, teshuvá, ética y esperanza de redención',
    description:
      'Para profundizar en ética judía, teshuvá, Maljut Shamayim, Bnei Noaj y vida interior desde fuentes clásicas.',
    audience: 'Lectores interesados en la filosofía judía, el musar, la ética práctica y la visión histórica de Israel.',
    outcomes: [
      'Entender la teshuvá como proceso ético y de reparación según Rambam.',
      'Comprender el concepto judío de Maljut Shamayim y Bnei Noaj.',
    ],
    level: 'Intermedio',
    estimatedTime: '2 hrs de estudio',
    heroImage: '/vissual-assets/images/warm_library_interior.webp',
    cardTone: 'sand',
    modules: [
      {
        id: 'pj-m1',
        title: 'Hoja de fuentes: El concepto de Teshuvá',
        summary: 'Devarim 30, Yomá 86 y Hiljot Teshuvá del Rambam.',
        shiurSlug: 'hoja-fuentes-teshuva',
        readerSlug: 'hoja-fuentes-teshuva',
        duration: '20 min',
        formatLabel: 'Guía de lectura',
      },
      {
        id: 'pj-m2',
        title: 'El significado de Maljut Shamayim',
        summary: 'La soberanía divina en el pensamiento y la liturgia de Israel.',
        shiurSlug: 'galileo-ep7-maljut-shamayim',
        readerSlug: 'galileo-ep7-maljut-shamayim',
        duration: '10:23',
        formatLabel: 'Video + Podcast + Guía',
      },
      {
        id: 'pj-m3',
        title: 'La misión a las naciones y el marco de los Bnei Noaj',
        summary: 'El horizonte ético universal en la tradición talmúdica y en Rambam.',
        shiurSlug: 'galileo-ep13-bnei-noaj',
        readerSlug: 'galileo-ep13-bnei-noaj',
        duration: '11:21',
        formatLabel: 'Podcast + Guía',
      },
    ],
  },
  {
    id: 'avanzada',
    slug: 'avanzada-fuentes',
    title: 'Ruta avanzada de fuentes',
    shortTitle: 'Ruta: Segundo Templo y El Rabino Galileo',
    subtitle: 'Investigación histórica del siglo I',
    description:
      'Recorrido completo y cuidadoso por la serie El Rabino Galileo: historia del Segundo Templo, Talmud y contexto judío del siglo I.',
    audience: 'Estudiantes con base previa interesados en investigación histórica, fuentes talmúdicas y lectura rigurosa del siglo I.',
    outcomes: [
      'Ubicar la Galilea del siglo I en el mapa real del judaísmo del Segundo Templo.',
      'Analizar críticamente las menciones talmúdicas, las escuelas rabínicas y el contexto romano.',
      'Integrar fuentes históricas con la esperanza de redención en el pensamiento judío.',
    ],
    level: 'Avanzado',
    estimatedTime: '3.5 hrs de estudio',
    heroImage: '/vissual-assets/images/study_table_books.webp',
    cardTone: 'slate',
    modules: [
      {
        id: 'av-m1',
        title: 'Ep 01: ¿Quién es Yeshúa? El Retorno al Origen',
        summary: 'Contexto galileo e introducción metodológica.',
        shiurSlug: 'galileo-ep1-quien-es-yeshua',
        readerSlug: 'galileo-ep1-quien-es-yeshua',
        duration: '12:53',
        formatLabel: 'Video + Podcast',
      },
      {
        id: 'av-m2',
        title: 'Ep 02: Las corrientes judías del siglo I',
        summary: 'Fariseos, saduceos, esenios y escuelas de estudio.',
        shiurSlug: 'galileo-ep2-era-jesus-fariseo',
        readerSlug: 'galileo-ep2-era-jesus-fariseo',
        duration: '12:49',
        formatLabel: 'Video + Podcast',
      },
      {
        id: 'av-m3',
        title: 'Ep 04: ¿Qué dice realmente el Talmud? Censura y cronología',
        summary: 'Crítica textual e histórica de los pasajes talmúdicos.',
        shiurSlug: 'galileo-ep4-habla-el-talmud-de-jesus',
        readerSlug: 'galileo-ep4-habla-el-talmud-de-jesus',
        duration: '12:59',
        formatLabel: 'Video + Podcast',
      },
      {
        id: 'av-m4',
        title: 'Ep 05: Lekayem y la hermenéutica de la Torá',
        summary: 'Estudio filológico y halájico avanzado.',
        shiurSlug: 'galileo-ep5-lekayem',
        readerSlug: 'galileo-ep5-lekayem',
        duration: '17:41',
        formatLabel: 'Video + Podcast',
      },
      {
        id: 'av-m5',
        title: 'Ep 14: De Jerusalén a Roma: la helenización del mensaje',
        summary: 'La separación histórica tras las revueltas contra Roma.',
        shiurSlug: 'galileo-ep14-de-jerusalen-a-roma',
        readerSlug: 'galileo-ep14-de-jerusalen-a-roma',
        duration: '11:46',
        formatLabel: 'Podcast',
      },
    ],
  },
];

export const PARASHA_CYCLE_DATA: ParashaStudyItem[] = [
  {
    id: 'bereshit',
    name: 'Bereshit',
    hebrew: 'בְּרֵאשִׁית',
    book: 'Bereshit',
    torahReading: 'Bereshit 1:1 – 6:8',
    haftarah: 'Yeshayahu 42:5 – 43:10',
    theme: 'Creación, dignidad humana y santidad del Shabat',
    summary:
      'El inicio de la Torá establece la soberanía del Creador, la responsabilidad moral de Adam y Javá y la santificación del séptimo día.',
    rashiFocus: {
      verse: 'Bereshit 1:1',
      hebrew: 'אָמַר רַבִּי יִצְחָק: לֹא הָיָה צָרִיךְ לְהַתְחִיל אֶת הַתּוֹרָה אֶלָּא מֵהַחֹדֶשׁ הַזֶּה לָכֶם',
      transliteration: 'Amar Rabí Itzjak: lo hayá tzarij lehatjil et haTorá elá meHajódesh hazé lajem',
      insight:
        'Rashí explica que la Torá abre con la Creación para afirmar que toda la tierra pertenece al Creador y que la historia tiene propósito ético.',
    },
    relatedShiurSlug: 'parasha-bereshit-rashi',
  },
  {
    id: 'noaj',
    name: 'Nóaj',
    hebrew: 'נֹחַ',
    book: 'Bereshit',
    torahReading: 'Bereshit 6:9 – 11:32',
    haftarah: 'Yeshayahu 54:1 – 55:5',
    theme: 'Pacto universal, justicia y responsabilidad de las naciones',
    summary:
      'El arca, el diluvio, el arcoíris como señal del pacto eterno con toda la humanidad y el marco moral de los Bnei Noaj.',
    rashiFocus: {
      verse: 'Bereshit 6:9',
      hebrew: 'אֵלֶּה תּוֹלְדֹת נֹחַ נֹחַ אִישׁ צַדִּיק',
      transliteration: 'Ele toldot Nóaj: Nóaj ish tzadik',
      insight:
        'Rashí enseña que la principal descendencia de los justos son sus buenas acciones, antes incluso de mencionar los nombres de sus hijos.',
    },
    relatedShiurSlug: 'galileo-ep13-bnei-noaj',
  },
  {
    id: 'lej-leja',
    name: 'Lej Lejá',
    hebrew: 'לֶךְ־לְךָ',
    book: 'Bereshit',
    torahReading: 'Bereshit 12:1 – 17:27',
    haftarah: 'Yeshayahu 40:27 – 41:16',
    theme: 'El llamado de Avraham, fe activa y bendición universal',
    summary:
      'Avraham y Sará inician el camino hacia la Tierra de Israel, sostienen el pacto y encarnan una vocación de bendición para todas las familias de la tierra.',
    rashiFocus: {
      verse: 'Bereshit 12:1',
      hebrew: 'לֶךְ־לְךָ — לַהֲנָאָתְךָ וּלְטוֹבָתְךָ',
      transliteration: 'Lej lejá — lahanaatejá uletovatejá',
      insight:
        'El giro reflexivo «vete para ti» indica que el paso de valentía espiritual conduce al descubrimiento del propio propósito.',
    },
    relatedShiurSlug: 'parasha-lej-leja-caminar',
  },
  {
    id: 'vayigash',
    name: 'Vayigash',
    hebrew: 'וַיִּגַּשׁ',
    book: 'Bereshit',
    torahReading: 'Bereshit 44:18 – 47:27',
    haftarah: 'Yejezkel 37:15 – 28',
    theme: 'Responsabilidad fraternal, perdón y reconciliación de Yosef',
    summary:
      'Yehudá asume plena responsabilidad por Binyamín y Yosef se revela a sus hermanos, transformando el exilio y la fractura en reconciliación.',
    rashiFocus: {
      verse: 'Bereshit 45:4',
      hebrew: 'אֲנִי יוֹסֵף אֲחִיכֶם אֲשֶׁר־מְכַרְתֶּם אֹתִי מִצְרָיְמָה',
      transliteration: 'Aní Yosef ajijem asher mejartem otí Mitzráyma',
      insight:
        'Rashí destaca la delicadeza de Yosef al acercar a sus hermanos y consolarlos, mostrando que la verdadera grandeza repara sin humillar.',
    },
    relatedShiurSlug: 'galileo-ep16-profecia-de-jose',
  },
  {
    id: 'yitro',
    name: 'Yitró',
    hebrew: 'יִתְרוֹ',
    book: 'Shemot',
    torahReading: 'Shemot 18:1 – 20:23',
    haftarah: 'Yeshayahu 6:1 – 7:6',
    theme: 'Entrega de la Torá en el Sinaí y justicia comunitaria',
    summary:
      'Yitró aconseja a Moshé estructurar tribunales justos y el pueblo entero escucha los Diez Mandamientos (Aseret HaDibrot) al pie del monte Sinaí.',
    rashiFocus: {
      verse: 'Shemot 19:2',
      hebrew: 'וַיִּחַן שָׁם יִשְׂרָאֵל — כְּאִישׁ אֶחָד בְּלֵב אֶחָד',
      transliteration: 'Vayijan sham Israel — keish ejad belev ejad',
      insight:
        'El verbo «acampó» aparece en singular: Rashí cita la Mejiltá para enseñar que Israel solo pudo recibir la Torá cuando acampó «como una sola persona con un solo corazón».',
    },
    relatedShiurSlug: 'de-moav-al-mashiaj',
  },
  {
    id: 'ki-tisa',
    name: 'Ki Tisá',
    hebrew: 'כִּי תִשָּׂא',
    book: 'Shemot',
    torahReading: 'Shemot 30:11 – 34:35',
    haftarah: 'Melajim I 18:1 – 39',
    theme: 'El Shabat como señal del pacto y los Trece Atributos de Misericordia',
    summary:
      'La observancia del Shabat, la crisis del becerro de oro, la intercesión de Moshé y la revelación de la teshuvá con las segundas Tablas.',
    rashiFocus: {
      verse: 'Shemot 31:13',
      hebrew: 'אַךְ אֶת־שַׁבְּתֹתַי תִּשְׁמֹרוּ',
      transliteration: 'Aj et Shabtotai tishmoru',
      insight:
        'Los Sabios enseñan desde Ki Tisá que el Shabat fue entregado a Israel para la vida, fundamentando el principio de pikuaj néfesh.',
    },
    relatedShiurSlug: 'galileo-ep6-violo-la-ley',
  },
  {
    id: 'kedoshim',
    name: 'Kedoshim',
    hebrew: 'קְדֹשִׁים',
    book: 'Vayikrá',
    torahReading: 'Vayikrá 19:1 – 20:27',
    haftarah: 'Amós 9:7 – 15',
    theme: 'Santidad cotidiana, ética social y amor al prójimo',
    summary:
      'La santidad en la Torá se verifica en la honestidad comercial, el respeto a los padres, el cuidado del vulnerable y el principio «amarás a tu prójimo como a ti mismo».',
    rashiFocus: {
      verse: 'Vayikrá 19:18',
      hebrew: 'וְאָהַבְתָּ לְרֵעֲךָ כָּמוֹךָ — אָמַר רַבִּי עֲקִיבָא: זֶה כְּלָל גָּדוֹל בַּתּוֹרָה',
      transliteration: 'Veahavtá lereajá kamoja — Amar Rabí Akiva: ze klal gadol baTorá',
      insight:
        'Rashí cita a Rabí Akiva: el respeto activo y concreto hacia la dignidad del prójimo es el principio integrador de toda la Torá.',
    },
    relatedShiurSlug: 'pensamiento-midot-pirkei-avot',
  },
  {
    id: 'naso',
    name: 'Nasó',
    hebrew: 'נָשֹׂא',
    book: 'Bamidbar',
    torahReading: 'Bamidbar 4:21 – 7:89',
    haftarah: 'Shoftim 13:2 – 25',
    theme: 'La Bendición Sacerdotal, paz comunitaria y vocación de servicio',
    summary:
      'Incluye la Birkat Kohanim (Bendición Sacerdotal), las leyes de restitución ética y la dedicación armoniosa del Mishkán por todas las tribus.',
    rashiFocus: {
      verse: 'Bamidbar 6:26',
      hebrew: 'יִשָּׂא ה׳ פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם',
      transliteration: 'Isá Hashem panav eleja veyasem lejá shalom',
      insight:
        'La bendición culmina en shalom (paz e integridad): según los Sabios, no existe recipiente capaz de sostener la bendición salvo la paz.',
    },
    relatedShiurSlug: 'glosario-liturgia',
  },
  {
    id: 'shoftim',
    name: 'Shoftim',
    hebrew: 'שֹׁפְטִים',
    book: 'Devarim',
    torahReading: 'Devarim 16:18 – 21:9',
    haftarah: 'Yeshayahu 51:12 – 52:12',
    theme: 'Justicia íntegra y autoridad de la tradición interpretativa',
    summary:
      'Establece tribunales independientes, límites al poder real y la autoridad de los Sabios para transmitir y aplicar la halajá en cada generación.',
    rashiFocus: {
      verse: 'Devarim 17:11',
      hebrew: 'עַל־פִּי הַתּוֹרָה אֲשֶׁר יוֹרוּךָ ... לֹא תָסוּר',
      transliteration: 'Al pi haTorá asher yoruja... lo tasur',
      insight:
        'Rashí subraya que la unidad y continuidad viva de la Torá dependen de acudir a los jueces y maestros de cada generación.',
    },
    relatedShiurSlug: 'es-yeshua-el-mesias-david-tora-oral',
  },
  {
    id: 'nitzavim',
    name: 'Nitzavim',
    hebrew: 'נִצָּבִים',
    book: 'Devarim',
    torahReading: 'Devarim 29:9 – 30:20',
    haftarah: 'Yeshayahu 61:10 – 63:9',
    theme: 'Libertad moral, cercanía de la Torá y el retorno (Teshuvá)',
    summary:
      'Moshé afirma que la Torá no está lejana en los cielos ni más allá del mar, sino cerca del corazón para elegir la vida y retornar siempre a través de la teshuvá.',
    rashiFocus: {
      verse: 'Devarim 30:12',
      hebrew: 'לֹא בַשָּׁמַיִם הִוא',
      transliteration: 'Lo vashamayim hi',
      insight:
        'El Talmud (Bavá Metziá 59b) lee estas palabras como el fundamento de la autonomía responsable del Beit Midrash para interpretar la Torá.',
    },
    relatedShiurSlug: 'hoja-fuentes-teshuva',
  },
];

export const HEBREW_GLOSSARY_DATA: HebrewGlossaryTerm[] = [
  {
    id: 'tora',
    hebrew: 'תּוֹרָה',
    transliteration: 'Torá',
    root: 'י-ר-ה (y-r-h, guiar/enseñar)',
    category: 'Torá y Fuentes',
    shortMeaning: 'Instrucción, enseñanza y revelación',
    definition:
      'Más que «ley» en sentido jurídico estrecho, Torá significa orientación y enseñanza divina. Abarca los Cinco Libros de Moshé (Torá Escrita) y el conjunto de la tradición interpretativa (Torá Oral).',
    relatedSlug: 'fundamentos-que-es-el-judaismo',
  },
  {
    id: 'tora-shebeal-pe',
    hebrew: 'תּוֹרָה שֶׁבְּעַל פֶּה',
    transliteration: 'Torá shebe\'al pé',
    category: 'Torá y Fuentes',
    shortMeaning: 'Torá Oral',
    definition:
      'Tradición interpretativa recibida y transmitida de maestro a discípulo desde el Sinaí, cristalizada en la Mishná, el Talmud y la literatura rabínica para aplicar la Torá Escrita en cada generación.',
    relatedSlug: 'es-yeshua-el-mesias-david-tora-oral',
  },
  {
    id: 'tanaj',
    hebrew: 'תַּנַ״ךְ',
    transliteration: 'Tanaj',
    category: 'Torá y Fuentes',
    shortMeaning: 'Biblia Hebrea (Torá, Neviím y Ketuvim)',
    definition:
      'Acrónimo hebreo de las tres secciones de las Escrituras de Israel: Torá (Pentateuco), Neviím (Profetas) y Ketuvim (Escritos, como Tehilim, Proverbios y las cinco Meguilot).',
    relatedSlug: 'fundamentos-que-es-el-judaismo',
  },
  {
    id: 'mishna',
    hebrew: 'מִשְׁנָה',
    transliteration: 'Mishná',
    root: 'ש-נ-ה (sh-n-h, repetir/estudiar)',
    category: 'Torá y Fuentes',
    shortMeaning: 'Compilación fundacional de la Torá Oral',
    definition:
      'Obra redactada por Rabí Yehudá HaNasí hacia el año 200 e.c. en seis órdenes (Shishá Sedarim), que preserva las enseñanzas legales y éticas de los Tanaím.',
    relatedSlug: 'galileo-ep10-mishna-vs-caifas',
  },
  {
    id: 'talmud',
    hebrew: 'תַּלְמוּד',
    transliteration: 'Talmud',
    root: 'ל-מ-ד (l-m-d, aprender/estudiar)',
    category: 'Torá y Fuentes',
    shortMeaning: 'Estudio dialógico de la Mishná y la Guemará',
    definition:
      'Compendio del debate rabínico sobre la Mishná en sus dos versiones: el Talmud de Jerusalén (Yerushalmí) y el Talmud de Babilonia (Bavlí), centro del estudio tradicional.',
    relatedSlug: 'galileo-ep4-habla-el-talmud-de-jesus',
  },
  {
    id: 'parasha',
    hebrew: 'פָּרָשָׁה',
    transliteration: 'Parashá (Parashat HaShavúa)',
    root: 'פ-ר-ש (p-r-sh, explicar/delimitar)',
    category: 'Torá y Fuentes',
    shortMeaning: 'Porción semanal de la Torá',
    definition:
      'Cada una de las 54 secciones en las que se divide el Pentateuco para completar su lectura pública y estudio anual en las sinagogas y casas de estudio.',
    relatedSlug: 'parasha-bereshit-rashi',
  },
  {
    id: 'mefarshim',
    hebrew: 'מְפָרְשִׁים',
    transliteration: 'Mefarshim',
    root: 'פ-ר-ש (p-r-sh, comentar)',
    category: 'Torá y Fuentes',
    shortMeaning: 'Comentaristas clásicos del texto bíblico',
    definition:
      'Maestros como Rashí, Rambán, Ibn Ezra y Sforno que acompañan el texto hebreo analizando gramática, contexto, halajá y enseñanza moral.',
    relatedSlug: 'parasha-bereshit-rashi',
  },
  {
    id: 'beit-midrash',
    hebrew: 'בֵּית מִדְרָשׁ',
    transliteration: 'Beit Midrash',
    root: 'ד-ר-ש (d-r-sh, indagar/buscar)',
    category: 'Torá y Fuentes',
    shortMeaning: 'Casa de estudio e indagación',
    definition:
      'Espacio comunitario dedicado al estudio activo de la Torá y las fuentes clásicas, tradicionalmente en diálogo con compañeros (javrutá) y maestros.',
    relatedSlug: 'fundamentos-que-es-el-judaismo',
  },
  {
    id: 'tefila',
    hebrew: 'תְּפִלָּה',
    transliteration: 'Tefilá',
    root: 'פ-ל-ל (p-l-l, evaluarse/juzgarse)',
    category: 'Liturgia y Sidur',
    shortMeaning: 'Oración y autoexamen ante el Creador',
    definition:
      'Servicio del corazón en el judaísmo: momento de introspección, gratitud, alabanza y petición estructurado en los rezos diarios de Shajarit, Minjá y Arvit.',
    relatedSlug: 'glosario-liturgia',
  },
  {
    id: 'sidur',
    hebrew: 'סִדּוּר',
    transliteration: 'Sidur',
    root: 'ס-ד-ר (s-d-r, orden)',
    category: 'Liturgia y Sidur',
    shortMeaning: 'Libro ordenado de oraciones',
    definition:
      'Compendio litúrgico que organiza las bendiciones, salmos, el Shemá, la Amidá y los rezos de Shabat y días de semana.',
    relatedSlug: 'glosario-liturgia',
  },
  {
    id: 'kavana',
    hebrew: 'כַּוָּנָה',
    transliteration: 'Kavaná',
    root: 'כ-ו-ן (k-v-n, orientar/dirigir)',
    category: 'Liturgia y Sidur',
    shortMeaning: 'Intención consciente y dirección interior',
    definition:
      'Atención plena del corazón y la mente durante la tefilá y el cumplimiento de las mitzvot, evitando que la práctica se vuelva mecánica.',
    relatedSlug: 'glosario-liturgia',
  },
  {
    id: 'beraja',
    hebrew: 'בְּרָכָה',
    transliteration: 'Berajá',
    root: 'ב-ר-ך (b-r-j, bendecir/fuente)',
    category: 'Liturgia y Sidur',
    shortMeaning: 'Bendición de reconocimiento y gratitud',
    definition:
      'Fórmula litúrgica que santifica lo cotidiano —alimentos, estudio, fenómenos naturales y festividades— reconociendo su origen en el Creador.',
    relatedSlug: 'glosario-liturgia',
  },
  {
    id: 'shema',
    hebrew: 'שְׁמַע יִשְׂרָאֵל',
    transliteration: 'Shemá Israel',
    root: 'ש-מ-ע (sh-m-a, escuchar/comprender)',
    category: 'Liturgia y Sidur',
    shortMeaning: 'Declaración de la unidad divina',
    definition:
      'Proclamación central recitada cada mañana y noche (Devarim 6:4–9), entendida por los Sabios como la aceptación del yugo de Maljut Shamayim.',
    relatedSlug: 'galileo-ep7-maljut-shamayim',
  },
  {
    id: 'halaja',
    hebrew: 'הֲלָכָה',
    transliteration: 'Halajá',
    root: 'ה-ל-ך (h-l-j, caminar)',
    category: 'Halajá y Vida',
    shortMeaning: 'Camino práctico y norma de vida judía',
    definition:
      'Sistema jurídico y práctico que traduce los principios de la Torá en acciones concretas para el Shabat, la ética comercial, el hogar y la comunidad.',
    relatedSlug: 'es-yeshua-el-mesias-david-tora-oral',
  },
  {
    id: 'pikuaj-nefesh',
    hebrew: 'פִּקּוּחַ נֶפֶשׁ',
    transliteration: 'Pikuaj Néfesh',
    category: 'Halajá y Vida',
    shortMeaning: 'Preservación de la vida humana',
    definition:
      'Principio halájico supremo según el cual salvar o proteger una vida humana en peligro desplaza casi todas las prohibiciones rituales, incluido el Shabat.',
    relatedSlug: 'galileo-ep6-violo-la-ley',
  },
  {
    id: 'shabat',
    hebrew: 'שַׁבָּת',
    transliteration: 'Shabat',
    root: 'ש-ב-ת (sh-b-t, cesar/descansar)',
    category: 'Halajá y Vida',
    shortMeaning: 'Día de reposo, estudio y santidad',
    definition:
      'Séptimo día de la semana, recibido con velas y Kidush el viernes al atardecer hasta la Havdalá del sábado por la noche; memoria de la Creación y de la libertad.',
    relatedSlug: 'galileo-ep6-violo-la-ley',
  },
  {
    id: 'teshuva',
    hebrew: 'תְּשׁוּבָה',
    transliteration: 'Teshuvá',
    root: 'ש-ו-ב (sh-v-v, volver/retornar)',
    category: 'Pensamiento',
    shortMeaning: 'Retorno consciente y reparación ética',
    definition:
      'Proceso activo de reconocimiento del error, reparación del daño al prójimo y transformación verificable de la conducta, sistematizado por Rambam en Hiljot Teshuvá.',
    relatedSlug: 'hoja-fuentes-teshuva',
  },
  {
    id: 'jesed',
    hebrew: 'חֶסֶד',
    transliteration: 'Jésed',
    category: 'Pensamiento',
    shortMeaning: 'Bondad leal y entrega generosa',
    definition:
      'Amor comprometido que va más allá de la estricta obligación legal; eje narrativo de Meguilat Rut y pilar del mundo según Pirkei Avot.',
    relatedSlug: 'de-moav-al-mashiaj',
  },
  {
    id: 'midot',
    hebrew: 'מִדּוֹת',
    transliteration: 'Midot',
    root: 'מ-ד-ד (m-d-d, medir)',
    category: 'Pensamiento',
    shortMeaning: 'Cualidades del carácter y equilibrio ético',
    definition:
      'Rasgos morales como la humildad, la paciencia, la generosidad y la veracidad cuyo cultivo consciente (tikún hamidot) constituye el corazón del musar.',
    relatedSlug: 'pensamiento-midot-pirkei-avot',
  },
  {
    id: 'bnei-noaj',
    hebrew: 'בְּנֵי נֹחַ',
    transliteration: 'Bnei Nóaj',
    category: 'Pensamiento',
    shortMeaning: 'Hijos de Noaj (pacto ético universal)',
    definition:
      'Categoría clásica de la Torá Oral que describe la vocación ética y monoteísta universal de todas las naciones de la tierra a partir de los siete preceptos universales.',
    relatedSlug: 'galileo-ep13-bnei-noaj',
  },
  {
    id: 'maljut-shamayim',
    hebrew: 'מַלְכוּת שָׁמַיִם',
    transliteration: 'Maljut Shamayim',
    category: 'Segundo Templo',
    shortMeaning: 'Soberanía de los Cielos',
    definition:
      'Expresión rabínica y litúrgica que designa el reconocimiento activo de la autoridad divina en la ética, la justicia y la historia, nunca una evasión del mundo material.',
    relatedSlug: 'galileo-ep7-maljut-shamayim',
  },
  {
    id: 'lekayem',
    hebrew: 'לְקַיֵּם',
    transliteration: 'Lekayem',
    root: 'ק-ו-ם (k-v-m, sostener/establecer)',
    category: 'Segundo Templo',
    shortMeaning: 'Sostener, confirmar e interpretar fielmente',
    definition:
      'Término técnico del debate rabínico del siglo I —opuesto a levatel («invalidar»)— empleado para afirmar la vigencia y correcta interpretación práctica de la Torá.',
    relatedSlug: 'galileo-ep5-lekayem',
  },
  {
    id: 'perushim',
    hebrew: 'פְּרוּשִׁים',
    transliteration: 'Perushim (Fariseos)',
    root: 'פ-ר-ש (p-r-sh, distinguir/interpretar)',
    category: 'Segundo Templo',
    shortMeaning: 'Corriente de los Sabios del Segundo Templo',
    definition:
      'Escuela central del judaísmo del siglo I (con casas como Beit Hilel y Beit Shamai) comprometida con la Torá Oral, el estudio accesible al pueblo y la continuidad tras el año 70 e.c.',
    relatedSlug: 'galileo-ep2-era-jesus-fariseo',
  },
  {
    id: 'jasidim-harishonim',
    hebrew: 'חֲסִידִים הָרִאשׁוֹנִים',
    transliteration: 'Jasidim HaRishonim',
    category: 'Segundo Templo',
    shortMeaning: 'Los primeros hombres piadosos de Israel',
    definition:
      'Maestros y figuras espirituales del período del Segundo Templo —especialmente en Galilea, como Joni HaMeaguel y Rabí Janiná ben Dosá— reconocidos por su profunda tefilá y devoción.',
    relatedSlug: 'galileo-ep3-hasidim-de-galilea',
  },
];

export type BookGroup = 'Liturgia' | 'Festividades' | 'Estudio';

export interface BookEdition {
  label: string;
  isbn: string | null;
  asin: string | null;
  status: string;
  format: 'Impreso' | 'Kindle';
  detail?: string;
}

export interface BookPublication {
  slug: string;
  title: string;
  hebrewTitle: string;
  subtitle: string;
  group: BookGroup;
  author: string;
  editions: BookEdition[];
}

export const catalogo: BookPublication[] = [
  {
    slug: 'beit-tefila',
    title: 'Sidur Beit Tefilá',
    hebrewTitle: 'סִדּוּר בֵּית תְּפִלָּה',
    subtitle: 'Sidur masortí para todo el año con hebreo, fonética y traducción al español.',
    group: 'Liturgia',
    author: 'Or LaAmim',
    editions: [
      {
        label: 'Integral · Tapa blanda · Blanco y negro · Apertura de izquierda a derecha',
        isbn: '9798153246192',
        asin: 'B0HWFT9VHM',
        status: 'En línea',
        format: 'Impreso',
      },
      {
        label: 'Integral · Tapa blanda · Color premium · Apertura de derecha a izquierda',
        isbn: '9798153019383',
        asin: 'B0HWFFWGNQ',
        status: 'En línea',
        format: 'Impreso',
      },
      {
        label: 'Blanco y negro · Kindle',
        isbn: null,
        asin: 'B0HWTXYLQM',
        status: 'En línea',
        format: 'Kindle',
      },
      {
        label: 'Color · Kindle',
        isbn: null,
        asin: 'B0HWSGSNW2',
        status: 'En línea',
        format: 'Kindle',
      },
      {
        label: 'Tomo I · Tapa blanda · Blanco y negro · Apertura de derecha a izquierda',
        isbn: '9798154456880',
        asin: null,
        status: 'En revisión',
        format: 'Impreso',
        detail: 'Días de semana y Shabat · 635 páginas',
      },
      {
        label: 'Tomo II · Tapa blanda · Blanco y negro · Apertura de derecha a izquierda',
        isbn: '9798154457092',
        asin: null,
        status: 'En revisión',
        format: 'Impreso',
        detail: 'Festividades, ciclo de la vida y lecturas · 271 páginas',
      },
    ],
  },
  {
    slug: 'menujat-habrit',
    title: 'Sidur Menujat Habrit',
    hebrewTitle: 'סִדּוּר מְנוּחַת הַבְּרִית',
    subtitle: 'Sidur mesiánico de Shabat para la congregación y el hogar.',
    group: 'Liturgia',
    author: 'Or LaAmim',
    editions: [
      {
        label: 'Tapa blanda · Blanco y negro · Apertura de derecha a izquierda',
        isbn: '9798171542177',
        asin: 'B0HHRD8XJG',
        status: 'En línea',
        format: 'Impreso',
      },
      {
        label: 'Tapa dura · Blanco y negro',
        isbn: '9798171593643',
        asin: null,
        status: 'En espera · Borrador',
        format: 'Impreso',
      },
    ],
  },
  {
    slug: 'pesaj',
    title: 'Pésaj: Geulá, Korban y Brit',
    hebrewTitle: 'פֶּסַח · גְּאֻלָּה',
    subtitle: 'La estructura de la redención y la promesa del pacto renovado',
    group: 'Festividades',
    author: 'Beit LaAmim',
    editions: [
      {
        label: 'Tapa blanda · Blanco y negro',
        isbn: '9798180467249',
        asin: 'B0H4LQ5L81',
        status: 'En línea',
        format: 'Impreso',
      },
      {
        label: 'Kindle',
        isbn: null,
        asin: 'B0H4DB94CT',
        status: 'En línea',
        format: 'Kindle',
      },
    ],
  },
  {
    slug: 'kol-shofar',
    title: 'Kol Shofar',
    hebrewTitle: 'קוֹל שׁוֹפָר',
    subtitle: 'El Día del Sonido del Shofar y la Coronación del Rey del Universo',
    group: 'Festividades',
    author: 'Beit LaAmim',
    editions: [
      {
        label: 'Tapa blanda · Blanco y negro',
        isbn: '9798173158314',
        asin: 'B0HPD9SGKN',
        status: 'En línea',
        format: 'Impreso',
      },
      {
        label: 'Kindle',
        isbn: null,
        asin: 'B0HPFLYNTS',
        status: 'En línea',
        format: 'Kindle',
      },
    ],
  },
  {
    slug: 'sukkot',
    title: 'Sukkot',
    hebrewTitle: 'סֻכּוֹת · צִלָּא דְּהֵימָנוּתָא',
    subtitle: 'Tzilá de’Emuná: La sombra de la fe',
    group: 'Festividades',
    author: 'Beit LaAmim',
    editions: [
      {
        label: 'Tapa blanda · Blanco y negro',
        isbn: '9798165597701',
        asin: 'B0HPCW7DXM',
        status: 'En línea',
        format: 'Impreso',
      },
      {
        label: 'Kindle',
        isbn: null,
        asin: 'B0HPF7JQ81',
        status: 'En línea',
        format: 'Kindle',
      },
    ],
  },
  {
    slug: 'de-har-sinai-a-ierushalaim',
    title: 'De Har Sinaí a Ierushalaim',
    hebrewTitle: 'מֵהַר סִינַי לִירוּשָׁלַיִם',
    subtitle: 'El Segundo Sinaí. Ruaj, Torá Oral y la Torá escrita en el corazón.',
    group: 'Festividades',
    author: 'Beit LaAmim',
    editions: [
      {
        label: 'Tapa blanda · Blanco y negro',
        isbn: '9798180604002',
        asin: 'B0H4T43YP5',
        status: 'En línea',
        format: 'Impreso',
      },
      {
        label: 'Kindle',
        isbn: null,
        asin: 'B0GZ88JW7J',
        status: 'En línea',
        format: 'Kindle',
      },
    ],
  },
  {
    slug: 'la-corona-de-shabuot',
    title: 'Keter Shavuot · La Corona de Shabuot',
    hebrewTitle: 'כֶּתֶר שָׁבוּעוֹת',
    subtitle: 'Estudio de Shavuot, la entrega de la Torá y el pacto renovado.',
    group: 'Festividades',
    author: 'Beit LaAmim',
    editions: [
      {
        label: 'Tapa blanda · Blanco y negro',
        isbn: '9798181827639',
        asin: 'B0H5VYFGMM',
        status: 'En línea',
        format: 'Impreso',
      },
      {
        label: 'Tapa dura · Blanco y negro',
        isbn: '9798180056542',
        asin: 'B0H5VVC56C',
        status: 'En línea',
        format: 'Impreso',
      },
    ],
  },
  {
    slug: 'seis-consejos',
    title: 'Seis consejos de Yeshúa que también respiran en el Talmud',
    hebrewTitle: 'דִּבְרֵי חָכְמָה',
    subtitle: 'Sabiduría judía para cambiar la vida desde la Torá, los Jajamim y el Brit HaJadashá',
    group: 'Estudio',
    author: 'Beit LaAmim',
    editions: [
      {
        label: 'Tapa blanda · Blanco y negro',
        isbn: '9798180716910',
        asin: 'B0H4LD6SSG',
        status: 'En línea',
        format: 'Impreso',
      },
      {
        label: 'Kindle',
        isbn: null,
        asin: 'B0H4HXLRGN',
        status: 'En línea',
        format: 'Kindle',
      },
    ],
  },
];

export const fichas: Array<[string, string, string]> = [
  [
    'Una cuchara fuera de lugar',
    'Imagina una cuchara dentro de un zapato en la mesa. Nadie explica qué hace ahí. Esta escena es inventada.',
    '¿Qué preguntarías antes de que alguien te dé una explicación?',
  ],
  [
    'Éxodo 12,26–27',
    'Un hijo pregunta por el sentido del rito. La respuesta recuerda a las familias de Israel que el Eterno protegió en Egipto.',
    '¿Por qué la pregunta incluye las palabras «para ustedes»?',
  ],
  [
    'Mishná, Pesajim 10,4',
    'Al servir la segunda copa llega el turno de preguntar. Si el hijo necesita ayuda, el padre le enseña de acuerdo con su capacidad de comprender.',
    '¿Cómo lo explicarías a quien escucha este relato por primera vez?',
  ],
  [
    'Mishné Torá, Jametz Umatzá 7,3',
    'El Rambam propone hacer algo distinto, como retirar la mesa antes de comer, para despertar preguntas. Quien está solo también puede preguntarse a sí mismo.',
    'Si ya conoces el relato, ¿qué te sigue sorprendiendo?',
  ],
  [
    'Dos voces en la mesa',
    'Una persona elige una pregunta. La otra la repite con sus propias palabras antes de responder. Cambien de turno. Es una actividad editorial para preparar el Séder.',
    '¿Qué cambió cuando escuchaste tu pregunta en voz de otra persona?',
  ],
];

const documentos = new Set([
  '/pdfs/de-moav-al-mashiaj.pdf',
  '/pdfs/sin-torah-oral-no-hay-corona.pdf',
]);

export function disponible(url?: string): url is string {
  return Boolean(url && documentos.has(url));
}

export function parecePDF(mime: string, bytes: Uint8Array): boolean {
  return (
    mime.split(';')[0].trim().toLowerCase() === 'application/pdf' &&
    [37, 80, 68, 70, 45].every((v, i) => bytes[i] === v)
  );
}

export {limpiar as normalizar} from "./utils/taller.ts"
