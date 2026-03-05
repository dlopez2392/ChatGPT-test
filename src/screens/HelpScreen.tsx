import React, { useState } from 'react';
import { Linking, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { fetchHelp } from '../services/help';
import { HelpTooltip } from '../components/HelpTooltip';

export const HelpScreen = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);

  return <ScrollView style={{ flex: 1, padding: 16 }}>
    <Text style={{ fontSize: 32, fontWeight: 'bold' }}>Medical Help</Text>
    <Text style={{ color: '#B00020', fontSize: 18 }}>This app does not diagnose. If urgent, call your provider or emergency services.</Text>
    <HelpTooltip text="Search trusted sources only: MedlinePlus, NIH, CDC." />
    <TextInput placeholder="Search question" value={query} onChangeText={setQuery} style={{ borderWidth: 2, fontSize: 22, padding: 10, marginVertical: 8 }} />
    <TouchableOpacity style={{ backgroundColor: '#003CFF', padding: 12 }} onPress={async () => setResults(await fetchHelp(query))}><Text style={{ color: '#fff', fontSize: 22 }}>Search trusted info</Text></TouchableOpacity>
    {results.map((r, i) => <View key={i} style={{ borderWidth: 1, marginTop: 10, padding: 10 }}><Text style={{ fontSize: 22 }}>{r.title}</Text><Text style={{ fontSize: 18 }}>{r.summary}</Text><TouchableOpacity onPress={() => Linking.openURL(r.url)}><Text style={{ color: 'blue', fontSize: 18 }}>Read more</Text></TouchableOpacity></View>)}
  </ScrollView>;
};
