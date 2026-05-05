import { useState } from 'react';
import { Card, CardContent, CardMedia, Typography, Chip, Stack, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import type { Pet } from '../types';
import defaultPetImage from '../assets/default-pet.svg';

interface PetCardProps {
  pet: Pet;
}

export default function PetCard({ pet }: PetCardProps) {
  const [imageSrc, setImageSrc] = useState(pet.imageUrl || defaultPetImage);

  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow duration-200">
      <CardMedia
        component="img"
        height="220"
        image={imageSrc}
        alt={pet.name}
        onError={() => setImageSrc(defaultPetImage)}
      />
      <CardContent>
        <Stack spacing={1}>
          <div className="flex items-center justify-between gap-2">
            <Typography variant="h6">{pet.name}</Typography>
            <Chip label={pet.availability} color={pet.availability === 'available' ? 'success' : 'default'} size="small" />
          </div>
          <Typography variant="body2" color="text.secondary">
            {pet.breed} • {pet.age} • {pet.size}
          </Typography>
          <Typography variant="body2" className="overflow-hidden text-ellipsis" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
            {pet.description}
          </Typography>
          <Button component={Link} to={`/pet/${pet.id}`} variant="outlined" size="small" className="mt-2">
            View details
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
