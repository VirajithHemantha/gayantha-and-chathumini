// Single source of truth for this wedding's details.
// Every component (and the /admin link generator) reads from here.
// Each piece of text has an English (en) and a Sinhala (si) version.

export const WEDDING = {
  groom: {
    name: 'Gayantha',
    nameSi: 'ගයන්ත',
    parents: { en: 'Mr. & Mrs. Sekara', si: 'සේකර මහතා සහ මහත්මිය' },
  },
  bride: {
    name: 'Chathumini',
    nameSi: 'චතුමිණි',
    parents: { en: 'Mr. & Mrs. Karalliyadda', si: 'කරල්ලියද්ද මහතා සහ මහත්මිය' },
  },

  // Friday, 8 January 2027. The countdown runs to the Poruwa ceremony (10:15 AM Sri Lanka time).
  date: new Date('2027-01-08T10:15:00+05:30'),
  dateLong: { en: 'Friday, 8th of January 2027', si: '2027 ජනවාරි 08 වන සිකුරාදා' },
  dateShort: '08/01/2027',
  dateDots: '08 . 01 . 2027',

  poruwaTime: { en: '10.15 AM', si: 'පෙ.ව. 10.15' },

  venue: {
    // The hotel name already includes the city, so don't append the city after it.
    hotel: { en: 'Earls Regency Hotel, Kandy', si: 'මහනුවර අර්ල්ස් රීජන්සි හෝටලය' },
    /** "at the Earls Regency Hotel premises, Kandy" as used inside a Sinhala sentence */
    atSi: 'මහනුවර අර්ල්ස් රීජන්සි හෝටල් පරිශ්‍රයේදී',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Earls Regency Hotel, Kandy, Sri Lanka'),
  },
} as const;

/** "Gayantha & Chathumini" (groom first) */
export const COUPLE_NAMES = `${WEDDING.groom.name} & ${WEDDING.bride.name}`;

/** "ගයන්ත & චතුමිණි" (groom first) */
export const COUPLE_NAMES_SI = `${WEDDING.groom.nameSi} & ${WEDDING.bride.nameSi}`;
