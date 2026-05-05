const express = require('express');
const app = express();
const port = 8080;

app.use(express.json());

const petTypes = [
  { type: 'dog', displayName: 'Dog' },
  { type: 'cat', displayName: 'Cat' },
  { type: 'bird', displayName: 'Bird' },
  { type: 'reptile', displayName: 'Reptile' },
  { type: 'fish', displayName: 'Fish' }
];

const pets = [
  { id: 1, type: 'dog', name: 'Buddy', breed: 'Labrador Retriever', age: '2 years', size: 'medium', temperament: 'friendly', description: 'A playful Labrador who loves outdoor walks.', availability: 'available', imageUrl: 'https://images.unsplash.com/photo-1558788353-f76d92427f16' },
  { id: 2, type: 'cat', name: 'Luna', breed: 'Siamese', age: '1 year', size: 'small', temperament: 'affectionate', description: 'A curious Siamese cat who enjoys quiet naps and window views.', availability: 'available', imageUrl: 'https://images.unsplash.com/photo-1518791841217-8f162f92427f16' },
  { id: 3, type: 'bird', name: 'Kiwi', breed: 'Cockatiel', age: '8 months', size: 'small', temperament: 'gentle', description: 'A chatty cockatiel with a gentle temperament and bright feathers.', availability: 'available', imageUrl: 'https://images.unsplash.com/photo-1515287301955-16fad1c31845' },
  { id: 4, type: 'reptile', name: 'Slinky', breed: 'Bearded Dragon', age: '3 years', size: 'medium', temperament: 'calm', description: 'A calm beardie who enjoys basking under a warm lamp.', availability: 'available', imageUrl: 'https://placehold.co/800x450?text=Bearded+Dragon&bg=8ebd7d&fg=ffffff' },
  { id: 5, type: 'fish', name: 'Bubbles', breed: 'Betta', age: '6 months', size: 'small', temperament: 'peaceful', description: 'A vibrant betta fish with peaceful swimming patterns.', availability: 'available', imageUrl: 'https://placehold.co/800x450?text=Betta+Fish&bg=4da6ff&fg=ffffff' }
];

app.get('/Aquino/api/v1/pet-types', (req, res) => {
  res.json({ types: petTypes });
});

app.get('/Aquino/api/v1/pets', (req, res) => {
  const type = (req.query.type || '').toString().toLowerCase();
  if (type) {
    const filtered = pets.filter((p) => p.type === type);
    res.json({ pets: filtered });
  } else {
    res.json({ pets });
  }
});

app.listen(port, () => {
  console.log(`Mock backend listening on port ${port}`);
});