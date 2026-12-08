#!/usr/bin/env python3
"""Minimal FlowAPI (useflowapi.com) generator with pre-flight quote and safe idempotency."""
import json, os, sys, time, urllib.request, uuid
from pathlib import Path
API = "https://useflowapi.com/v1"
KEY = os.environ.get("FLOWAPI_KEY")
if not KEY:
    sys.exit("Set FLOWAPI_KEY")
model = sys.argv[1] if len(sys.argv) > 1 else "bytedance/seedance-2.5"
prompt = sys.argv[2] if len(sys.argv) > 2 else "Slow tracking shot across a sunlit ceramic studio table"
defaults = json.loads((Path(__file__).resolve().parent.parent / "models.json").read_text())
parameters = defaults.get(model, {"duration": 5})
def req(method, path, body=None, extra_headers=None):
    headers = {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"}
    if extra_headers:
        headers.update(extra_headers)
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(f"{API}{path}", data=data, headers=headers, method=method)
    with urllib.request.urlopen(r, timeout=30) as resp:
        return json.loads(resp.read().decode())
payload = {"model": model, "input": {"type": "text", "prompt": prompt}, "parameters": parameters}
print("Quote:", json.dumps(req("POST", "/quotes", payload)))
job = req("POST", "/generations", payload, {"Idempotency-Key": str(uuid.uuid4())})
print("Created:", job["id"], job["status"])
while True:
    cur = req("GET", f"/jobs/{job['id']}")
    if cur["status"] in ("succeeded", "failed", "canceled"):
        print(json.dumps(cur, indent=2))
        break
    time.sleep(3)
