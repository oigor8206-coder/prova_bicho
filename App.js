import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';

import Cadastro from './Cadastro';

const Stack = createNativeStackNavigator();

export default function App() {
  const [animais, setAnimais] = useState([
    { id: '1', nome: 'Rex', especie: 'Cão', idade: '2', sexo: 'Macho' },
    { id: '2', nome: 'Mia', especie: 'Gato', idade: '1', sexo: 'Fêmea' },
    { id: '3', nome: 'Pé de Pano', especie: 'Cavalo', idade: '5', sexo: 'Macho' },
  ]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Cadastro">
        <Stack.Screen name="Cadastro">
          {(props) => <Cadastro {...props} animais={animais} setAnimais={setAnimais} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
