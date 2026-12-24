export const KINDLE_SAMPLE_URL = 'https://read.amazon.com/sample/B0HWTXYLQM';

export const muestras: Record<string, string[]> = {
  'beit-tefila': [
    'Ma tovú',
    'Adón olam',
    'Bendiciones de la mañana',
    'Mishná Peá',
    'Hamaavir shená',
    'Leolam yehé adam',
  ],
  'menujat-habrit': [
    'Ushavtem máyim · Ma tovú',
    'Lejú neranená · Lejá dodí',
    'Hadlakat nerot · Shalom aleijem',
    'Éshet jáyil · Birkat hayeladim',
    'Birkat Kohanim',
  ],
};

export const originales: Record<string, number> = {
  'de-moav-al-mashiaj': 59,
  'sin-torah-oral-no-hay-corona': 58,
};

export interface FolioChapter {
  id: string;
  code: string;
  title: string;
  subtitle?: string;
  page: number;
}

export const FOLIO_CHAPTERS: Record<string, FolioChapter[]> = {
  'de-moav-al-mashiaj': [
    { id: 'portada', code: '00', title: 'Portada y versículo marco', subtitle: 'Rut 2:12 · Shavuot', page: 1 },
    { id: 'notas', code: '01', title: 'Notas para la lectura y mapa', subtitle: 'Criterios editoriales y tiempos', page: 5 },
    { id: 'intro', code: '02', title: 'Introducción: Shavuot y Meguilat Rut', subtitle: 'Una conexión que no es casualidad', page: 7 },
    { id: 'sec-1', code: 'I', title: 'Los pilpulim del pago completo', subtitle: 'La kushiá y tres explicaciones clásicas', page: 9 },
    { id: 'sec-2', code: 'II', title: 'El plan de Naomi y la noche en el granero', subtitle: 'Yibum, gueulá familiar y el cuerpo', page: 23 },
    { id: 'sec-3', code: 'III', title: 'Amoní velo Amonit / Moaví velo Moavit', subtitle: 'El dilema del goel en el portón', page: 29 },
    { id: 'sec-4', code: 'IV', title: 'El zapato, el kinyán y la restauración', subtitle: 'Adam HaRishón, jatzitzá y rectificación', page: 35 },
    { id: 'sec-5', code: 'V', title: 'La berajá del pueblo y la dinastía', subtitle: 'Nacimiento del linaje davídico', page: 38 },
    { id: 'sec-6', code: 'VI', title: 'Yeshúa y el quitar de los zapatos', subtitle: 'Lectura interna y correspondencias', page: 43 },
    { id: 'sec-7', code: 'VII', title: 'Peninim min HaBrit', subtitle: 'Perlas del Brit Jadashá', page: 48 },
    { id: 'conclusion', code: '08', title: 'Conclusión: Shavuot y redención', subtitle: 'Síntesis del camino de Rut', page: 51 },
    { id: 'fuentes', code: '09', title: 'Índice completo de fuentes', subtitle: 'Tanaj, Talmud, Midrash y comentaristas', page: 54 },
    { id: 'glosario', code: '10', title: 'Glosario de términos y conceptos', subtitle: 'Vocabulario hebreo y arameo', page: 57 },
  ],
  'sin-torah-oral-no-hay-corona': [
    { id: 'portada', code: '00', title: 'Portada y presentación', subtitle: 'Torá Escrita, Torá Oral y legitimidad', page: 1 },
    { id: 'notas', code: '01', title: 'Nota institucional y mapa de duración', subtitle: 'Estructura general del shiur', page: 5 },
    { id: 'intro', code: '02', title: 'Introducción: el título que incomoda', subtitle: 'Por qué David es rey por la Torá Oral', page: 7 },
    { id: 'sec-1', code: 'I', title: 'David HaMélej, Avshalom y Shimí', subtitle: 'El contexto y el perdón en Shmuel Bet', page: 9 },
    { id: 'sec-2', code: 'II', title: 'La kushiá del Parashat Derajim', subtitle: '¿Puede un rey perdonar su honor?', page: 16 },
    { id: 'sec-3', code: 'III', title: 'Las dos Torás: una unidad inseparable', subtitle: 'Tefilín, karaítas y Mishná', page: 21 },
    { id: 'sec-4', code: 'IV', title: 'La montaña sobre la cabeza y Purim', subtitle: 'Naasé venishmá y aceptación voluntaria', page: 25 },
    { id: 'sec-5', code: 'V', title: 'David, Rut y la halajá que lo hace posible', subtitle: 'Yevamot 76b y la legitimidad de Rut', page: 30 },
    { id: 'sec-6', code: 'VI', title: 'La resolución completa', subtitle: 'Cómo David protege su propia corona', page: 36 },
    { id: 'sec-7', code: 'VII', title: 'Ruaj HaKodesh vs. «Holy Spirit»', subtitle: 'Distinción textual y fuentes de Rashi', page: 38 },
    { id: 'sec-8', code: 'VIII', title: 'La genealogía de Yeshúa y la Torá Oral', subtitle: 'El paralelo directo con David', page: 45 },
    { id: 'sec-9', code: 'IX', title: '¿Qué exige la halajá de un Mashíaj?', subtitle: 'Criterios del Rambam en Hiljot Melajim', page: 51 },
    { id: 'conclusion', code: '10', title: 'Conclusión: Shavuot y las dos Torás', subtitle: 'Cierre y compromiso de estudio', page: 53 },
    { id: 'fuentes', code: '11', title: 'Índice completo de fuentes', subtitle: 'Tanaj, Talmud, Midrash y concilios', page: 56 },
  ],
};

/**
 * Returns the chapter currently being read for the visible folio spread.
 */
export function getActiveChapter(
  chapters: FolioChapter[],
  visiblePages: number[]
): FolioChapter | null {
  if (chapters.length === 0) return null;
  const anchor = visiblePages.length > 0 ? visiblePages[visiblePages.length - 1] : 1;
  let active = chapters[0];
  for (const chapter of chapters) {
    if (chapter.page <= anchor) {
      active = chapter;
    } else {
      break;
    }
  }
  return active;
}

/**
 * Builds chapter entries for RTL Hebrew Sidur samples from SIDUR_SAMPLE_SPREADS.
 */
export function getSidurChapters(slug: string): FolioChapter[] {
  const spreads = SIDUR_SAMPLE_SPREADS[slug];
  if (!spreads) return [];
  return spreads.map((spread, idx) => ({
    id: `${slug}-ch-${idx + 1}`,
    code: String(idx + 1).padStart(2, '0'),
    title: spread.title,
    subtitle: spread.section,
    page: idx * 2 + 1,
  }));
}

export function getFolioDocKey(pdfUrl?: string): string | null {
  if (!pdfUrl) return null;
  const match = pdfUrl.match(/\/([^/]+)\.pdf(?:\?.*)?$/i);
  if (!match) return null;
  const key = match[1];
  return key in originales ? key : null;
}

export function folio(slug: string, n: number): string {
  // El PDF de Beit Tefilá inicia cada par en español. El de Menujat inicia en hebreo.
  const real = slug === 'beit-tefila' ? n + (n % 2 ? 1 : -1) : n;
  return `/folios/${slug}/${real}.webp`;
}

export function originalFolio(docKey: string, n: number): string {
  return `/folios/${docKey}/${n}.webp`;
}

export function indiceFolio(docKey: string): string {
  return `/folios/${docKey}/indice.json`;
}

export function pliego(n: number, doble: boolean, rtl: boolean, total: number): number[] {
  const inicio = doble ? n - ((n + (rtl ? 1 : 0)) % 2) : n;
  return [inicio, inicio + 1].slice(0, doble ? 2 : 1).filter((x) => x >= 1 && x <= total);
}

export function validarPagina(n: number, total: number): number {
  return Number.isInteger(n) && n >= 1 && n <= total ? n : 1;
}

/**
 * Computes the next valid page target from the currently visible spread so
 * advancing from single cover [1] or any jumped page never skips a folio.
 */
export function siguientePliego(visiblePages: number[], total: number): number {
  if (visiblePages.length === 0) return 1;
  const last = visiblePages[visiblePages.length - 1];
  return Math.min(total, last + 1);
}

/**
 * Computes the previous valid page target from the currently visible spread.
 */
export function anteriorPliego(visiblePages: number[], total: number): number {
  if (visiblePages.length === 0) return 1;
  const first = visiblePages[0];
  return validarPagina(Math.max(1, first - 1), total);
}

/**
 * Reading completion percentage (0–100) based on the furthest visible page.
 */
export function progresoLectura(visiblePages: number[], total: number): number {
  if (total <= 0 || visiblePages.length === 0) return 0;
  const furthest = visiblePages[visiblePages.length - 1];
  return Math.min(100, Math.max(0, Math.round((furthest / total) * 100)));
}

export interface SpreadVisualSlots {
  left: number | null;
  right: number | null;
}

export interface DoubleFlipPlan {
  /** Which half of the open book lifts and turns across the center spine */
  leafSide: 'left' | 'right';
  /** Target Y rotation in degrees (-180 for right->left, +180 for left->right) */
  rotateTo: -180 | 180;
  /** Static page resting under the left half during the flip */
  staticLeft: number | null;
  /** Static page resting under the right half during the flip */
  staticRight: number | null;
  /** Page printed on the front face of the turning leaf (visible 0° -> 90°) */
  leafFront: number | null;
  /** Page printed on the back face of the turning leaf (visible 90° -> 180°) */
  leafBack: number | null;
}

/**
 * Maps a logical spread (1 or 2 page numbers) into visual left/right book slots
 * for either LTR (cuadernos) or RTL (Hebrew Sidurim).
 */
export function visualSpreadSlots(pages: number[], rtl: boolean): SpreadVisualSlots {
  if (pages.length === 0) return { left: null, right: null };
  if (pages.length >= 2) {
    return rtl
      ? { left: pages[1], right: pages[0] }
      : { left: pages[0], right: pages[1] };
  }
  const single = pages[0];
  if (rtl) {
    // Odd pages are Hebrew (right-hand side), even pages are Spanish (left-hand side)
    return single % 2 === 1 ? { left: null, right: single } : { left: single, right: null };
  }
  // In LTR books, odd pages (like cover p. 1) sit on the right; even pages sit on the left
  return single % 2 === 1 ? { left: null, right: single } : { left: single, right: null };
}

/**
 * Computes the exact physical two-sided leaf geometry for turning from one
 * spread to another in an open 2-page book (supports LTR, RTL, cover open/close).
 */
export function planificarVueltaDoble(
  fromPages: number[],
  toPages: number[],
  rtl: boolean
): DoubleFlipPlan | null {
  if (fromPages.length === 0 || toPages.length === 0) return null;
  if (fromPages.join('-') === toPages.join('-')) return null;

  const fromFirst = fromPages[0];
  const toFirst = toPages[0];
  const advancing = toFirst > fromFirst;

  const fromSlots = visualSpreadSlots(fromPages, rtl);
  const toSlots = visualSpreadSlots(toPages, rtl);

  // LTR advancing or RTL going back => right leaf swings right-to-left (-180deg)
  const turnRightToLeft = rtl ? !advancing : advancing;

  if (turnRightToLeft) {
    return {
      leafSide: 'right',
      rotateTo: -180,
      staticLeft: fromSlots.left,
      staticRight: toSlots.right,
      leafFront: fromSlots.right,
      leafBack: toSlots.left,
    };
  }

  // LTR going back or RTL advancing => left leaf swings left-to-right (+180deg)
  return {
    leafSide: 'left',
    rotateTo: 180,
    staticLeft: toSlots.left,
    staticRight: fromSlots.right,
    leafFront: fromSlots.left,
    leafBack: toSlots.right,
  };
}

export interface SidurSampleSpread {
  title: string;
  section: string;
  hebrewTitle: string;
  rubric: string;
  hebrewLines: string[];
  phoneticLines: string[];
  spanishLines: string[];
  editorialNote?: string;
}

export const SIDUR_SAMPLE_SPREADS: Record<string, SidurSampleSpread[]> = {
  'beit-tefila': [
    {
      title: 'Ma tovú',
      section: 'Birkot HaShajar · Entrada a la sinagoga',
      hebrewTitle: 'מַה טֹּבוּ',
      rubric: 'Al entrar a la casa de oración se recita con serenidad:',
      hebrewLines: [
        'מַה טֹּבוּ אֹהָלֶיךָ יַעֲקֹב, מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל.',
        'וַאֲנִי בְּרֹב חַסְדְּךָ אָבוֹא בֵיתֶךָ,',
        'אֶשְׁתַּחֲוֶה אֶל הֵיכַל קָדְשְׁךָ בְּיִרְאָתֶךָ.',
      ],
      phoneticLines: [
        'Ma tovú ohaléja Yaakov, mishkenotéja Israel.',
        'Vaaní berov jasdejá avó beitéja,',
        'eshtajavé el heijal kodshejá beyiratejá.',
      ],
      spanishLines: [
        '«¡Cuán hermosas son tus tiendas, Yaakov, tus moradas, Israel!»',
        'Y yo, por la abundancia de tu bondad, entraré en tu casa;',
        'me inclinaré hacia tu santo santuario con reverencia hacia Ti.',
      ],
      editorialNote: 'Bamidbar 24:5 · Tehilim 5:8 · Sidur Beit Tefilá (edición integral bilingüe).',
    },
    {
      title: 'Adón olam',
      section: 'Himno de apertura · Shajarit y Arvit',
      hebrewTitle: 'אֲדוֹן עוֹלָם',
      rubric: 'Piyut clásico atribuido a la época de los gueonim o a Shlomó ibn Gabirol:',
      hebrewLines: [
        'אֲדוֹן עוֹלָם אֲשֶׁר מָלַךְ, בְּטֶרֶם כָּל יְצִיר נִבְרָא.',
        'לְעֵת נַעֲשָׂה בְחֶפְצוֹ כֹּל, אֲזַי מֶלֶךְ שְׁמוֹ נִקְרָא.',
        'בְּיָדוֹ אַפְקִיד רוּחִי, בְּעֵת אִישַׁן וְאָעִירָה.',
      ],
      phoneticLines: [
        'Adón olam asher malaj, betérem kol yetzir nivrá.',
        'Leet naasá bejeftzó kol, azái mélej shemó nikrá.',
        'Beyadó afkid rují, beet ishan veaíra.',
      ],
      spanishLines: [
        'Señor del universo que reinó antes de que toda criatura fuera creada.',
        'Cuando todo fue hecho según su voluntad, entonces su nombre fue proclamado Rey.',
        'En su mano encomiendo mi espíritu cuando duermo y cuando despierto.',
      ],
      editorialNote: 'En Beit Tefilá cada estrofa alinea hebreo vocalizado, fonética y traducción.',
    },
    {
      title: 'Bendiciones de la mañana',
      section: 'Birkot HaShajar · Gratitud al despertar',
      hebrewTitle: 'בִּרְכוֹת הַשַּׁחַר',
      rubric: 'Bendiciones por el estudio de la Torá y el don de la conciencia:',
      hebrewLines: [
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם,',
        'אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לַעֲסוֹק בְּדִבְרֵי תוֹרָה.',
        'אֱלֹהַי, נְשָׁמָה שֶׁנָּתַתָּ בִּי טְהוֹרָה הִיא.',
      ],
      phoneticLines: [
        'Baruj atá Adonái Elohéinu Mélej haolam,',
        'asher kideshanu bemitzvotav vetzivanu laasok bedivréi Torá.',
        'Elohái, neshamá shenatata bi tehorá hi.',
      ],
      spanishLines: [
        'Bendito eres Tú, Eterno, Dios nuestro, Rey del universo,',
        'que nos has santificado con tus mandamientos y nos has ordenado ocuparnos en las palabras de la Torá.',
        'Dios mío, el alma que has puesto en mí es pura.',
      ],
      editorialNote: 'Talmud Bavlí, Berajot 60b · Mañana de días de semana y Shabat.',
    },
    {
      title: 'Mishná Peá',
      section: 'Estudio matutino de Torá Oral',
      hebrewTitle: 'מִשְׁנָה פֵּאָה א:א',
      rubric: 'Tras las bendiciones de la Torá se recitan selecciones de Torá Escrita y Oral:',
      hebrewLines: [
        'אֵלּוּ דְּבָרִים שֶׁאֵין לָהֶם שִׁעוּר: הַפֵּאָה וְהַבִּכּוּרִים',
        'וְהָרֵאָיוֹן וּגְמִילוּת חֲסָדִים וְתַלְמוּד תּוֹרָה.',
        'וְתַלְמוּד תּוֹרָה כְּנֶגֶד כֻּלָּם.',
      ],
      phoneticLines: [
        'Elu devarim sheéin lahem shiur: hapeá vehabikurim,',
        'vehareayón uguemilut jasadim vetalmud Torá.',
        'Vetalmud Torá kenégued kulam.',
      ],
      spanishLines: [
        'Estas son las acciones que no tienen medida fija: dejar el borde del campo, las primicias,',
        'la comparecencia festiva, los actos de bondad y el estudio de la Torá.',
        'Y el estudio de la Torá equivale a todas ellas juntas.',
      ],
      editorialNote: 'Mishná Peá 1:1 y Talmud Bavlí, Shabat 127a.',
    },
    {
      title: 'Hamaavir shená',
      section: 'Birkot HaShajar · Oración por el carácter',
      hebrewTitle: 'הַמַּעֲבִיר שֵׁנָה',
      rubric: 'Plegaria matutina para orientar la voluntad durante el día:',
      hebrewLines: [
        'יְהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ,',
        'שֶׁתַּרְגִּילֵנוּ בְּתוֹרָתֶךָ וְדַבְּקֵנוּ בְּמִצְוֹתֶיךָ,',
        'וְאַל תְּבִיאֵנוּ לֹא לִידֵי חֵטְא וְלֹא לִידֵי נִסָּיוֹן.',
      ],
      phoneticLines: [
        'Yehí ratzón milefanéja Adonái Elohéinu veElohéi avotéinu,',
        'shetarguilénu beToratéja vedabkénu bemitzvotéja,',
        'veal teviénu lo lidéi jet veló lidéi nisayón.',
      ],
      spanishLines: [
        'Sea Tu voluntad, Eterno, Dios nuestro y Dios de nuestros padres,',
        'habituarnos en Tu Torá y apegarnos a Tus mandamientos,',
        'y no nos lleves ni a la falta ni a la prueba.',
      ],
      editorialNote: 'Texto dispuesto con tipografía de alto contraste para lectura matutina.',
    },
    {
      title: 'Leolam yehé adam',
      section: 'Reflexión previa a Pesukei DeZimrá',
      hebrewTitle: 'לְעוֹלָם יְהֵא אָדָם',
      rubric: 'Llamado a la honestidad interior antes de las alabanzas:',
      hebrewLines: [
        'לְעוֹלָם יְהֵא אָדָם יְרֵא שָׁמַיִם בַּסֵּתֶר וּבַגָּלוּי,',
        'וּמוֹדֶה עַל הָאֱמֶת וְדוֹבֵר אֱמֶת בִּלְבָבוֹ.',
        'שְׁמַע יִשְׂרָאֵל יְיָ אֱלֹהֵינוּ יְיָ אֶחָד.',
      ],
      phoneticLines: [
        'Leolam yehé adam yeré Shamayim baséter uvagalúi,',
        'umodé al haemét vedover emet bilvavó.',
        'Shemá Israel, Adonái Elohéinu, Adonái Ejad.',
      ],
      spanishLines: [
        'Siempre sea la persona temerosa del Cielo tanto en privado como en público,',
        'reconozca la verdad y hable verdad en su corazón.',
        'Escucha, Israel: el Eterno es nuestro Dios, el Eterno es Uno.',
      ],
      editorialNote: 'Tana DeBei Eliyahu 21 · Muestra editorial de Sidur Beit Tefilá.',
    },
  ],
  'menujat-habrit': [
    {
      title: 'Ushavtem máyim · Ma tovú',
      section: 'Apertura de Shabat · Hogar y comunidad',
      hebrewTitle: 'וּשְׁאַבְתֶּם מַיִם · מַה טֹּבוּ',
      rubric: 'Preparación del corazón al acercarse el descanso de Shabat:',
      hebrewLines: [
        'וּשְׁאַבְתֶּם מַיִם בְּשָׂשׂוֹן מִמַּעַיְנֵי הַיְשׁוּעָה.',
        'מַה טֹּבוּ אֹהָלֶיךָ יַעֲקֹב, מִשְׁכְּנֹתֶיךָ יִשְׂרָאֵל.',
      ],
      phoneticLines: [
        'Ushavtem máyim besasón mimaaynéi hayeshuá.',
        'Ma tovú ohaléja Yaakov, mishkenotéja Israel.',
      ],
      spanishLines: [
        '«Sacarán agua con regocijo de las fuentes de la salvación.»',
        '«¡Cuán hermosas son tus tiendas, Yaakov, tus moradas, Israel!»',
      ],
      editorialNote: 'Yeshayahu 12:3 · Bamidbar 24:5 · Maqueta 5786 de Sidur Menujat Habrit.',
    },
    {
      title: 'Lejú neranená · Lejá dodí',
      section: 'Kabalat Shabat · Recibimiento del Shabat',
      hebrewTitle: 'לְכוּ נְרַנְּנָה · לְכָה דוֹדִי',
      rubric: 'Salmo 95 y el himno de Shlomó Alkabetz para recibir la novia del Shabat:',
      hebrewLines: [
        'לְכוּ נְרַנְּנָה לַיְיָ, נָרִיעָה לְצוּר יִשְׁעֵנוּ.',
        'לְכָה דוֹדִי לִקְרַאת כַּלָּה, פְּנֵי שַׁבָּת נְקַבְּלָה.',
        'שָׁמוֹר וְזָכוֹר בְּדִבּוּר אֶחָד, הִשְׁמִיעָנוּ אֵל הַמְּיֻחָד.',
      ],
      phoneticLines: [
        'Lejú neranená laAdonái, naría letzur yishénu.',
        'Lejá dodí likrat kalá, penéi Shabat nekabelá.',
        'Shamor vezajor bedibur ejad, hishmiánu El hameyujad.',
      ],
      spanishLines: [
        'Vengan, cantemos con alegría al Eterno; aclamemos a la Roca de nuestra salvación.',
        'Ven, amado mío, al encuentro de la novia; recibamos el rostro del Shabat.',
        '«Guardar» y «recordar» en una sola palabra nos hizo oír el Dios Único.',
      ],
      editorialNote: 'Con indicaciones claras para el rezo congregacional y en el hogar.',
    },
    {
      title: 'Hadlakat nerot · Shalom aleijem',
      section: 'Mesa de Shabat · Encendido de velas y bienvenida',
      hebrewTitle: 'הַדְלָקַת נֵרוֹת · שָׁלוֹם עֲלֵיכֶם',
      rubric: 'Al encender las luminarias y recibir la paz del Shabat en el hogar:',
      hebrewLines: [
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם,',
        'אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל שַׁבָּת.',
        'שָׁלוֹם עֲלֵיכֶם מַלְאֲכֵי הַשָּׁרֵת, מַלְאֲכֵי עֶלְיוֹן.',
      ],
      phoneticLines: [
        'Baruj atá Adonái Elohéinu Mélej haolam,',
        'asher kideshanu bemitzvotav vetzivanu lehadlik ner shel Shabat.',
        'Shalom aleijem malajéi hasharet, malajéi Elyón.',
      ],
      spanishLines: [
        'Bendito eres Tú, Eterno, Dios nuestro, Rey del universo,',
        'que nos has santificado con tus mandamientos y nos has ordenado encender la luz del Shabat.',
        'La paz sea con ustedes, mensajeros de servicio, mensajeros del Altísimo.',
      ],
      editorialNote: 'Noche de Shabat en familia · Sidur Menujat Habrit.',
    },
    {
      title: 'Éshet jáyil · Birkat hayeladim',
      section: 'Hogar · Alabanza y bendición a los hijos',
      hebrewTitle: 'אֵשֶׁת חַיִל · בִּרְכַּת הַיְּלָדִים',
      rubric: 'Mishlé 31 y la bendición tradicional de los padres antes del Kidush:',
      hebrewLines: [
        'אֵשֶׁת חַיִל מִי יִמְצָא, וְרָחֹק מִפְּנִינִים מִכְרָהּ.',
        'יְשִׂימְךָ אֱלֹהִים כְּאֶפְרַיִם וְכִמְנַשֶּׁה.',
        'יְשִׂימֵךְ אֱלֹהִים כְּשָׂרָה רִבְקָה רָחֵל וְלֵאָה.',
      ],
      phoneticLines: [
        'Éshet jáyil mi yimtzá, verajok mipeninim mijrá.',
        'Yesimejá Elohim keEfráyim vejiMnashé.',
        'Yesimej Elohim keSará, Rivká, Rajel veLeá.',
      ],
      spanishLines: [
        '«Mujer virtuosa, ¿quién la hallará? Su valor sobrepasa largamente al de las perlas.»',
        'Que Dios te haga como Efráyim y como Menashé.',
        'Que Dios te haga como Sará, Rivká, Rajel y Leá.',
      ],
      editorialNote: 'Sección familiar con guía práctica para cada momento de la mesa de Shabat.',
    },
    {
      title: 'Birkat Kohanim',
      section: 'Bendición sacerdotal · Cierre y paz',
      hebrewTitle: 'בִּרְכַּת כֹּהֲנִים',
      rubric: 'Bamidbar 6:24–26, recitada en la bendición familiar y en la liturgia:',
      hebrewLines: [
        'יְבָרֶכְךָ יְיָ וְיִשְׁמְרֶךָ.',
        'יָאֵר יְיָ פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ.',
        'יִשָּׂא יְיָ פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם.',
      ],
      phoneticLines: [
        'Yevarejejá Adonái veyishmeréja.',
        'Yaer Adonái panav eléja vijunéka.',
        'Yisá Adonái panav eléja veyasem lejá shalom.',
      ],
      spanishLines: [
        'Que el Eterno te bendiga y te guarde.',
        'Que el Eterno haga resplandecer su rostro sobre ti y te conceda gracia.',
        'Que el Eterno alce su rostro hacia ti y ponga en ti paz.',
      ],
      editorialNote: 'Páginas de la maqueta 5786. Consulta las ediciones en línea para la versión publicada.',
    },
  ],
};
