# Architecture Overview

## Stack
- React Native (Expo) + TypeScript
- Offline local data: SQLite (`expo-sqlite`)
- Sensitive settings: SecureStore (`expo-secure-store`)
- Notifications: `expo-notifications`

## Folder Structure
- `src/screens`: user-facing screens (Home, Meds, Calendar, Help, Contacts, Settings, etc.)
- `src/components`: reusable accessibility UI (SOS, Help tooltip, Safe Exit)
- `src/services`: scheduling, adherence, help API, notifications, secure settings, export
- `src/db`: SQLite init and repositories
- `src/types`: core data models
- `src/__tests__`: unit tests

## Data Models
- Medication: name, dosage, schedule times, instructions, quantity, refill threshold, doctor, pill photo URI
- DoseLog: medId, scheduledTime, status, reason
- Appointment: provider, specialty, location, datetime, notes, phone, telehealth link
- Contact: name, relationship, phone, preferred method
- Vital: type, value, timestamp

## Notification Scheduling Logic
1. On app startup, load all meds.
2. Compute next dose times from each configured clock time.
3. Schedule local notification per next dose.
4. On Taken: mark adherence + decrement quantity.
5. On Snooze: re-schedule using 10/30/60 minutes.
6. If no acknowledgment after escalation window: mark missed and show caregiver escalation action (SMS deep link MVP).
7. Rebuild schedules after timezone changes and app restart.

## Permissions UX Plan
- Notifications: requested during onboarding; plain-language explanation.
- Location (SOS): requested only when SOS used; fallback if denied.
- Camera (magnifier): requested only when opening magnifier tool.
- Microphone/Speech (future VTT): deferred with placeholder and plan.

## Advanced Roadmap
- Wearables: Apple Watch / Google Fit fall detection event hooks
- Geofencing safe zones with background location and caregiver alerts
- Cloud shared family photo feed
- Voice-to-text message compose (platform speech API)
- Optional Twilio caregiver SMS backend for automatic escalation
