# BridgedAI public examples

This repository contains **copy/paste friendly** examples for common release and deployment topologies.

Each example includes:

- A small sample application
- A `Dockerfile` (where relevant)
- A GitHub Actions workflow demonstrating BridgedAI actions (often in explicit `mode: mock` for portability)
- A `README.md` with setup steps and expected outcomes

## Examples

- `nestjs-container-release/`
- `node-api-release/`
- `python-service-release/`
- `kubernetes-deployment-guard/`
- `google-cloud-run-deployment/`
- `aws-ecs-deployment/`
- `azure-container-apps-deployment/`

## Important

Mock modes are **explicit** and intended for demos/tests. Production usage requires a live BridgedAI API and correct OIDC trust configuration.
