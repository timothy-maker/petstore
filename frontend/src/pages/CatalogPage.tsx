import { useEffect, useMemo, useState } from 'react';
import { Grid, Typography, CircularProgress, Alert, Button } from '@mui/material';
import { fetchPetTypes, fetchPets } from '../services/petApi';
import type { Pet, PetType, PetTypeOption } from '../types';
import PetCard from '../components/PetCard';
import PetTypeFilter from '../components/PetTypeFilter';

export default function CatalogPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [types, setTypes] = useState<PetTypeOption[]>([]);
  const [selectedType, setSelectedType] = useState<PetType | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([fetchPetTypes(), fetchPets(selectedType)])
      .then(([typeOptions, currentPets]) => {
        if (!active) return;
        setTypes(typeOptions);
        setPets(currentPets);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.response?.data?.error || err.message || 'Unable to load pets.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedType]);

  const groupedPets = useMemo(() => {
    if (!pets) return {};
    return pets.reduce<Record<string, Pet[]>>((acc, pet) => {
      acc[pet.type] = acc[pet.type] || [];
      acc[pet.type].push(pet);
      return acc;
    }, {});
  }, [pets]);

  return (
    <div>
      <Typography variant="h4" className="mb-4">
        Browse Pets
      </Typography>
      <PetTypeFilter types={types} selectedType={selectedType} onChange={setSelectedType} />

      {loading && (
        <div className="flex justify-center py-10">
          <CircularProgress />
        </div>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && pets.length === 0 && (
        <div className="space-y-4">
          <Alert severity="info">No pets found for the selected filter.</Alert>
          <Button variant="contained" onClick={() => setSelectedType(undefined)}>
            Reset filters
          </Button>
        </div>
      )}

      {!loading && !error && pets.length > 0 && (
        <div className="space-y-8">
          {Object.keys(groupedPets).map((category) => (
            <div key={category}>
              <Typography variant="h5" className="capitalize mb-4">
                {types.find((type) => type.type === category)?.displayName || category}
              </Typography>
              <Grid container spacing={3}>
                {groupedPets[category].map((pet) => (
                  <Grid item key={pet.id} xs={12} sm={6} md={4}>
                    <PetCard pet={pet} />
                  </Grid>
                ))}
              </Grid>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
