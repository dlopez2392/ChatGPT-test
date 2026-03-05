import * as SecureStore from 'expo-secure-store';

export type AppSettings = {
  careMode: boolean;
  highContrast: boolean;
  caregiverPhone: string;
  escalationMinutes: number;
};

const KEY = 'care_settings';

export const loadSettings = async (): Promise<AppSettings> => {
  const raw = await SecureStore.getItemAsync(KEY);
  if (!raw) return { careMode: false, highContrast: true, caregiverPhone: '', escalationMinutes: 30 };
  return JSON.parse(raw) as AppSettings;
};

export const saveSettings = async (settings: AppSettings) => {
  await SecureStore.setItemAsync(KEY, JSON.stringify(settings));
};
