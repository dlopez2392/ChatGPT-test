import { adherenceRate, missedLogs, weeklySummary } from '../services/adherence';
import { getNextDoseTimes, refillNeeded, snoozeMinutes } from '../services/scheduling';
import { deserializeMedication, serializeMedication, validateMedication } from '../services/storage';

const med = { name: 'A', dosage: '1', times: ['08:00', '20:00'], quantityRemaining: 3, refillThreshold: 5 };

describe('scheduling', () => {
  it('gets sorted next doses', () => {
    const times = getNextDoseTimes(med as any, new Date('2026-01-01T10:00:00'));
    expect(times[0].getHours()).toBe(20);
  });

  it('refill needed true when below threshold', () => {
    expect(refillNeeded(med as any)).toBe(true);
  });

  it('snooze 30 adds 30 min', () => {
    const d = snoozeMinutes(30, new Date('2026-01-01T10:00:00'));
    expect(d.getMinutes()).toBe(30);
  });
});

describe('adherence', () => {
  const logs = [
    { medId: 1, scheduledTime: new Date().toISOString(), status: 'taken' },
    { medId: 1, scheduledTime: new Date().toISOString(), status: 'missed' },
    { medId: 1, scheduledTime: new Date().toISOString(), status: 'taken' }
  ] as any;

  it('adherence rate works', () => {
    expect(adherenceRate(logs)).toBe(67);
  });

  it('weekly summary filters recent logs', () => {
    expect(weeklySummary(logs).length).toBe(3);
  });

  it('missed logs filtered', () => {
    expect(missedLogs(logs).length).toBe(1);
  });
});

describe('storage layer', () => {
  it('serializes times', () => {
    const s = serializeMedication(med as any);
    expect(typeof s.times).toBe('string');
  });

  it('deserializes times', () => {
    const d = deserializeMedication({ ...med, times: JSON.stringify(med.times) });
    expect(Array.isArray(d.times)).toBe(true);
  });

  it('validates medication', () => {
    expect(validateMedication(med as any)).toBe(true);
  });
});
