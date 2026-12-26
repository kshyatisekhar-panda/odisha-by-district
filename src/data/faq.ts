export interface QA {
  q: string;
  a: string;
}

/** The same questions as structured data, for search engines and AI assistants. */
export const faqLd = (items: QA[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});

/** Joins names the way people write them: "A, B and C". */
export const listOf = (names: string[]) =>
  new Intl.ListFormat('en-GB', { style: 'long', type: 'conjunction' }).format(names);

export const homeFaq: QA[] = [
  {
    q: 'Where is Odisha?',
    a: 'Odisha is a state on the east coast of India, on the Bay of Bengal. It borders West Bengal, Jharkhand, Chhattisgarh and Andhra Pradesh.',
  },
  {
    q: 'What is the capital of Odisha?',
    a: 'Bhubaneswar is the capital of Odisha. Cuttack, about 30 km away, was the capital before independence and still has the High Court.',
  },
  {
    q: 'How many districts are there in Odisha?',
    a: 'Odisha has 30 districts, grouped into three revenue divisions: Northern, Central and Southern.',
  },
  {
    q: 'What language is spoken in Odisha?',
    a: 'The main language is Odia, which India declared a classical language in 2014. Sambalpuri is spoken in the west, and many tribal languages such as Santali and Kui are spoken across the state.',
  },
  {
    q: 'What is the best time to visit Odisha?',
    a: 'October to March, when the weather is cool and dry. July to September is the monsoon, when the waterfalls are at their best. April to June is very hot.',
  },
  {
    q: 'What is Odisha famous for?',
    a: 'Odisha is known for the Jagannath temple in Puri, the Konark Sun Temple, Chilika Lake, Similipal tiger reserve, Odissi dance, handwoven ikat saris and the cultures of its many indigenous communities.',
  },
  {
    q: 'Was Odisha called Orissa?',
    a: 'Yes. The state and its language were officially renamed from Orissa and Oriya to Odisha and Odia in 2011.',
  },
];
