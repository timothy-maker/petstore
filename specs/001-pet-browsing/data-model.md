# Data Model: Pet Browsing Only

## Core Entities

### Pet
Represents a single animal listing in the catalog.

- `id` (UUID or long): Unique identifier for the pet listing.
- `name` (string): Pet name or listing title.
- `type` (string / enum): Category of the pet, one of `dog`, `cat`, `bird`, `reptile`, `fish`.
- `breed` (string): Breed or species description.
- `age` (string): Age information, for example "2 years" or "juvenile".
- `size` (string): Size descriptor such as "small", "medium", or "large".
- `temperament` (string): Brief temperament summary.
- `description` (string): Full description for the listing.
- `availability` (string): Availability state such as `available`, `pending`, or `unavailable`.
- `imageUrl` (string): Optional URL for a pet image.
- `createdAt` (timestamp): Listing creation timestamp.
- `updatedAt` (timestamp): Last update timestamp.

### Pet Type
Represents the category used for filtering and browsing.

- `type` (string / enum): One of `dog`, `cat`, `bird`, `reptile`, `fish`.
- `displayName` (string): Friendly label for the type.
- `description` (string): Optional summary or category guidance.

## Relationships

- A `Pet` has exactly one `Pet Type` value.
- `Pet Type` is used as a filter key for browsing and catalog grouping.

## Validation Rules

- `name`, `type`, `breed`, `description`, and `availability` are required for catalog display.
- `type` MUST be one of the supported categories.
- `description` must be present for the pet detail page.
- `availability` should use a small set of canonical values to keep UI messaging consistent.

## Derived Concepts

### Pet Catalog View
A read-only view of the current collection of `Pet` listings filtered by `type`.

- `catalog` contains zero or more `Pet` items.
- Filtering is performed by `type` query parameter.
- The frontend may derive category groups from the `type` field.
