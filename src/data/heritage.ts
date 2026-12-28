// Heritage of Odisha: what UNESCO recognises, and the monuments the Archaeological
// Survey of India (ASI) protects as of national importance.
//
// The ASI list follows the ASI's own "Centrally Protected Monuments/Sites" list
// (Bhubaneswar Circle, 41 entries, and Puri Circle, 40 entries). Names are written
// plainly here; where the ASI spelling differs a lot, it is kept in brackets.
// The ASI uses some older district names and boundaries, noted per entry.

export type UnescoSite = {
  name: string;
  status: string;
  year: string;
  text: string;
  where: { slug: string; label: string }[];
};

// Inscribed on the World Heritage List.
export const worldHeritage: UnescoSite[] = [
  {
    name: 'Sun Temple, Konark',
    status: 'World Heritage Site',
    year: '1984',
    text: 'A 13th century temple built as the chariot of the sun god, with 24 carved stone wheels and seven horses. The only World Heritage Site in Odisha.',
    where: [{ slug: 'puri', label: 'Puri district' }],
  },
];

// On India's tentative list: eligible to be nominated, not yet World Heritage Sites.
export const tentative: UnescoSite[] = [
  {
    name: 'Ekamra Kshetra, the temple city of Bhubaneswar',
    status: 'Tentative list',
    year: '2014',
    text: 'The old temple town around the Lingaraj temple, with temples, tanks and caves built over more than a thousand years.',
    where: [{ slug: 'khordha', label: 'Khordha district' }],
  },
  {
    name: 'Chilika Lake',
    status: 'Tentative list, natural site',
    year: '2014',
    text: 'The largest coastal lagoon in India, a winter home for migratory birds and a place to see Irrawaddy dolphins.',
    where: [
      { slug: 'puri', label: 'Puri' },
      { slug: 'khordha', label: 'Khordha' },
      { slug: 'ganjam', label: 'Ganjam' },
    ],
  },
  {
    name: 'Buddhist sites of Ratnagiri, Udayagiri and Lalitgiri',
    status: 'Tentative list',
    year: '2026',
    text: 'Three ancient Buddhist sites close to each other, with monasteries, stupas and fine stone Buddhas. Often called the Diamond Triangle.',
    where: [
      { slug: 'jajpur', label: 'Jajpur' },
      { slug: 'cuttack', label: 'Cuttack' },
    ],
  },
];

// Other UNESCO recognition.
export const otherUnesco: UnescoSite[] = [
  {
    name: 'Chhau dance',
    status: 'Intangible cultural heritage',
    year: '2010',
    text: 'A martial dance of eastern India with three styles. The Odisha style, Mayurbhanj Chhau, is danced without masks.',
    where: [{ slug: 'mayurbhanj', label: 'Mayurbhanj district' }],
  },
  {
    name: 'Simlipal Biosphere Reserve',
    status: 'UNESCO biosphere reserve',
    year: '2009',
    text: 'Forest, hills and waterfalls around Simlipal National Park, home to tigers and elephants.',
    where: [{ slug: 'mayurbhanj', label: 'Mayurbhanj district' }],
  },
];

export type Monument = { name: string; place?: string; note?: string };
export type DistrictMonuments = { slug: string; district: string; items: Monument[] };

export const protectedMonuments: DistrictMonuments[] = [
  {
    slug: 'angul',
    district: 'Angul',
    items: [
      { name: 'Bhingesvara Mahadeva temple', place: 'Bajrakot' },
      { name: 'Rock-cut Vishnu', place: 'Rasol' },
    ],
  },
  {
    slug: 'balangir',
    district: 'Balangir',
    items: [
      { name: 'Chausath Yogini temple with three minor shrines', place: 'Ranipur-Jharial' },
      { name: 'Group of temples', place: 'Ranipur-Jharial' },
    ],
  },
  {
    slug: 'boudh',
    district: 'Boudh',
    items: [
      { name: 'Nilamadhava and Siddheswara temples', place: 'Gandharadi' },
      { name: 'Paschima Somanatha, Bhubaneswar and Kapilesvara temples', place: 'Boudh town' },
    ],
  },
  {
    slug: 'cuttack',
    district: 'Cuttack',
    items: [
      { name: 'Barabati Fort, its gateways and ancient remains', place: 'Cuttack' },
      {
        name: 'Ruined fortress',
        place: 'Agrahat, Jaj Bhairab, Kedarswar, Mundmal, Chaudar, Kapaleswar, Chhatisa, Bandals and Govind Jew Patna',
      },
      { name: 'Ruins of Buddhist temples and images', place: 'Bandareswar' },
      { name: 'Ruins of Buddhist temples and images', place: 'Lalitgiri', note: 'The ASI lists it under Jajpur.' },
      { name: 'Churangarh Fort, also called Sarangarh', place: 'Dadhapatna' },
      { name: 'Ananteshwar Mahadev temple', place: 'Lendura Bhagwanpur' },
      { name: 'Pancha Pandava temple', place: 'Magura Dhanmandal' },
      { name: 'Ancient site at Baneswaranasi', place: 'Padamal Pattana' },
      { name: 'Mahimamani Dev temple', place: 'Ragadi' },
      { name: 'Durga temple', place: 'Rameswar' },
      { name: 'Simhanatha Mahadeva temple', place: 'Simhanatha Pitha, Gopinathpur' },
    ],
  },
  {
    slug: 'dhenkanal',
    district: 'Dhenkanal',
    items: [
      { name: 'Kapileswar Mahadev temple', place: 'Hatuari' },
      { name: 'Chandrasekhar temple group and the ancient steps', place: 'Kapilas' },
      { name: 'Kanakesvara Mahadev temple and group of temples', place: 'Kualo' },
      { name: 'Arnakotiswar (Unnakotiswar) Mahadev temple', place: 'Latadeipur' },
      { name: 'Ananta Sayi Vishnu', place: 'Sarang' },
    ],
  },
  {
    slug: 'gajapati',
    district: 'Gajapati',
    items: [
      { name: 'Bhima temple', place: 'Mahendragiri', note: 'The ASI lists the Mahendragiri temples under Ganjam, which included this area until Gajapati district was formed in 1992.' },
      { name: 'Kunti temple', place: 'Mahendragiri' },
      { name: 'Yudhishthira temple', place: 'Mahendragiri' },
    ],
  },
  {
    slug: 'ganjam',
    district: 'Ganjam',
    items: [
      { name: 'Ashokan rock edicts', place: 'Jaugada, near Pandya' },
      { name: 'Gangadhara Swami temple', place: 'Kottakolla' },
      { name: 'Jagadeswara Swami temple', place: 'Kottakolla' },
    ],
  },
  {
    slug: 'jagatsinghpur',
    district: 'Jagatsinghpur',
    items: [{ name: 'Bhubaneswar Mahadev temple', place: 'Balia' }],
  },
  {
    slug: 'jajpur',
    district: 'Jajpur',
    items: [
      { name: 'Ratnagiri: the hill with Buddhist sculptures and images', place: 'Ratnagiri' },
      { name: 'Dharma Mahakal temple', place: 'Ratnagiri' },
      { name: 'Udayagiri: the Buddhist hill with a math and a small Mahakal temple on top', place: 'Chandia' },
      { name: 'Ancient Buddhist site on Langudi hill', place: 'Salipur, Fazilpur and Panimuhani' },
      { name: 'Jagannath temple, with the Mukteswar temple and the compound wall', place: 'Jajpur town' },
      { name: 'Varahanatha temple', place: 'Jajpur town' },
      { name: 'Trilochaneswar Mahadev temple', place: 'Jajpur town' },
      { name: 'Chandeswar pillar, a massive stone monolith', place: 'Jajpur town' },
      { name: 'Atharanala bridge (Tentulimal bridge), a Maratha-era bridge of 18 arches', place: 'Jajpur town' },
      { name: 'Four colossal images: Varahi, Chamunda, Indrani and Kalijuga', place: 'Jajpur town' },
    ],
  },
  {
    slug: 'jharsuguda',
    district: 'Jharsuguda',
    items: [{ name: 'Vikramkhol rock inscriptions', place: 'Vikramkhol' }],
  },
  {
    slug: 'kalahandi',
    district: 'Kalahandi',
    items: [{ name: 'Ancient site of Asurgarh fort', place: 'Asurgarh', note: 'Listed in both ASI circles.' }],
  },
  {
    slug: 'keonjhar',
    district: 'Keonjhar',
    items: [{ name: 'Ravana Chhaya rock paintings and other ancient remains', place: 'Sitabhanji' }],
  },
  {
    slug: 'khordha',
    district: 'Khordha',
    items: [
      { name: 'Lingaraj temple and the minor temples in its compound', place: 'Bhubaneswar' },
      { name: 'Mukteswar temple and its minor shrines', place: 'Bhubaneswar' },
      { name: 'Rajarani temple', place: 'Bhubaneswar' },
      { name: 'Parsurameswar temple', place: 'Bhubaneswar' },
      { name: 'Brahmeswar temple and its minor shrines', place: 'Bhubaneswar' },
      { name: 'Vaital temple (Boital)', place: 'Bhubaneswar' },
      { name: 'Ananta Vasudeva temple', place: 'Bhubaneswar' },
      { name: 'Bhaskareswar temple', place: 'Bhubaneswar' },
      { name: 'Megheswar temple and its minor shrine', place: 'Bhubaneswar' },
      { name: 'Rameswar temple', place: 'Bhubaneswar' },
      { name: 'Nabakeswar temple', place: 'Bhubaneswar' },
      { name: 'Kapileswar temple', place: 'Bhubaneswar' },
      { name: 'Siddheswar temple', place: 'Bhubaneswar' },
      { name: 'Sisiresvara temple', place: 'Bhubaneswar' },
      { name: 'Paramaguru temple', place: 'Bhubaneswar' },
      { name: 'Markandeswar temple', place: 'Bhubaneswar' },
      { name: 'Maitreswar temple and its minor temples', place: 'Bhubaneswar' },
      { name: 'Makareswar temple and its minor shrines', place: 'Bhubaneswar' },
      { name: 'Yameswar temple and its minor shrines', place: 'Bhubaneswar' },
      { name: 'Chitrakarni temple', place: 'Bhubaneswar' },
      { name: 'Bakeswar temple', place: 'Bhubaneswar' },
      { name: 'Sari Deul No. 1', place: 'Bhubaneswar' },
      { name: 'Papanasini tank', place: 'Bhubaneswar' },
      { name: 'Sahasralinga tank', place: 'Bhubaneswar' },
      { name: 'Caves and remains on the Udayagiri and Khandagiri hills', place: 'Bhubaneswar' },
      { name: 'Sisupalgarh: the ancient remains inside and outside its rampart', place: 'Sisupalgarh, Bhubaneswar' },
      { name: 'Ashokan rock edicts and the elephant sculpture above them', place: 'Dhauli' },
      { name: 'Rock-cut cell with an inscription of Santikara, a Bhauma king', place: 'Dhauli' },
      { name: 'Chausath Yogini temple, also called the Mahamaya temple', place: 'Hirapur' },
      { name: 'Daksha Prajapati temple', place: 'Banapur' },
    ],
  },
  {
    slug: 'mayurbhanj',
    district: 'Mayurbhanj',
    items: [
      { name: 'Ruins of an ancient fort', place: 'Haripur' },
      { name: 'Prehistoric site', place: 'Baidyapur' },
      { name: 'Prehistoric site', place: 'Kuchai' },
      { name: 'Prehistoric site', place: 'Kuliana' },
    ],
  },
  {
    slug: 'puri',
    district: 'Puri',
    items: [
      { name: 'Sun Temple (the Black Pagoda) and its ancient remains', place: 'Konark' },
      { name: 'Shri Jagannath temple and its subsidiary shrines', place: 'Puri' },
      { name: 'Atharanala bridge, with eighteen openings over the Madhupur stream', place: 'Puri' },
      { name: 'Varahi temple', place: 'Chaurasi' },
    ],
  },
];

// The ASI list has 81 entries; Asurgarh fort appears in both circles.
export const asiEntries = 81;
export const monumentCount = protectedMonuments.reduce((n, d) => n + d.items.length, 0);
export const monumentsIn = (slug: string) => protectedMonuments.find((d) => d.slug === slug)?.items ?? [];
