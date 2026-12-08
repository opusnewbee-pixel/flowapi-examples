# FlowAPI Examples (useflowapi.com)

Minimal **cURL**, **Node.js**, and **Python** examples for calling all **13 image and video generation models** on [FlowAPI (useflowapi.com)](https://useflowapi.com/) with one API key and one async job format.

- **Website & Pricing:** [https://useflowapi.com/](https://useflowapi.com/) · [Full Pricing](https://useflowapi.com/pricing) · [Model Catalog](https://useflowapi.com/models)
- **Guides:** [Seedance API](https://useflowapi.com/seedance-api) · [AI Video Generation API](https://useflowapi.com/ai-video-api) · [Remote MCP Server](https://useflowapi.com/mcp)
- **Billing guarantee:** Flat public per-image ($0.017+) and per-second ($0.024/s+) prices, `POST /v1/quotes` pre-flight quote ($0), and automatic full refunds for failed, timed-out, or cancelled jobs.
- **Free testing:** Use a **$0 test key** on any model to validate your integration without charging. New Google signups also receive a **$0.5 trial credit** on eligible specs.

## Live Model Price Table (Synced 2026-12-07)

| Model | Model ID | Spec | Flat Price | $0.5 Trial |
| --- | --- | --- | --- | --- |
| [GPT Image 2.6 Flare API](https://useflowapi.com/models/openai/gpt-image-2-6-flare) | `openai/gpt-image-2.6-flare` | 1K | $0.017/img | Yes |
| [Nano Banana Pro API](https://useflowapi.com/models/google/nano-banana-pro) | `google/nano-banana-pro` | 1K/2K | $0.04/img | Yes |
|  |  | 4K | $0.06/img | Yes |
| [Nano Banana 2.1 API](https://useflowapi.com/models/google/nano-banana-2-1) | `google/nano-banana-2.1` | 1K | $0.024/img | Yes |
| [Seedream 5.0 Pro API](https://useflowapi.com/models/bytedance/seedream-5-0-pro) | `bytedance/seedream-5.0-pro` | 1K | $0.07/img | Yes |
| [FLUX.2 Pro API](https://useflowapi.com/models/black-forest-labs/flux-2-pro) | `black-forest-labs/flux-2-pro` | 1MP | $0.048/img | Yes |
| [Veo 3.1 Fast API](https://useflowapi.com/models/google/veo-3-1-fast) | `google/veo-3.1-fast` | 1080p·audio | $0.1875/s | No |
| [Grok Imagine Video 1.5 API](https://useflowapi.com/models/xai/grok-imagine-video-1-5) | `xai/grok-imagine-video-1.5` | 480p | $0.024/s | Yes |
| [MiniMax H3 API](https://useflowapi.com/models/minimax/minimax-h3) | `minimax/minimax-h3` | 768p | $0.031032/s | Yes |
| [Wan 3.0 API](https://useflowapi.com/models/alibaba/wan-3-0) | `alibaba/wan-3.0` | 720p | $0.131504/s | No |
| [Kling 3.0 API](https://useflowapi.com/models/kling/kling-3-0) | `kling/kling-3.0` | 720p·silent | $0.1344/s | No |
| [Seedance 2.0 API](https://useflowapi.com/models/bytedance/seedance-2-0) | `bytedance/seedance-2.0` | 480p | $0.132/s | No |
| [Seedance 2.5 API](https://useflowapi.com/models/bytedance/seedance-2-5) | `bytedance/seedance-2.5` | 480p | $0.156/s | No |
| [MAGI-2 API](https://useflowapi.com/models/sand-ai/magi-2) | `sand-ai/magi-2` | standard | $0.16/s | No |

## Measured Live Production Runs

| Model | Spec | Billed | Elapsed | Job ID |
| --- | --- | --- | --- | --- |
| [Seedance 2.5 API](https://useflowapi.com/models/bytedance/seedance-2-5) | 480p · 5s | $0.78 ($0.156/s) | 142s | `job_4180a06f8443476d92c94d69b0076fd5` |
| [Nano Banana Pro API](https://useflowapi.com/models/google/nano-banana-pro) | 1K/2K · 1 img | $0.04 | 28s | `job_14b7c9f2ff0a4d7caaf77b6b845123d9` |

## Quickstart

```bash
export FLOWAPI_KEY="flw_test_..." # or flw_live_...
./curl/quote.sh bytedance/seedance-2.5
node node/generate.mjs bytedance/seedance-2.5 "Slow tracking shot across a sunlit ceramic studio table"
python3 python/generate.py google/nano-banana-pro "A red bicycle leaning on a brick wall"
```

## Connect via Remote MCP (Claude Code / Cursor)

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

MIT — see [LICENSE](./LICENSE). FlowAPI is an independent API service and is not affiliated with or endorsed by the upstream model vendors.
