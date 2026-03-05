import React, { useEffect, useState } from 'react';
import { Dimensions, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { vitalsRepo } from '../db/database';

export const VitalsScreen = () => {
  const [value, setValue] = useState('');
  const [vitals, setVitals] = useState(vitalsRepo.all());
  const refresh = () => setVitals(vitalsRepo.all());
  useEffect(refresh, []);

  const points = vitals.slice(0, 7).reverse();

  return <ScrollView style={{ flex: 1, padding: 16 }}>
    <Text style={{ fontSize: 32, fontWeight: 'bold' }}>Vitals Log</Text>
    <TextInput placeholder="Blood pressure e.g. 120/80" value={value} onChangeText={setValue} style={{ borderWidth: 2, fontSize: 22, padding: 10, marginVertical: 8 }} />
    <TouchableOpacity onPress={() => { vitalsRepo.add({ type: 'blood_pressure', value, createdAt: new Date().toISOString() }); setValue(''); refresh(); }} style={{ backgroundColor: '#003CFF', padding: 12 }}><Text style={{ color: '#fff', fontSize: 22 }}>Save</Text></TouchableOpacity>
    {points.length > 1 && <LineChart width={Dimensions.get('window').width - 32} height={220} data={{ labels: points.map((_, i) => String(i+1)), datasets: [{ data: points.map((v) => Number(v.value.split('/')[0]) || 0) }] }} chartConfig={{ backgroundGradientFrom: '#fff', backgroundGradientTo: '#fff', color: () => '#003CFF' }} />}
  </ScrollView>;
};
