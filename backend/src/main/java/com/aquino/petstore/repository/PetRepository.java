package com.aquino.petstore.repository;

import com.aquino.petstore.model.Pet;
import com.aquino.petstore.model.PetType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PetRepository extends JpaRepository<Pet, Long> {
    List<Pet> findAllByType(PetType type);
}
