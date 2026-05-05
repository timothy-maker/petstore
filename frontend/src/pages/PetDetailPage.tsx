import { useEffect, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { fetchPet } from '../services/petApi';
import { Typography, CircularProgress, Alert, Button, Paper, Stack, Chip } from '@mui/material';
import type { Pet } from '../types';

export default function PetDetailPage() {
  const { id } = useParams();
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError('Missing pet identifier.');
      setLoading(false);
      return;
    }

    setLoading(true);
    fetchPet(id)
      .then((result) => setPet(result))
      .catch((err) => setError(err?.response?.data?.error || err.message || 'Unable to load pet details.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!pet) {
    return <Alert severity="info">Pet details are not available.</Alert>;
  }

  return (
    <Paper className="p-6 shadow-sm">
      <Stack spacing={3}>
        <Typography variant="h4">{pet.name}</Typography>
        <div className="flex flex-wrap items-center gap-3">
          <Chip label={pet.type} color="primary" />
          <Chip label={pet.availability} color={pet.availability === 'available' ? 'success' : 'default'} />
        </div>
        {pet.imageUrl && <img src={pet.imageUrl} alt={pet.name} className="w-full rounded-lg object-cover max-h-96" />}
        <Typography variant="body1" className="whitespace-pre-line">
          {pet.description}
        </Typography>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Typography variant="subtitle2" className="text-slate-500">
              Breed
            </Typography>
            <Typography>{pet.breed}</Typography>
          </div>
          <div>
            <Typography variant="subtitle2" className="text-slate-500">
              Age
            </Typography>
            <Typography>{pet.age}</Typography>
          </div>
          <div>
            <Typography variant="subtitle2" className="text-slate-500">
              Size
            </Typography>
            <Typography>{pet.size}</Typography>
          </div>
          <div>
            <Typography variant="subtitle2" className="text-slate-500">
              Temperament
            </Typography>
            <Typography>{pet.temperament}</Typography>
          </div>
        </div>
        <Button component={RouterLink} to="/" variant="contained">
          Back to catalog
        </Button>
      </Stack>
    </Paper>
  );
}
