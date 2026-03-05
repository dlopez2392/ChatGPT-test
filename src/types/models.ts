export type Medication = {
  id?: number;
  name: string;
  dosage: string;
  instructions?: string;
  times: string[];
  quantityRemaining: number;
  refillThreshold: number;
  pillPhotoUri?: string;
  doctor?: string;
};

export type DoseLog = {
  medId: number;
  scheduledTime: string;
  status: 'taken' | 'missed' | 'skipped' | 'snoozed';
  reason?: string;
};

export type Appointment = {
  id?: number;
  provider: string;
  specialty: string;
  location: string;
  datetime: string;
  notes?: string;
  phone?: string;
  telehealthLink?: string;
};

export type Contact = {
  id?: number;
  name: string;
  relationship: string;
  phone: string;
  preferredMethod: 'call' | 'sms';
};

export type Vital = {
  id?: number;
  type: 'blood_pressure' | 'glucose' | 'weight';
  value: string;
  createdAt: string;
};
