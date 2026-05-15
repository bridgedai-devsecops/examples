# Python service release (demo)

Demonstrates the same BridgedAI evidence + policy gate pattern for a containerized Python API.

## Setup

1. Put this folder in a GitHub repository.
2. Configure BridgedAI variables.
3. Run `.github/workflows/bridgedai-demo.yml`.

## Expected outputs

See the root `examples/README.md`.

## Safe vs blocked

- **Safe**: `evaluate-policy-action` returns `ALLOW` in your environment.
- **Blocked**: `policy` containing `:BLOCK` in mock mode, or production policy engine returns `BLOCK`.
