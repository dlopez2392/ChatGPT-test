import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { appointmentRepo } from '../db/database';
import { HelpTooltip } from '../components/HelpTooltip';

export const CalendarScreen = () => {
  const [provider, setProvider] = useState('');
  const [date, setDate] = useState('2026-01-01 10:00');
  const [items, setItems] = useState(appointmentRepo.all());
  const refresh = () => setItems(appointmentRepo.all());
  useEffect(refresh, []);

  return <ScrollView style={{ flex: 1, padding: 16 }}>
    <Text style={{ fontSize: 32, fontWeight: 'bold' }}>Appointments</Text>
    <HelpTooltip text="Default reminders are 24 hours and 2 hours before." />
    <TextInput placeholder="Provider" value={provider} onChangeText={setProvider} style={{ borderWidth: 2, fontSize: 22, padding: 10, marginVertical: 6 }} />
    <TextInput placeholder="YYYY-MM-DD HH:mm" value={date} onChangeText={setDate} style={{ borderWidth: 2, fontSize: 22, padding: 10, marginVertical: 6 }} />
    <TouchableOpacity onPress={() => { appointmentRepo.add({ provider, specialty: 'General', location: 'Clinic', datetime: date }); setProvider(''); refresh(); }} style={{ backgroundColor: '#003CFF', padding: 12 }}><Text style={{ color: '#fff', fontSize: 22 }}>Add appointment</Text></TouchableOpacity>
    {items.map((a, i) => <View key={i} style={{ borderWidth: 1, padding: 10, marginTop: 10 }}><Text style={{ fontSize: 24 }}>{a.provider}</Text><Text style={{ fontSize: 20 }}>{a.datetime}</Text></View>)}
  </ScrollView>;
};
