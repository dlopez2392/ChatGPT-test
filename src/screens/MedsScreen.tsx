import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { medicationRepo } from '../db/database';
import { Medication } from '../types/models';
import { refillNeeded } from '../services/scheduling';
import { HelpTooltip } from '../components/HelpTooltip';

export const MedsScreen = () => {
  const [meds, setMeds] = useState<Medication[]>([]);
  const [name, setName] = useState('');
  const [time, setTime] = useState('08:00');

  const refresh = () => setMeds(medicationRepo.all());
  useEffect(refresh, []);

  return <ScrollView style={{ flex: 1, padding: 16 }}>
    <Text style={{ fontSize: 32, fontWeight: 'bold' }}>Meds</Text>
    <HelpTooltip text="Add medicine, then mark doses as Taken or Snooze." />
    <TextInput placeholder="Medicine name" value={name} onChangeText={setName} style={{ borderWidth: 2, fontSize: 22, marginVertical: 8, padding: 10 }} />
    <TextInput placeholder="Time HH:MM" value={time} onChangeText={setTime} style={{ borderWidth: 2, fontSize: 22, marginVertical: 8, padding: 10 }} />
    <TouchableOpacity onPress={() => {
      if (!name) return;
      medicationRepo.add({ name, dosage: '1 tablet', times: [time], quantityRemaining: 20, refillThreshold: 5 });
      setName('');
      refresh();
    }} style={{ backgroundColor: '#003CFF', padding: 14, borderRadius: 10 }}><Text style={{ color: 'white', fontSize: 24 }}>Add medicine</Text></TouchableOpacity>

    {meds.map((med, idx) => (
      <View key={idx} style={{ borderWidth: 1, marginTop: 12, padding: 12, borderRadius: 8 }}>
        <Text style={{ fontSize: 26 }}>{med.name}</Text>
        <Text style={{ fontSize: 20 }}>Time: {med.times.join(', ')}</Text>
        <TouchableOpacity style={{ backgroundColor: 'green', padding: 8, marginTop: 8 }}><Text style={{ color: '#fff', fontSize: 20 }}>Taken</Text></TouchableOpacity>
        <TouchableOpacity style={{ backgroundColor: '#777', padding: 8, marginTop: 8 }}><Text style={{ color: '#fff', fontSize: 20 }}>Snooze 10m</Text></TouchableOpacity>
        {refillNeeded(med) && <TouchableOpacity onPress={() => Alert.alert('Refill reminder', 'Time to request refill')} style={{ backgroundColor: '#B00020', padding: 8, marginTop: 8 }}><Text style={{ color: '#fff', fontSize: 20 }}>Refill needed</Text></TouchableOpacity>}
      </View>
    ))}
  </ScrollView>;
};
