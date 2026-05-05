package com.aquino.petstore.service;

import com.aquino.petstore.model.Pet;
import com.aquino.petstore.model.PetType;
import com.aquino.petstore.repository.PetRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PetService {

    private final PetRepository petRepository;

    public PetService(PetRepository petRepository) {
        this.petRepository = petRepository;
    }

    public List<Pet> listPets(Optional<PetType> type) {
        return type.map(petRepository::findAllByType).orElseGet(petRepository::findAll);
    }

    public Optional<Pet> findPetById(Long id) {
        return petRepository.findById(id);
    }
}
