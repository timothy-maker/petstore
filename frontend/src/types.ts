export type PetType = 'dog' | 'cat' | 'bird' | 'reptile' | 'fish';

export interface Pet {
  id: number;
  type: PetType;
  name: string;
  breed: string;
  age: string;
  size: string;
  temperament: string;
  description: string;
  availability: string;
  imageUrl?: string;
}

export interface PetTypeOption {
  type: PetType;
  displayName: string;
}
