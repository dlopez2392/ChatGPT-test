import React from 'react';
import { Text, View } from 'react-native';

export const HelpTooltip = ({ text }: { text: string }) => (
  <View style={{ backgroundColor: '#FFF9C4', padding: 8, borderRadius: 8, marginVertical: 8 }}>
    <Text style={{ fontSize: 18 }}>💡 {text}</Text>
  </View>
);
