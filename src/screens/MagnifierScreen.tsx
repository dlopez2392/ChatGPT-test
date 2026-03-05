import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export const MagnifierScreen = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [zoom, setZoom] = useState(0);
  if (!permission?.granted) {
    return <View style={{ flex: 1, justifyContent: 'center', padding: 16 }}><TouchableOpacity onPress={requestPermission}><Text style={{ fontSize: 24 }}>Enable camera</Text></TouchableOpacity></View>;
  }

  return <View style={{ flex: 1 }}>
    <CameraView style={{ flex: 1 }} zoom={zoom} />
    <TouchableOpacity onPress={() => setZoom((z) => Math.min(0.9, z + 0.1))} style={{ position: 'absolute', bottom: 24, left: 24, backgroundColor: '#000', padding: 12 }}><Text style={{ color: '#fff', fontSize: 24 }}>Zoom +</Text></TouchableOpacity>
  </View>;
};
