import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import AgendaCompletaScreen from '../screens/AgendaCompletaScreen';
import DoctorsScreen from '../screens/DoctorsScreen';
import PatientProfileScreen from '../screens/PatientProfileScreen';
import AgendamentoRapidoScreen from '../screens/AgendamentoRapidoScreen';

import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen
        name="AgendamentoRapido"
        component={AgendamentoRapidoScreen}
        options={{ presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
        tabBarIcon: ({ focused, color }) => {
          let iconName: 'home' | 'home-outline' | 'calendar' | 'calendar-outline' | 'medical' | 'people' | 'person' | 'person-outline';
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Calendar') iconName = focused ? 'calendar' : 'calendar-outline';
          else if (route.name === 'Doctors') iconName = 'medical';
          else if (route.name === 'Patients') iconName = 'people';
          else iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} options={{ tabBarLabel: 'HOME' }} />
      <Tab.Screen name="Calendar" component={AgendaCompletaScreen} options={{ tabBarLabel: 'CALENDAR' }} />
      <Tab.Screen name="Doctors" component={DoctorsScreen} options={{ tabBarLabel: 'DOCTORS' }} />
      <Tab.Screen name="Patients" component={PlaceholderScreen} options={{ tabBarLabel: 'PATIENTS' }} />
      <Tab.Screen name="Profile" component={PatientProfileScreen} options={{ tabBarLabel: 'PROFILE' }} />
    </Tab.Navigator>
  );
}

function PlaceholderScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: colors.text }}>Pacientes (em breve)</Text>
    </View>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={TabNavigator} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.backgroundCard,
    borderTopColor: colors.border,
    borderTopWidth: 1,
  },
});
