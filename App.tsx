import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ClienteList from './src/screens/ClientesList';
import ClienteForm from './src/screens/ClienteForm';
import { Provider as PaperProvider } from 'react-native-paper';
import { Cliente } from './src/types/Cliente';

export type RootStackParamList = {
  ClienteList: undefined;
  ClienteForm: { clienteId?: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="ClienteList">
          <Stack.Screen name="ClienteList" component={ClienteList} options={{ title: 'Clientes' }} />
          <Stack.Screen name="ClienteForm" component={ClienteForm} options={{ title: 'Cliente' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}