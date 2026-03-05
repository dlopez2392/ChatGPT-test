import React from 'react';
import { Alert, Linking, StyleSheet, Text, TouchableOpacity } from 'react-native';
import * as Location from 'expo-location';

type Props = { emergencyPhone?: string };

export const SosButton = ({ emergencyPhone }: Props) => {
  const onPress = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    let message = 'I need help now.';
    if (status === 'granted') {
      const loc = await Location.getCurrentPositionAsync({});
      message += ` My location: https://maps.google.com/?q=${loc.coords.latitude},${loc.coords.longitude}`;
    }
    Alert.alert('SOS ready', 'Calling your emergency contact now.');
    if (emergencyPhone) {
      await Linking.openURL(`tel:${emergencyPhone}`);
      await Linking.openURL(`sms:${emergencyPhone}?body=${encodeURIComponent(message)}`);
    }
  };

  return (
    <TouchableOpacity accessibilityLabel="SOS" style={styles.sos} onPress={onPress}>
      <Text style={styles.text}>SOS</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  sos: { position: 'absolute', right: 16, bottom: 24, backgroundColor: '#B00020', borderRadius: 40, width: 80, height: 80, alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', fontSize: 28, fontWeight: 'bold' }
});
