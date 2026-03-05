import React, { useEffect, useState } from 'react';
import { ScrollView, Switch, Text, TextInput } from 'react-native';
import { AppSettings, loadSettings, saveSettings } from '../services/settings';

export const SettingsScreen = () => {
  const [settings, setSettings] = useState<AppSettings>({ careMode: false, highContrast: true, caregiverPhone: '', escalationMinutes: 30 });
  useEffect(() => { loadSettings().then(setSettings); }, []);
  useEffect(() => { saveSettings(settings); }, [settings]);

  return <ScrollView style={{ flex: 1, padding: 16 }}>
    <Text style={{ fontSize: 32, fontWeight: 'bold' }}>Settings</Text>
    <Text style={{ fontSize: 22 }}>Care Mode (extra large text)</Text>
    <Switch value={settings.careMode} onValueChange={(v) => setSettings({ ...settings, careMode: v })} />
    <Text style={{ fontSize: 22 }}>High Contrast</Text>
    <Switch value={settings.highContrast} onValueChange={(v) => setSettings({ ...settings, highContrast: v })} />
    <Text style={{ fontSize: 22 }}>Caregiver phone</Text>
    <TextInput value={settings.caregiverPhone} onChangeText={(v) => setSettings({ ...settings, caregiverPhone: v })} style={{ borderWidth: 2, fontSize: 20, padding: 8 }} />
    <Text style={{ fontSize: 22 }}>Escalation minutes</Text>
    <TextInput value={String(settings.escalationMinutes)} onChangeText={(v) => setSettings({ ...settings, escalationMinutes: Number(v) || 30 })} style={{ borderWidth: 2, fontSize: 20, padding: 8 }} keyboardType="numeric" />
  </ScrollView>;
};
