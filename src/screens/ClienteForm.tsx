import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { Cliente } from '../types/Cliente';
import { createCliente, getCliente, updateCliente } from '../api/clienteApi';

type Props = NativeStackScreenProps<RootStackParamList, 'ClienteForm'>;

export default function ClienteForm({ navigation, route }: Props) {
  const clienteId = route.params?.clienteId;

  const [cliente, setCliente] = useState<Omit<Cliente, 'id'>>({
    nome: '',
    email: '',
    telefone: '',
    endereco: '',
    bairro: '',
    cidade: '',
    uf: '',
  });

  useEffect(() => {
    if (clienteId) {
      const carregar = async () => {
        try {
          const res = await getCliente(clienteId);
          if (!res) throw new Error('Cliente não encontrado');
          setCliente({
            nome: res.nome,
            email: res.email,
            telefone: res.telefone,
            endereco: res.endereco,
            bairro: res.bairro,
            cidade: res.cidade,
            uf: res.uf,
          });
        } catch (err) {
          console.error(err);
          Alert.alert('Erro', 'Não foi possível carregar o cliente');
        }
      };
      carregar();
    }
  }, [clienteId]);

  const handleSave = async () => {
    try {
      if (clienteId) {
        await updateCliente(clienteId, cliente);
      } else {
        await createCliente(cliente);
      }
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert('Erro', 'Não foi possível salvar o cliente');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput label="Nome" value={cliente.nome} onChangeText={t => setCliente({...cliente, nome: t})} />
      <TextInput label="Email" value={cliente.email} onChangeText={t => setCliente({...cliente, email: t})} />
      <TextInput label="Telefone" value={cliente.telefone} onChangeText={t => setCliente({...cliente, telefone: t})} />
      <TextInput label="Endereço" value={cliente.endereco} onChangeText={t => setCliente({...cliente, endereco: t})} />
      <TextInput label="Bairro" value={cliente.bairro} onChangeText={t => setCliente({...cliente, bairro: t})} />
      <TextInput label="Cidade" value={cliente.cidade} onChangeText={t => setCliente({...cliente, cidade: t})} />
      <TextInput label="UF" value={cliente.uf} onChangeText={t => setCliente({...cliente, uf: t})} />
      <Button mode="contained" onPress={handleSave} style={{ marginTop: 16 }}>
        Salvar
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
});