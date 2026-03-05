import { Medication } from '../types/models';

export const serializeMedication = (m: Medication) => ({ ...m, times: JSON.stringify(m.times) });
export const deserializeMedication = (row: any): Medication => ({ ...row, times: JSON.parse(row.times) });
export const validateMedication = (m: Medication) => Boolean(m.name && m.dosage && m.times.length);
