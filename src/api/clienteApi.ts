import { Cliente } from '../types/Cliente';

const HOST = 'http://localhost:3000'; // importante para React Native Web

export const getClientes = async (): Promise<Cliente[]> => {
  const res = await fetch(`${HOST}/clientes`);
  if (!res.ok) throw new Error(`Erro GET ${res.status}`);
  return res.json();
};

export const getCliente = async (id: number): Promise<Cliente> => {
  const res = await fetch(`${HOST}/clientes/${id}`);
  if (!res.ok) throw new Error(`Erro GET ${res.status}`);
  return res.json();
};

export const createCliente = async (cliente: Omit<Cliente, 'id'>) => {
  const res = await fetch(`${HOST}/clientes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente),
  });
  if (!res.ok) throw new Error(`Erro POST ${res.status}`);
  return res.json();
};

export const updateCliente = async (id: number, cliente: Omit<Cliente, 'id'>) => {
  const res = await fetch(`${HOST}/clientes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cliente),
  });
  if (!res.ok) throw new Error(`Erro PUT ${res.status}`);
  return res.json();
};

export const deleteCliente = async (id: number) => {
  console.log('Chamando DELETE para id=', id);
  const res = await fetch(`${HOST}/clientes/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) {
    console.error('Erro DELETE:', res.status);
    throw new Error(`Erro DELETE ${res.status}`);
  }
  return res.json();
};