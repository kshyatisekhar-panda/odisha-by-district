// Small helpers for Odia text.

const DIGITS = ['୦', '୧', '୨', '୩', '୪', '୫', '୬', '୭', '୮', '୯'];

/** Writes a number in Odia digits: 30 becomes ୩୦. */
export const odiaDigits = (value: string | number) => String(value).replace(/[0-9]/g, (d) => DIGITS[Number(d)]);

/** Division names as people say them in Odia. */
export const divisionOdia: Record<string, string> = {
  northern: 'ଉତ୍ତରାଞ୍ଚଳ',
  central: 'ମଧ୍ୟାଞ୍ଚଳ',
  southern: 'ଦକ୍ଷିଣାଞ୍ଚଳ',
};
