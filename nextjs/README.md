# Next.js App Router + FlowAPI Signed Webhooks

Drop-in TypeScript Route Handlers for calling [FlowAPI](https://useflowapi.com/) from a Next.js App Router backend without exposing your API key to the browser.

## Files

- `app/api/flowapi/generate/route.ts` — Server proxy for `POST /v1/quotes` (`quoteOnly: true`) and `POST /v1/generations` with a deterministic `Idempotency-Key` derived from your `orderId`.
- `app/api/flowapi/webhook/route.ts` — Signed webhook receiver verifying `FlowAPI-Webhook-Signature` (`v1=base64(HMAC-SHA256(secret, timestamp + "." + id + "." + rawBody))`) with a 300-second replay window and constant-time comparison (`timingSafeEqual`).

## Environment variables

```bash
FLOWAPI_KEY="flw_test_..."          # Start with a $0 test key; switch to flw_live_... in production
FLOWAPI_WEBHOOK_SECRET="whsec_..."  # Found on https://useflowapi.com/console/apikeys
FLOWAPI_WEBHOOK_URL="https://your-app.example.com/api/flowapi/webhook"
```

## Verify at $0 with a test key

FlowAPI test keys (`flw_test_...`) trigger real `job.succeeded` webhook deliveries signed with your account webhook secret, so you can verify your signature check end-to-end without spending balance:

```bash
# 1. Pre-flight quote ($0)
curl -sS -X POST http://localhost:3000/api/flowapi/generate \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "demo-001",
    "model": "bytedance/seedance-2.5",
    "prompt": "Slow tracking shot across a sunlit ceramic studio table",
    "parameters": { "resolution": "480p", "duration": 5 },
    "quoteOnly": true
  }'

# 2. Submit job (idempotent on orderId)
curl -sS -X POST http://localhost:3000/api/flowapi/generate \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "demo-001",
    "model": "bytedance/seedance-2.5",
    "prompt": "Slow tracking shot across a sunlit ceramic studio table",
    "parameters": { "resolution": "480p", "duration": 5 }
  }'
```

Full webhook reference: [https://useflowapi.com/docs/webhooks](https://useflowapi.com/docs/webhooks)
