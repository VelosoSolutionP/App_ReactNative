import React, { useCallback, useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, RefreshControl, Alert } from 'react-native';
import { FAB, ActivityIndicator, Text } from 'react-native-paper';
import ClienteCard from '../components/ClienteCard';
import { getClientes, deleteCliente } from '../api/clienteApi';
import { Cliente } from '../types/Cliente';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'ClienteList'>;

export default function ClienteList({ navigation }: Props) {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getClientes();
      setClientes(res || []);
    } catch (err) {
      console.error(err);
      Alert.alert('Erro', 'Não foi possível buscar clientes.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsub = navigation.addListener('focus', load);
    load();
    return unsub;
  }, [navigation, load]);

  const handleDelete = async (id?: number) => {
    if (!id) return;
    Alert.alert('Confirmar', 'Deseja excluir este cliente?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteCliente(id);
            setClientes(prev => prev.filter(c => c.id !== id));
          } catch (err) {
            console.error('Erro DELETE:', err);
            Alert.alert('Erro', 'Não foi possível excluir o cliente.');
          }
        },
      },
    ]);
  };

  if (loading) return (
    <View style={styles.center}><ActivityIndicator animating /></View>
  );

  return (
    <View style={styles.container}>
      {clientes.length === 0 && <Text style={styles.empty}>Nenhum cliente encontrado.</Text>}
      <FlatList
        data={clientes}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <ClienteCard
            cliente={item}
            onEdit={id => navigation.navigate('ClienteForm', { clienteId: id })}
            onDelete={handleDelete}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={async () => { setRefreshing(true); await load(); setRefreshing(false); }}
          />
        }
      />
      <FAB style={styles.fab} icon="plus" onPress={() => navigation.navigate('ClienteForm')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  fab: { position: 'absolute', right: 16, bottom: 16 },
  empty: { textAlign: 'center', marginTop: 16 },
});