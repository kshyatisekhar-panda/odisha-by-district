// The 30 districts of Odisha, grouped by the state's three revenue divisions.
// `boundary` is the spelling used in the boundary data (data/odisha-districts.geojson),
// which follows the Local Government Directory.

export type DivisionId = 'northern' | 'central' | 'southern';

export interface Division {
  id: DivisionId;
  name: string;
  seat: string;
}

export interface District {
  slug: string;
  name: string;
  boundary: string;
  headquarters: string;
  division: DivisionId;
}

export const divisions: Division[] = [
  { id: 'northern', name: 'Northern Division', seat: 'Sambalpur' },
  { id: 'central', name: 'Central Division', seat: 'Cuttack' },
  { id: 'southern', name: 'Southern Division', seat: 'Berhampur' },
];

export const districts: District[] = [
  // Northern
  { slug: 'angul', name: 'Angul', boundary: 'Anugul', headquarters: 'Angul', division: 'northern' },
  { slug: 'balangir', name: 'Balangir', boundary: 'Balangir', headquarters: 'Balangir', division: 'northern' },
  { slug: 'bargarh', name: 'Bargarh', boundary: 'Bargarh', headquarters: 'Bargarh', division: 'northern' },
  { slug: 'deogarh', name: 'Deogarh', boundary: 'Debagarh', headquarters: 'Deogarh', division: 'northern' },
  { slug: 'dhenkanal', name: 'Dhenkanal', boundary: 'Dhenkanal', headquarters: 'Dhenkanal', division: 'northern' },
  { slug: 'jharsuguda', name: 'Jharsuguda', boundary: 'Jharsuguda', headquarters: 'Jharsuguda', division: 'northern' },
  { slug: 'keonjhar', name: 'Keonjhar', boundary: 'Kendujhar', headquarters: 'Keonjhar', division: 'northern' },
  { slug: 'sambalpur', name: 'Sambalpur', boundary: 'Sambalpur', headquarters: 'Sambalpur', division: 'northern' },
  { slug: 'subarnapur', name: 'Subarnapur', boundary: 'Subarnapur', headquarters: 'Sonepur', division: 'northern' },
  { slug: 'sundargarh', name: 'Sundargarh', boundary: 'Sundargarh', headquarters: 'Sundargarh', division: 'northern' },
  // Central
  { slug: 'balasore', name: 'Balasore', boundary: 'Baleshwar', headquarters: 'Balasore', division: 'central' },
  { slug: 'bhadrak', name: 'Bhadrak', boundary: 'Bhadrak', headquarters: 'Bhadrak', division: 'central' },
  { slug: 'cuttack', name: 'Cuttack', boundary: 'Cuttack', headquarters: 'Cuttack', division: 'central' },
  { slug: 'jagatsinghpur', name: 'Jagatsinghpur', boundary: 'Jagatsinghapur', headquarters: 'Jagatsinghpur', division: 'central' },
  { slug: 'jajpur', name: 'Jajpur', boundary: 'Jajapur', headquarters: 'Jajpur', division: 'central' },
  { slug: 'kendrapara', name: 'Kendrapara', boundary: 'Kendrapara', headquarters: 'Kendrapara', division: 'central' },
  { slug: 'khordha', name: 'Khordha', boundary: 'Khordha', headquarters: 'Khordha', division: 'central' },
  { slug: 'mayurbhanj', name: 'Mayurbhanj', boundary: 'Mayurbhanj', headquarters: 'Baripada', division: 'central' },
  { slug: 'nayagarh', name: 'Nayagarh', boundary: 'Nayagarh', headquarters: 'Nayagarh', division: 'central' },
  { slug: 'puri', name: 'Puri', boundary: 'Puri', headquarters: 'Puri', division: 'central' },
  // Southern
  { slug: 'boudh', name: 'Boudh', boundary: 'Baudh', headquarters: 'Boudh', division: 'southern' },
  { slug: 'gajapati', name: 'Gajapati', boundary: 'Gajapati', headquarters: 'Paralakhemundi', division: 'southern' },
  { slug: 'ganjam', name: 'Ganjam', boundary: 'Ganjam', headquarters: 'Chhatrapur', division: 'southern' },
  { slug: 'kalahandi', name: 'Kalahandi', boundary: 'Kalahandi', headquarters: 'Bhawanipatna', division: 'southern' },
  { slug: 'kandhamal', name: 'Kandhamal', boundary: 'Kandhamal', headquarters: 'Phulbani', division: 'southern' },
  { slug: 'koraput', name: 'Koraput', boundary: 'Koraput', headquarters: 'Koraput', division: 'southern' },
  { slug: 'malkangiri', name: 'Malkangiri', boundary: 'Malkangiri', headquarters: 'Malkangiri', division: 'southern' },
  { slug: 'nabarangpur', name: 'Nabarangpur', boundary: 'Nabarangapur', headquarters: 'Nabarangpur', division: 'southern' },
  { slug: 'nuapada', name: 'Nuapada', boundary: 'Nuapada', headquarters: 'Nuapada', division: 'southern' },
  { slug: 'rayagada', name: 'Rayagada', boundary: 'Rayagada', headquarters: 'Rayagada', division: 'southern' },
];

export const divisionOf = (id: DivisionId) => divisions.find((d) => d.id === id)!;
export const districtsIn = (id: DivisionId) => districts.filter((d) => d.division === id);
