# Architecture Decision Record: Orbit modular monolith

## Context
Orbit is a multi-tenant workspace SaaS. We want independent business capabilities without the operational and distributed-systems cost of microservices.

## Decision
Run one Node.js application and use one PostgreSQL database initially. Organize code by business capability. Each module owns its domain, use cases, persistence adapter, and public contract.

## Rules
1. A module's internals are private to that module.
2. Cross-module calls use exported public contracts.
3. A module never imports another module's persistence adapter or database model.
4. Shared code is limited to technical primitives; business rules stay with their owning module.
5. The composition root wires implementations together.
6. Database transactions are explicit. Cross-module workflows must not silently reach into another module's repository.
7. Events are introduced for decoupled side effects, not as a default replacement for simple synchronous calls.

## Initial deployment
One process, one deployable artifact, one PostgreSQL database. Separate schemas are not required initially; ownership is enforced in code and architecture tests.

## Trade-offs
This keeps local calls and transactions simple, but requires discipline around module boundaries. If a module is extracted later, its public contract becomes the starting point for a network boundary. Extraction is not automatic: data ownership, consistency, identity, and operational concerns must also be redesigned.

## Consequences
We accept a little more upfront structure to prevent uncontrolled coupling. We defer CQRS, event sourcing, microservices, and distributed transactions until a concrete requirement justifies them.
