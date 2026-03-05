import { DoseLog } from '../types/models';

export const adherenceRate = (logs: DoseLog[]) => {
  if (!logs.length) return 0;
  const taken = logs.filter((l) => l.status === 'taken').length;
  return Math.round((taken / logs.length) * 100);
};

export const weeklySummary = (logs: DoseLog[], now = new Date()) => {
  const start = new Date(now);
  start.setDate(start.getDate() - 6);
  return logs.filter((l) => new Date(l.scheduledTime) >= start);
};

export const missedLogs = (logs: DoseLog[]) => logs.filter((l) => l.status === 'missed');
