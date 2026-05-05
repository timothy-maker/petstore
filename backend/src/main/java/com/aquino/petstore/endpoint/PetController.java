package com.aquino.petstore.endpoint;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.aquino.petstore.model.Pet;
import com.aquino.petstore.model.PetType;
import com.aquino.petstore.service.PetService;

@RestController
@RequestMapping("/Aquino/api/v1")
public class PetController {

    private final PetService petService;

    public PetController(PetService petService) {
        this.petService = petService;
    }

    @GetMapping("/pets")
    public ResponseEntity<?> listPets(@RequestParam(required = false) String type) {
        Optional<PetType> petType;
        try {
            petType = Optional.ofNullable(type).map(PetType::fromValue);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        }
        List<Pet> pets = petService.listPets(petType);
        return ResponseEntity.ok(Map.of("pets", pets));
    }

    @GetMapping("/pets/{id}")
    public ResponseEntity<?> getPet(@PathVariable Long id) {
        return petService.findPetById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Pet not found")));
    }

    @GetMapping("/pet-types")
    public ResponseEntity<?> getPetTypes() {
        List<Map<String, String>> types = List.of(PetType.values()).stream()
                .map(type -> Map.of("type", type.name().toLowerCase(), "displayName", type.displayName()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(Map.of("types", types));
    }
}
