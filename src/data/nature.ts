// The nature page: waterfalls, hills and forests, picked from the district guides.
// Each entry names a place heading in a district guide; the build fails if one goes missing.

export type NaturePick = { d: string; p: string };
export type NatureGroup = { id: string; title: string; kind: string; intro: string; picks: NaturePick[] };

export const natureGroups: NatureGroup[] = [
  {
    id: 'waterfalls',
    title: 'Waterfalls',
    kind: 'waterfall',
    intro: 'Most falls are fullest from September to November, just after the monsoon, and much thinner by early summer.',
    picks: [
      { d: 'sundargarh', p: 'Khandadhar waterfall' },
      { d: 'koraput', p: 'Duduma waterfall' },
      { d: 'keonjhar', p: 'Sanaghagara and Badaghagara waterfalls' },
      { d: 'kalahandi', p: 'Phurlijharan waterfall' },
      { d: 'kandhamal', p: 'Putudi waterfall' },
      { d: 'gajapati', p: 'Gandahati waterfall' },
      { d: 'deogarh', p: 'Pradhanpat waterfall' },
      { d: 'deogarh', p: 'Kurudkut waterfall' },
      { d: 'jharsuguda', p: 'Koilighugar waterfall' },
      { d: 'rayagada', p: 'Hatipathar waterfall' },
      { d: 'rayagada', p: 'Chatikona' },
      { d: 'mayurbhanj', p: 'Devkund' },
    ],
  },
  {
    id: 'temple-falls',
    title: 'Temples by falling water',
    kind: 'temple',
    intro: 'In the hills, many old temples stand beside a stream or a fall, so a pilgrimage and a walk in the forest go together.',
    picks: [
      { d: 'balangir', p: 'Harishankar' },
      { d: 'bargarh', p: 'Nrusinghanath Temple' },
      { d: 'balasore', p: 'Panchalingeswar' },
    ],
  },
  {
    id: 'hills',
    title: 'Hills, peaks and gorges',
    kind: 'hike',
    intro: 'The Eastern Ghats run through the south and west of the state. Winter, from November to February, is the most comfortable time to walk.',
    picks: [
      { d: 'koraput', p: 'Deomali' },
      { d: 'gajapati', p: 'Mahendragiri' },
      { d: 'kandhamal', p: 'Daringbadi' },
      { d: 'kandhamal', p: 'Mandasaru gorge' },
      { d: 'angul', p: 'Satkosia Gorge' },
      { d: 'jharsuguda', p: 'Ulapgarh' },
      { d: 'ganjam', p: 'Taratarini Temple' },
    ],
  },
  {
    id: 'forests',
    title: 'Forests and wildlife',
    kind: 'forest',
    intro: 'National parks and sanctuaries, from tiger forest in the north to mangrove creeks on the coast.',
    picks: [
      { d: 'mayurbhanj', p: 'Similipal National Park' },
      { d: 'kendrapara', p: 'Bhitarkanika National Park' },
      { d: 'bargarh', p: 'Debrigarh Wildlife Sanctuary' },
      { d: 'kalahandi', p: 'Karlapat Wildlife Sanctuary' },
      { d: 'nuapada', p: 'Sunabeda Wildlife Sanctuary' },
      { d: 'nayagarh', p: 'Baisipalli Wildlife Sanctuary' },
      { d: 'sambalpur', p: 'Badrama Wildlife Sanctuary' },
    ],
  },
];
