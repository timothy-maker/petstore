package com.aquino.petstore.model;

public enum PetType {
    DOG("Dogs"),
    CAT("Cats"),
    BIRD("Birds"),
    REPTILE("Reptiles"),
    FISH("Fishes");

    private final String displayName;

    PetType(String displayName) {
        this.displayName = displayName;
    }

    public String displayName() {
        return displayName;
    }

    public static PetType fromValue(String value) {
        if (value == null) {
            throw new IllegalArgumentException("Pet type cannot be null");
        }
        try {
            return PetType.valueOf(value.trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            for (PetType type : values()) {
                if (type.displayName.equalsIgnoreCase(value.trim())) {
                    return type;
                }
            }
            throw new IllegalArgumentException("Invalid pet type: " + value);
        }
    }
}
