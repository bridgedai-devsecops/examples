# NestJS-style container release (demo)

This example demonstrates a **container build + digest capture + BridgedAI gate** workflow shape.

> Note: The runtime app is intentionally a tiny Express server to keep the sample self-contained. A real NestJS service uses the same Dockerfile + GitHub Actions composition (build/push, SBOM, policy gate).

## Setup

1. Copy this folder into a GitHub repository.
2. Configure organization/repository variables for BridgedAI (`BRIDGEDAI_API_URL`, `BRIDGEDAI_TENANT`, `BRIDGEDAI_OIDC_AUDIENCE`).
3. Run the workflow.

## Expected BridgedAI outputs (mock)

When workflows use `mode: mock`, you should see synthetic IDs and digests in logs and summaries.

## Safe vs blocked scenarios

- **Safe**: policy evaluation returns `ALLOW` with score above your minimum.
- **Blocked**: policy evaluation returns `BLOCK` and `release-gate-action` is configured in `enforce`.
