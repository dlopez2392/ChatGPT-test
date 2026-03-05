import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { initDb } from './db/database';
import { HomeScreen } from './screens/HomeScreen';
import { MedsScreen } from './screens/MedsScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { HelpScreen } from './screens/HelpScreen';
import { ContactsScreen } from './screens/ContactsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { VitalsScreen } from './screens/VitalsScreen';
import { MagnifierScreen } from './screens/MagnifierScreen';
import { GameScreen } from './screens/GameScreen';
import { CheckInScreen } from './screens/CheckInScreen';
import { SosButton } from './components/SosButton';
import { setupNotifications } from './services/notifications';

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    initDb();
    setupNotifications();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerTitleStyle: { fontSize: 26 } }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Meds" component={MedsScreen} />
        <Stack.Screen name="Calendar" component={CalendarScreen} />
        <Stack.Screen name="Help" component={HelpScreen} />
        <Stack.Screen name="Contacts" component={ContactsScreen} />
        <Stack.Screen name="Vitals" component={VitalsScreen} />
        <Stack.Screen name="Magnifier" component={MagnifierScreen} />
        <Stack.Screen name="Game" component={GameScreen} />
        <Stack.Screen name="CheckIn" component={CheckInScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
      <SosButton />
    </NavigationContainer>
  );
}
