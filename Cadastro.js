import { Text, View, Button, TextInput, StyleSheet, Alert, FlatList } from 'react-native';
import { useState } from 'react';

export default function Cadastro({ animais, setAnimais }) {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [sexo, setSexo] = useState('');
  const [especie, setEspecie] = useState('');

  function salvarAnimal() {
    if (!nome || !idade || !sexo || !especie) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    const novoAnimal = {
      id: Math.random().toString(),
      nome,
      idade,
      sexo,
      especie,
    };

    if (parseInt(idade) > 10) {
      Alert.alert("Atenção", "Animal idoso!");
    }

    setAnimais([...animais, novoAnimal]);
    Alert.alert("Sucesso", "Animal cadastrado!");

    setNome(''); setIdade(''); setSexo(''); setEspecie('');
  }

  function removerAnimal(id) {
    const novosAnimais = animais.filter(a => a.id !== id);
    setAnimais(novosAnimais);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Animais</Text>

      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput placeholder="Espécie" value={especie} onChangeText={setEspecie} style={styles.input} />
      <TextInput placeholder="Idade" value={idade} onChangeText={setIdade} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Sexo" value={sexo} onChangeText={setSexo} style={styles.input} />

      <Button title='Salvar' onPress={salvarAnimal} />

      <Text style={styles.subtitulo}>Animais cadastrados:</Text>
      <FlatList
        data={animais}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.nome} - {item.especie} - {item.idade} anos - {item.sexo}</Text>
            {parseInt(item.idade) > 10 && <Text style={styles.idoso}>Animal idoso</Text>}
            <Button title="Excluir" color="red" onPress={() => removerAnimal(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#0077cc' },
  subtitulo: { fontSize: 18, marginTop: 20, marginBottom: 10, fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#ccc', backgroundColor: '#fff', padding: 12, marginBottom: 15, borderRadius: 8 },
  item: { marginBottom: 10, padding: 10, borderWidth: 1, borderRadius: 5, backgroundColor: '#fff' },
  idoso: { color: 'red', fontWeight: 'bold' }
});
