import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { HelpTooltip } from '../components/HelpTooltip';

export const HomeScreen = ({ navigation }: any) => {
  const tiles = [
    ['Meds', 'Meds'],
    ['Calendar', 'Calendar'],
    ['Help', 'Help'],
    ['Contacts', 'Contacts']
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CareCompanion</Text>
      <HelpTooltip text="Tap one big tile to do one thing at a time." />
      {tiles.map(([label, route]) => (
        <TouchableOpacity key={route} style={styles.tile} onPress={() => navigation.navigate(route)}>
          <Text style={styles.tileText}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#000' },
  title: { color: '#fff', fontSize: 40, fontWeight: 'bold', marginBottom: 12 },
  tile: { backgroundColor: '#fff', padding: 24, marginVertical: 8, borderRadius: 14 },
  tileText: { fontSize: 30, fontWeight: '700' }
});
