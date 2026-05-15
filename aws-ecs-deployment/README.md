# AWS ECS deployment (demo)

Demonstrates BridgedAI integration for ECS task definition updates and service rollouts.

## Setup

Add `register-deployment-action` after a successful ECS deploy with digest metadata from your pushed image.

## Safe vs blocked

Compare the deployed task definition image digest against BridgedAI-approved digests using `deployment-guard-action`.
