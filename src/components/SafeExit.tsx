import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export const SafeExit = ({ onPress }: { onPress: () => void }) => (
  <TouchableOpacity style={styles.btn} onPress={onPress} accessibilityLabel="Safe Exit">
    <Text style={styles.txt}>Safe Exit</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  btn: { backgroundColor: '#333', padding: 12, borderRadius: 12, alignSelf: 'flex-start' },
  txt: { color: '#fff', fontSize: 18, fontWeight: '700' }
});
