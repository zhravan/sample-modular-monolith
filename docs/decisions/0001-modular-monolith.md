# ADR 0001: Start as a modular monolith

- Status: Accepted
- Decision: One deployable Node.js application, one PostgreSQL database, business modules with explicit public contracts.
- Why: Keep deployment and local communication simple while enforcing business ownership in code.
- Revisit when: Independent scaling, deployment, isolation, or team ownership needs are demonstrated by evidence.
- Not implied: This is not a commitment to never use microservices.
