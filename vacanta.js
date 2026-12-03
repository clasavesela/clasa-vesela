// =====================================================================
//  Teme de vacanță (iarnă, Paște, vară)
//  Profesorul bifează, pentru fiecare clasă, ce temă pot vedea copiii.
//
//  CUM SE COMPLETEAZĂ CONȚINUTUL
//  Fiecare temă are una sau mai multe fișe („sheets”). O fișă are cel mult
//  10 întrebări (regulile Firestore nu primesc mai mult de 10 răspunsuri
//  pe fișă). Dacă tema are mai multe întrebări, împarte-le în mai multe fișe.
//
//  O întrebare poate fi:
//   • cu variante:   { text: '...', options: ['A', 'B', 'C', 'D'], answer: 'B' }
//     (answer trebuie să fie exact una dintre variante; variantele se amestecă singure)
//   • cu răspuns scris: { text: '...', answer: '42' }
//     (copilul scrie răspunsul; nu contează literele mari/mici și spațiile)
//  Opțional, la oricare: explain: 'explicația arătată după verificare'.
// =====================================================================

export const HOLIDAY_KEYS = ['winter', 'easter', 'summer'];

export const HOLIDAY_POINTS = 20; // puncte pe răspuns corect (plus bonusul de fișă perfectă)

export const HOLIDAYS = {
  winter: {
    name: 'Tema de iarnă',
    icon: '❄️',
    sheets: [
      {
        title: 'Fișa 1 (exemplu)',
        questions: [
          { text: 'EXEMPLU – Moș Crăciun are 8 cadouri și mai primește 5. Câte cadouri are acum?', options: ['12', '13', '14', '3'], answer: '13', explain: '8 + 5 = 13' },
          { text: 'EXEMPLU – Câte zile are luna decembrie?', answer: '31' }
        ]
      }
    ]
  },
  easter: {
    name: 'Tema de Paște',
    icon: '🐣',
    sheets: [
      {
        title: 'Fișa 1 (exemplu)',
        questions: [
          { text: 'EXEMPLU – Ana a vopsit 12 ouă, iar Matei 9. Câte ouă au vopsit împreună?', options: ['20', '21', '22', '3'], answer: '21' }
        ]
      }
    ]
  },
  summer: {
    name: 'Tema de vară',
    icon: '☀️',
    sheets: [
      {
        title: 'Fișa 1 (exemplu)',
        questions: [
          { text: 'EXEMPLU – Vacanța de vară are 12 săptămâni. Câte săptămâni rămân după ce trec 5?', answer: '7' }
        ]
      }
    ]
  }
};

export function isHolidayKey(k) {
  return HOLIDAY_KEYS.includes(k);
}

// Din documentul clasei păstrăm doar cheile cunoscute, cu valori true/false.
export function cleanHolidays(h) {
  const out = {};
  HOLIDAY_KEYS.forEach((k) => { out[k] = !!(h && h[k] === true); });
  return out;
}

// Normalizează un răspuns scris, ca „ 13 ” și „13” sau „Iarna” și „iarna” să fie la fel.
export function normAnswer(s) {
  return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' ').replace(',', '.');
}
