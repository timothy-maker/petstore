import { Button, ButtonGroup, Typography } from '@mui/material';
import type { PetType, PetTypeOption } from '../types';

interface PetTypeFilterProps {
  types: PetTypeOption[];
  selectedType?: PetType;
  onChange: (type?: PetType) => void;
}

export default function PetTypeFilter({ types, selectedType, onChange }: PetTypeFilterProps) {
  return (
    <div className="mb-6">
      <Typography variant="h6" className="mb-3">
        Browse by type
      </Typography>
      <ButtonGroup variant="outlined" aria-label="pet type filter">
        <Button onClick={() => onChange(undefined)} color={!selectedType ? 'primary' : 'inherit'}>
          All
        </Button>
        {types.map((type) => (
          <Button
            key={type.type}
            onClick={() => onChange(type.type)}
            color={selectedType === type.type ? 'primary' : 'inherit'}
          >
            {type.displayName}
          </Button>
        ))}
      </ButtonGroup>
    </div>
  );
}
