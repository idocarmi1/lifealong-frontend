// Fixed demonstration snapshot. Values are patient reports, never prescriptions.
export const medicines = [
  { id: 'a', name: 'תרופה א׳', purpose: 'מטרה לדוגמה', time: '08:00',
    source: 'הוזן על ידי המטופלת', updated: '10/12/2026', recorded: true,
    elapsed: '9 שעות ו־22 דקות' },
  { id: 'b', name: 'תרופה ב׳', purpose: 'לא הוזנה', time: '20:00',
    source: 'נתוני הדגמה', updated: '08/12/2026', recorded: false,
    elapsed: '21 שעות ו־22 דקות' },
]
export const historyItems = [
  { medicine: medicines[0], date: '13/12/2026', time: '08:00' },
  { medicine: medicines[1], date: '12/12/2026', time: '20:00' },
  { medicine: medicines[0], date: '12/12/2026', time: '08:00' },
]
