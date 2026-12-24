// IDs públicos de episodios de Beit LaAmim en Spotify, cotejados con el programa.
export const episodios: string[] = [
  '0e4XRVTaSFWY4ZlmtDFgC6',
  '7BTt5hLChOXMUwqxmztxDT',
  '3xqwbSHpQWoeTtbn58oDX7',
  '7kbP9PY4jFvojHOj6dHCqI',
  '2fSVbMTeELh1GfNBRamQfE',
  '7m5MeRXOedk8eWGjCWAhs5',
  '17MfNGLPsBmscZibIjgPdl',
  '0HZfTplq8Z73DKCicaEegg',
  '2jUIJzBhdGtP88LpvszYoJ',
  '4zOcOSVq4YCL02HCl49hla',
  '40aQCOVt8B3VSq0v91WuIH',
  '52IZrwokN46SOv7dGreLyc',
  '05xX1bxMrYm8DuXFcFBzR1',
  '3PggqyYApO5V9HU2i3qbLW',
  '0uLr4uBrfl7UGvHsjtWgc9',
  '7xwRVn7RqdQ43gtxayzdgn',
  '1Zu26iS5HIdC5bcZRLnhyk',
  '4P4cei400h93e24Q1TSkTL',
];

export const enlaceSpotify = (id: string): string =>
  `https://open.spotify.com/episode/${id}`;

export const idSpotify = (url?: string): string | undefined =>
  url?.match(/^https:\/\/open\.spotify\.com\/episode\/([a-zA-Z0-9]{22})$/)?.[1];

export interface RashiParashaAudio {
  titulo: string;
  hebreo: string;
  referencia: string;
  ids: string[];
}

export const RASHI_ALIYAH_NAMES = [
  'Primera aliá',
  'Segunda aliá',
  'Tercera aliá',
  'Cuarta aliá',
  'Quinta aliá',
  'Sexta aliá',
  'Séptima aliá',
  'Parashá completa',
] as const;

export const parashot: RashiParashaAudio[] = [
  {
    titulo: 'Vaetjanán',
    hebreo: 'וָאֶתְחַנַּן',
    referencia: 'Devarim 3:23 – 7:11',
    ids: [
      '7BTf0otTaRMAsOAeyc2laQ',
      '2IEGJGaNJ0VaE7xOfvhLin',
      '3PgOMLMV7oxxrL8zAe3J8j',
      '4fPFqDoMWcKMLPD3ev2j8H',
      '2GVOZaL7MD700SNhum6Thl',
      '4CYYS1Ck73ZhrqycT1Qacv',
      '1EEPHgvz1EIA2UHMwbqLg2',
      '4LQdqk4LkvmMeYHC9KpTfQ',
    ],
  },
  {
    titulo: 'Ékev',
    hebreo: 'עֵקֶב',
    referencia: 'Devarim 7:12 – 11:25',
    ids: [
      '2JNvNBpAeNH9lB79MSakrM',
      '7JAfMRYd169NWsqQCJkm3W',
      '74VN8smaTNWbT8Js4Nm7Hf',
      '4TBvH2DGBRZXBW5vN75SUy',
      '2XFyWOUXHgNS5NOGDqCSL0',
      '25CLhegZuMtgjSR9PePDMX',
      '2lAQsnDdtq7d1r7xkGIhUA',
      '59XNJL27z8AFj72shwMOHC',
    ],
  },
  {
    titulo: 'Reé',
    hebreo: 'רְאֵה',
    referencia: 'Devarim 11:26 – 16:17',
    ids: [
      '6nWMGSVU4q8iDHvMsdvMXV',
      '6idts7lrfk5mhKWZLBeACv',
      '2eND4qfsy29Gbal1eKtcK8',
      '4DqAbHfKOMkrXnN9cCvAxp',
      '133RC3lfxaXRHVNHMgGwod',
      '0mwWv498dr7OIncUrrAkZi',
      '1uqJxO53slqkyroMtlymfM',
      '0A7noKKylvwctto2qo8FO1',
    ],
  },
  {
    titulo: 'Shoftim',
    hebreo: 'שֹׁפְטִים',
    referencia: 'Devarim 16:18 – 21:9',
    ids: [
      '5ZmY6LokYTQmyjJFucwOJq',
      '0J5AsCSrR5OyJ5g3K3DiHi',
      '464Uyj3VzcSWUUub3du8Yv',
      '5t9m25suCCjhC8jnSHaJns',
      '1tAwOUQGSqWWsiib6vhRzm',
      '7dvrF8YhTwPB8ChcFrq29H',
      '3nv8TOCvQy9XT6kMSyFr5P',
      '4yhsM1VVlYwPZDSYSmiIyA',
    ],
  },
  {
    titulo: 'Ki Tetzé',
    hebreo: 'כִּי־תֵצֵא',
    referencia: 'Devarim 21:10 – 25:19',
    ids: [
      '6O3I1OOwxKSka5IBx3BVsM',
      '7CNfpHaoYRiRMxRMBx9EP7',
      '30Boziv84xIeqAQROe9FL5',
      '32ZD4vDPqzLgVK7LtS2HTI',
      '3ffCfCbRxF9R1zGiH6NCPj',
      '21BEHIsZ2Dsg2kYbW40UcV',
      '1DSV3Y0BnBHCUcznoeIDmA',
    ],
  },
];
