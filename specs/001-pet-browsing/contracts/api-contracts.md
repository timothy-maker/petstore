# API Contracts: Pet Browsing Only

## GET /Aquino/api/v1/pets

Returns the list of pet listings, optionally filtered by type.

### Request

- Query parameters:
  - `type` (optional): one of `dog`, `cat`, `bird`, `reptile`, `fish`

### Response

- `200 OK`
- JSON body:

```json
{
  "pets": [
    {
      "id": "123",
      "name": "Buddy",
      "type": "dog",
      "breed": "Labrador",
      "age": "2 years",
      "size": "medium",
      "temperament": "friendly",
      "description": "A playful Labrador who loves outdoor walks.",
      "availability": "available",
      "imageUrl": "https://..."
    }
  ]
}
```

## GET /Aquino/api/v1/pets/{id}

Returns detailed information for a specific pet.

### Request

- Path parameter:
  - `id` (required): pet identifier

### Response

- `200 OK`
- JSON body:

```json
{
  "id": "123",
  "name": "Buddy",
  "type": "dog",
  "breed": "Labrador",
  "age": "2 years",
  "size": "medium",
  "temperament": "friendly",
  "description": "A playful Labrador who loves outdoor walks.",
  "availability": "available",
  "imageUrl": "https://..."
}
```

## GET /Aquino/api/v1/pet-types

Returns the supported pet categories for filter UI.

### Response

- `200 OK`
- JSON body:

```json
{
  "types": [
    { "type": "dog", "displayName": "Dogs" },
    { "type": "cat", "displayName": "Cats" },
    { "type": "bird", "displayName": "Birds" },
    { "type": "reptile", "displayName": "Reptiles" },
    { "type": "fish", "displayName": "Fishes" }
  ]
}
```

## Error Handling

- `404 Not Found` when a requested pet ID does not exist.
- `400 Bad Request` when a filter type is invalid.
- Error responses should include a JSON body with an `error` message.

## Contract Notes

- All responses use JSON.
- The frontend relies on a stable schema for `pets` and `pet-types` to render the catalog and filters.
- No write operations are required for this browsing-only phase.
