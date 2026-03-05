import * as SQLite from 'expo-sqlite';
import { Appointment, Contact, Medication, Vital } from '../types/models';

const db = SQLite.openDatabaseSync('carecompanion.db');

export const initDb = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS medications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      dosage TEXT NOT NULL,
      instructions TEXT,
      times TEXT NOT NULL,
      quantityRemaining INTEGER NOT NULL,
      refillThreshold INTEGER NOT NULL,
      pillPhotoUri TEXT,
      doctor TEXT
    );
    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      provider TEXT, specialty TEXT, location TEXT, datetime TEXT, notes TEXT, phone TEXT, telehealthLink TEXT
    );
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT, relationship TEXT, phone TEXT, preferredMethod TEXT
    );
    CREATE TABLE IF NOT EXISTS vitals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT, value TEXT, createdAt TEXT
    );
  `);
};

export const medicationRepo = {
  add: (m: Medication) => db.runSync(
    `INSERT INTO medications (name, dosage, instructions, times, quantityRemaining, refillThreshold, pillPhotoUri, doctor) VALUES (?,?,?,?,?,?,?,?)`,
    [m.name, m.dosage, m.instructions ?? '', JSON.stringify(m.times), m.quantityRemaining, m.refillThreshold, m.pillPhotoUri ?? '', m.doctor ?? '']
  ),
  all: (): Medication[] => db.getAllSync('SELECT * FROM medications').map((r: any) => ({ ...r, times: JSON.parse(r.times) }))
};

export const appointmentRepo = {
  add: (a: Appointment) => db.runSync(
    `INSERT INTO appointments (provider,specialty,location,datetime,notes,phone,telehealthLink) VALUES (?,?,?,?,?,?,?)`,
    [a.provider, a.specialty, a.location, a.datetime, a.notes ?? '', a.phone ?? '', a.telehealthLink ?? '']
  ),
  all: (): Appointment[] => db.getAllSync('SELECT * FROM appointments ORDER BY datetime ASC') as Appointment[]
};

export const contactRepo = {
  add: (c: Contact) => db.runSync(
    `INSERT INTO contacts (name,relationship,phone,preferredMethod) VALUES (?,?,?,?)`,
    [c.name, c.relationship, c.phone, c.preferredMethod]
  ),
  all: (): Contact[] => db.getAllSync('SELECT * FROM contacts') as Contact[]
};

export const vitalsRepo = {
  add: (v: Vital) => db.runSync(
    `INSERT INTO vitals (type,value,createdAt) VALUES (?,?,?)`,
    [v.type, v.value, v.createdAt]
  ),
  all: (): Vital[] => db.getAllSync('SELECT * FROM vitals ORDER BY createdAt DESC') as Vital[]
};
