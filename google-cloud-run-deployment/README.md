# Google Cloud Run deployment (demo)

Demonstrates how to integrate BridgedAI deployment registration after a Cloud Run deploy.

## Setup

Wire your Cloud Run deploy workflow to call `bridgedai-devsecops/register-deployment-action` with production `api-url` and OIDC-derived `access-token`.

## Safe vs blocked

Use `deployment-guard-action` before traffic shift to ensure the digest matches policy-approved artifacts.

