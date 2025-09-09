import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Title, Paragraph, IconButton } from 'react-native-paper';
import { Cliente } from '../types/Cliente';

type Props = {
  cliente: Cliente;
  onEdit: (id?: number) => void;
  onDelete: (id?: number) => void;
};

export default function ClienteCard({ cliente, onEdit, onDelete }: Props) {
  const handleDelete = () => {
    console.log('Clique no delete', cliente.id); // debug log
    onDelete && onDelete(cliente.id);
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Title>{cliente.nome}</Title>
        <Paragraph>{cliente.email} • {cliente.telefone}</Paragraph>
        <Paragraph>{cliente.endereco} — {cliente.bairro}</Paragraph>
        <Paragraph>{cliente.cidade} / {cliente.uf}</Paragraph>
      </Card.Content>
      <Card.Actions>
        <IconButton icon="pencil" onPress={() => onEdit(cliente.id)} />
        <IconButton icon="delete" onPress={handleDelete} />
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginVertical: 6, marginHorizontal: 12 },
});