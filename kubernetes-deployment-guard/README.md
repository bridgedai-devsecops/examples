# Kubernetes deployment guard (demo)

This example includes a sample `k8s/deployment.yaml` and a workflow that demonstrates digest pinning and `bridgedai-devsecops/deployment-guard-action`.

## Setup

1. Replace image references with your registry + digest-pinned tags.
2. Run the workflow on `workflow_dispatch`.

## Safe scenario

Deployed manifest digest matches the approved digest.

## Blocked scenario

Digest mismatch triggers `deployment-guard-action` in `enforce`.

