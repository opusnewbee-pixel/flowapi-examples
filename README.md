# FlowAPI Examples (useflowapi.com)

Minimal **cURL**, **Node.js**, **Next.js (TypeScript)**, and **Python** examples for calling all **26 image and video generation models** (10 image, 16 video across 9 vendors, 30 flat specs) on [FlowAPI (useflowapi.com)](https://useflowapi.com/) with one API key and one async job format.

- **Website & Pricing:** [https://useflowapi.com/](https://useflowapi.com/) · [Full Pricing](https://useflowapi.com/pricing) · [Model Catalog](https://useflowapi.com/models)
- **Guides:** [Seedance API](https://useflowapi.com/seedance-api) · [AI Video Generation API](https://useflowapi.com/ai-video-api) · [Nano Banana API](https://useflowapi.com/nano-banana-api) · [Remote MCP Server](https://useflowapi.com/mcp) · [Aggregator vs Direct Accounts](https://useflowapi.com/blog/aggregator-api-vs-direct-vendor-accounts)
- **Billing guarantee:** Flat public per-image ($0.017+) and per-second ($0.0188/s+) prices, `POST /v1/quotes` pre-flight quote ($0), mandatory `Idempotency-Key` retry safety, and automatic 100% refunds for failed, timed-out (30m image / 90m video), or cancelled jobs.
- **Free testing:** Use a **$0 test key** (`flw_test_...`) on any model (including webhooks) to validate your integration without charging. Eligible new accounts also receive a **$0.048 image trial credit** (valid 30 days for image specs ≤ $0.10/img).

## Live Model Price Table (Synced 2026-12-15)

| Model | Model ID | Spec | Flat Price | $0.048 Image Trial |
| --- | --- | --- | --- | --- |
| [GPT Image 2.6 Flare API](https://useflowapi.com/models/openai/gpt-image-2-6-flare) | `openai/gpt-image-2.6-flare` | 1K | $0.017/img | Yes |
| [Nano Banana Pro API](https://useflowapi.com/models/google/nano-banana-pro) | `google/nano-banana-pro` | 1K/2K | $0.04/img | Yes |
|  |  | 4K | $0.06/img | Yes |
| [Nano Banana 2.1 API](https://useflowapi.com/models/google/nano-banana-2-1) | `google/nano-banana-2.1` | 1K | $0.024/img | Yes |
| [Seedream 5.0 Pro API](https://useflowapi.com/models/bytedance/seedream-5-0-pro) | `bytedance/seedream-5.0-pro` | 1K | $0.07/img | Yes |
| [FLUX.2 Pro API](https://useflowapi.com/models/black-forest-labs/flux-2-pro) | `black-forest-labs/flux-2-pro` | 1MP | $0.048/img | Yes |
| [Nano Banana 3 API](https://useflowapi.com/models/google/nano-banana-3) | `google/nano-banana-3` | 1K | $0.024/img | Yes |
|  |  | 2K | $0.028/img | Yes |
|  |  | 4K | $0.036/img | Yes |
|  |  | 8K | $0.04/img | Yes |
| [FLUX 3.1 Image API](https://useflowapi.com/models/black-forest-labs/flux-3-1-image) | `black-forest-labs/flux-3.1-image` | 1K | $0.06/img | Yes |
| [FLUX 3.1 Image Fast API](https://useflowapi.com/models/black-forest-labs/flux-3-1-image-fast) | `black-forest-labs/flux-3.1-image-fast` | 1K | $0.03/img | Yes |
| [Seedream 5.5 API](https://useflowapi.com/models/bytedance/seedream-5-5) | `bytedance/seedream-5.5` | 1K | $0.0288/img | Yes |
| [Seedream 5.0 Flash API](https://useflowapi.com/models/bytedance/seedream-5-0-flash) | `bytedance/seedream-5.0-flash` | 1K/2K | $0.026/img | Yes |
| [Veo 3.1 Fast API](https://useflowapi.com/models/google/veo-3-1-fast) | `google/veo-3.1-fast` | 1080p·audio | $0.1875/s | No |
| [Grok Imagine Video 1.5 API](https://useflowapi.com/models/xai/grok-imagine-video-1-5) | `xai/grok-imagine-video-1.5` | 480p | $0.024/s | No |
| [MiniMax H3 API](https://useflowapi.com/models/minimax/minimax-h3) | `minimax/minimax-h3` | 768p | $0.031032/s | No |
| [Wan 3.0 API](https://useflowapi.com/models/alibaba/wan-3-0) | `alibaba/wan-3.0` | 720p | $0.131504/s | No |
| [Kling 3.0 API](https://useflowapi.com/models/kling/kling-3-0) | `kling/kling-3.0` | 720p·silent | $0.1344/s | No |
| [Seedance 2.0 API](https://useflowapi.com/models/bytedance/seedance-2-0) | `bytedance/seedance-2.0` | 480p | $0.132/s | No |
| [Seedance 2.5 API](https://useflowapi.com/models/bytedance/seedance-2-5) | `bytedance/seedance-2.5` | 480p | $0.156/s | No |
| [MAGI-2 API](https://useflowapi.com/models/sand-ai/magi-2) | `sand-ai/magi-2` | standard | $0.16/s | No |
| [FLUX 3.1 Video API](https://useflowapi.com/models/black-forest-labs/flux-3-1-video) | `black-forest-labs/flux-3.1-video` | 720p·audio | $0.24/s | No |
| [FLUX 3.1 Video Fast API](https://useflowapi.com/models/black-forest-labs/flux-3-1-video-fast) | `black-forest-labs/flux-3.1-video-fast` | 720p·audio | $0.2/s | No |
| [Seedance 2.5 Flash API](https://useflowapi.com/models/bytedance/seedance-2-5-flash) | `bytedance/seedance-2.5-flash` | 480p | $0.12/s | No |
| [Kling 4.0 API](https://useflowapi.com/models/kling/kling-4-0) | `kling/kling-4.0` | 720p·audio | $0.157/s | No |
| [Kling 4.0 Flash API](https://useflowapi.com/models/kling/kling-4-0-flash) | `kling/kling-4.0-flash` | 720p·audio | $0.1404/s | No |
| [HappyWan API](https://useflowapi.com/models/alibaba/happywan) | `alibaba/happywan` | 480p | $0.06/s | No |
| [HappyWan Prime API](https://useflowapi.com/models/alibaba/happywan-prime) | `alibaba/happywan-prime` | 480p | $0.09/s | No |
| [Veo 3.1 Lite API](https://useflowapi.com/models/google/veo-3-1-lite) | `google/veo-3.1-lite` | 720p·audio | $0.0188/s | No |

## Measured Live Production Runs

| Model | Spec | Billed | Elapsed | Job ID |
| --- | --- | --- | --- | --- |
| [Seedance 2.5 API](https://useflowapi.com/models/bytedance/seedance-2-5) | 480p · 5s | $0.78 ($0.156/s) | 142s | `job_4180a06f8443476d92c94d69b0076fd5` |
| [Nano Banana Pro API](https://useflowapi.com/models/google/nano-banana-pro) | 1K/2K · 1 img | $0.04 | 28s | `job_14b7c9f2ff0a4d7caaf77b6b845123d9` |

## What is included

| Path | Description |
| --- | --- |
| `curl/quote.sh` | Zero-cost pre-flight quote via `POST /v1/quotes` |
| `node/generate.mjs` | Quote → idempotent submit → poll loop in Node 18+ |
| `node/batch-quote.mjs` | Compare live costs across all 10 image or 16 video models sorted cheapest-first (works with or without an API key) |
| `nextjs/` | Next.js App Router TypeScript Route Handlers for `POST /v1/generations` and HMAC-SHA256 signed webhook verification (`FlowAPI-Webhook-Signature`) |
| `python/generate.py` | Python quote → submit → poll example |
| `models.json` | Default request parameters for all 26 live models |

## Quickstart

```bash
# Compare all 16 video models for a 5-second clip (no key required)
node node/batch-quote.mjs video 5

# Run a real or $0 test-key generation
export FLOWAPI_KEY="flw_test_..." # or flw_live_...
./curl/quote.sh bytedance/seedance-2.5
node node/generate.mjs bytedance/seedance-2.5 "Slow tracking shot across a sunlit ceramic studio table"
python3 python/generate.py google/nano-banana-pro "A red bicycle leaning on a brick wall"
```

## Next.js App Router + Signed Webhooks

Copy [`nextjs/app/api/flowapi/generate/route.ts`](./nextjs/app/api/flowapi/generate/route.ts) and [`nextjs/app/api/flowapi/webhook/route.ts`](./nextjs/app/api/flowapi/webhook/route.ts) into your Next.js app. The webhook route verifies `FlowAPI-Webhook-Signature` (`v1=base64(HMAC-SHA256(secret, timestamp + "." + id + "." + rawBody))`) with a 300-second replay window and constant-time comparison. See [`nextjs/README.md`](./nextjs/README.md) for env vars and `$0` test-key verification.

## Connect via Remote MCP (Claude Code / Cursor / Codex)

```json
{
  "mcpServers": {
    "flowapi": {
      "type": "http",
      "url": "https://useflowapi.com/mcp",
      "headers": {
        "Authorization": "Bearer ${FLOWAPI_KEY}"
      }
    }
  }
}
```

## License

MIT
