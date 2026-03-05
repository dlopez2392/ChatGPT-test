import { Medication } from '../types/models';

export const getNextDoseTimes = (med: Medication, from = new Date()): Date[] => {
  return med.times.map((time) => {
    const [h, m] = time.split(':').map(Number);
    const next = new Date(from);
    next.setHours(h, m, 0, 0);
    if (next <= from) next.setDate(next.getDate() + 1);
    return next;
  }).sort((a,b) => a.getTime()-b.getTime());
};

export const refillNeeded = (med: Medication) => med.quantityRemaining <= med.refillThreshold;

export const snoozeMinutes = (option: 10 | 30 | 60, from = new Date()) => {
  const d = new Date(from);
  d.setMinutes(d.getMinutes() + option);
  return d;
};
