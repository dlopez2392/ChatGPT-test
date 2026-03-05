import React, { useEffect, useState } from 'react';
import { Linking, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { contactRepo } from '../db/database';
import { HelpTooltip } from '../components/HelpTooltip';

export const ContactsScreen = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [contacts, setContacts] = useState(contactRepo.all());
  const refresh = () => setContacts(contactRepo.all());
  useEffect(refresh, []);

  const templates = {
    missed: 'I missed my medicine dose. Please check on me.',
    safe: "I'm safe today.",
    help: 'I need help now.',
    doctor: 'I have a medical question for my next visit.'
  };

  return <ScrollView style={{ flex: 1, padding: 16 }}>
    <Text style={{ fontSize: 32, fontWeight: 'bold' }}>Contacts</Text>
    <HelpTooltip text="Use one-tap Call or SMS with ready messages." />
    <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ borderWidth: 2, fontSize: 22, padding: 10, marginVertical: 4 }} />
    <TextInput placeholder="Phone" value={phone} onChangeText={setPhone} style={{ borderWidth: 2, fontSize: 22, padding: 10, marginVertical: 4 }} />
    <TouchableOpacity onPress={() => { contactRepo.add({ name, relationship: 'Family', phone, preferredMethod: 'call' }); setName(''); setPhone(''); refresh(); }} style={{ backgroundColor: '#003CFF', padding: 12 }}><Text style={{ color: '#fff', fontSize: 22 }}>Add contact</Text></TouchableOpacity>
    {contacts.map((c, i) => <View key={i} style={{ borderWidth: 1, marginTop: 10, padding: 10 }}><Text style={{ fontSize: 22 }}>{c.name}</Text>
      <TouchableOpacity onPress={() => Linking.openURL(`tel:${c.phone}`)}><Text style={{ fontSize: 20 }}>Call</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => Linking.openURL(`sms:${c.phone}?body=${encodeURIComponent(templates.help)}`)}><Text style={{ fontSize: 20 }}>SMS: Need help</Text></TouchableOpacity>
    </View>)}
  </ScrollView>;
};
