import React, { useState } from 'react';
import { Alert, Linking, Text, TouchableOpacity, View } from 'react-native';

export const CheckInScreen = () => {
  const [done, setDone] = useState(false);
  return <View style={{ flex: 1, padding: 16 }}>
    <Text style={{ fontSize: 32, fontWeight: 'bold' }}>Daily Check-In</Text>
    <TouchableOpacity onPress={() => { setDone(true); Alert.alert('Great', "We'll let your caregiver know you're safe."); }} style={{ backgroundColor: '#1B5E20', padding: 18, marginTop: 12 }}>
      <Text style={{ color: '#fff', fontSize: 24 }}>I'm Safe</Text>
    </TouchableOpacity>
    {!done && <TouchableOpacity onPress={() => Linking.openURL('sms:?body=I missed check-in, please check on me.')} style={{ backgroundColor: '#B00020', padding: 18, marginTop: 12 }}><Text style={{ color: '#fff', fontSize: 24 }}>Missed check-in alert</Text></TouchableOpacity>}
  </View>;
};
