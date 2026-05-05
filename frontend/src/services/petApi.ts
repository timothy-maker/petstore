import axios from 'axios';
import type { Pet, PetType, PetTypeOption } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/Aquino/api/v1',
});

export async function fetchPets(type?: PetType): Promise<Pet[]> {
  const response = await api.get('/pets', {
    params: type ? { type } : undefined,
  });
  return (response.data.pets ?? response.data) as Pet[];
}

export async function fetchPet(id: string): Promise<Pet> {
  const response = await api.get<Pet>(`/pets/${id}`);
  return response.data as Pet;
}

export async function fetchPetTypes(): Promise<PetTypeOption[]> {
  const response = await api.get('/pet-types');
  return (response.data.types ?? response.data) as PetTypeOption[];
}
