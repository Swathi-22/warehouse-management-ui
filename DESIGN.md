# Design decisions

## Scope
The application implements a 5×5 warehouse. A1 is the transfer point; the other 24 cells are storage positions. Each storage position may hold at most one active pallet.

## Architecture
The React UI calls the Django REST API using Axios and JWT bearer tokens. The API is the source of truth. The map polls every three seconds, meeting the brief's five-second refresh target under normal network conditions.

## Roles
- Admin: all features, including account management.
- Auditor: read-only warehouse inspection and dashboard.
- Technician: warehouse inspection and pallet load/unload.
The API enforces these roles independently of frontend navigation.

## Pallet workflow
Load creates a pallet and LOAD movement inside one database transaction. A1 is recorded as source and the chosen storage position as destination. Unload records the movement from the storage position to A1, then marks the pallet UNLOADED and clears its active storage location. There is no separate transfer-point clearing operation.

## Integrity and validation
Pallet number and barcode are unique. Quantity must be positive. Destination must be a storage position and must be free. A conditional unique database constraint protects against two active pallets occupying the same location. Operations use atomic transactions; the constraint remains the final concurrency safeguard.

## Dashboard history
The seed command inserts seven reproducible synthetic daily snapshots. These are example historical samples, not reconstructed audit events. Current occupancy is calculated live from active pallet records. The chart shows occupied and free counts for each seeded date.

## Limitations and trade-offs
- The shuttle is a database-backed status record; no hardware integration or movement animation is implemented, as neither is required.
- The included starter uses SQLite. Hosted deployment must use a persistent relational database; do not rely on an ephemeral filesystem.
- The seed command requires the six evaluation credential variables and intentionally refuses to invent passwords.
- Refresh is polling rather than WebSockets.
