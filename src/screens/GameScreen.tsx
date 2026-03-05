import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const base = ['🍎', '🍌', '🍎', '🍌'];

export const GameScreen = () => {
  const [cards] = useState(base.sort(() => Math.random() - 0.5));
  const [open, setOpen] = useState<number[]>([]);
  return <View style={{ flex: 1, padding: 16 }}>
    <Text style={{ fontSize: 30, fontWeight: 'bold' }}>Match Game</Text>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {cards.map((c, i) => <TouchableOpacity key={i} onPress={() => setOpen([...open, i])} style={{ width: '48%', margin: '1%', padding: 24, backgroundColor: '#ddd' }}><Text style={{ fontSize: 36, textAlign: 'center' }}>{open.includes(i) ? c : '?'}</Text></TouchableOpacity>)}
    </View>
  </View>;
};
