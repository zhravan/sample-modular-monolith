# Orbit — Modular Monolith Learning Project

A hands-on, enterprise-style modular monolith built with TypeScript. This repository is also a guided Socratic learning journey: each milestone introduces one architectural concept, asks a design question, and then implements the decision.

## Product

Orbit is a multi-tenant workspace platform. Organizations manage members, projects, tasks, subscriptions, notifications, and audit history.

## Architecture goals

- One deployable application and one primary PostgreSQL database.
- Business capabilities organized into modules with explicit public contracts.
- Each module owns its domain model, application use cases, and persistence concerns.
- Cross-module collaboration through contracts, not direct access to another module's internals.
- Dependency direction and module boundaries verified by tests/tooling as the project grows.
- Pragmatic architecture: introduce abstractions when they solve a demonstrated problem.

## Learning roadmap

| Milestone | Concepts | Outcome |
|---|---|---|
| 0. Foundations | Product scope, architecture constraints, runtime and tooling | A runnable TypeScript foundation |
| 1. Boundaries | Modular monolith, module ownership, public contracts | First module boundary |
| 2. Domain modeling | Entities, value objects, invariants, aggregates | A meaningful domain model |
| 3. Use cases | Application services, commands, queries | Task creation flow |
| 4. Persistence | Repository contracts, adapters, transactions | PostgreSQL persistence |
| 5. Cross-module collaboration | Ports, dependency inversion, authorization | Task-to-Project/Organization checks |
| 6. Integration events | Domain events, outbox, async handlers | Reliable notifications |
| 7. API edge | Fastify, validation, error mapping, OpenAPI | Production-minded HTTP API |
| 8. Quality | Unit, integration, architecture and contract tests | Enforced boundaries |
| 9. Operations | Logging, tracing, health, configuration, migrations | Operable service |
| 10. Delivery | Docker, CI, deployment and scaling | Repeatable delivery |

We will complete these incrementally. The roadmap is not a mandate to implement every enterprise pattern upfront.

## Initial technology choices

- TypeScript + Node.js
- Fastify for HTTP
- PostgreSQL for persistence
- Prisma as the database adapter
- Zod for runtime input validation
- Vitest for tests
- Pino for structured logging

Versions will be pinned in the package manifest and revisited as needed.

## First architectural rule

A module owns its internals. Other modules depend on its explicitly published contract. They must not import its internal files or query its tables directly.

This does not mean every cross-module interaction needs an interface or event. We will choose the simplest mechanism that preserves ownership and explain the trade-off each time.

## How to learn with this repository

For each lesson:
1. Understand one concept and the problem it addresses.
2. Answer a design question in your own words.
3. Review trade-offs and alternatives.
4. Implement one small change.
5. Review what changed and why before moving on.

See the conversation for the current lesson and next Socratic checkpoint.
