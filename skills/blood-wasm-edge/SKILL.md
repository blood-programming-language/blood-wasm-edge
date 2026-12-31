---
name: blood-wasm-edge
description: "Minimal WASI output runtime and Blood Wasm example — inspect, test and integrate within stated limits."
---

# blood-wasm-edge

Read the root README and SECURITY before integration.

```sh
cd example && blood build hello.main --target wasm32-wasip1 -o hello.wasm && cd .. && node --test test.js
```

Scope: Only minimal WASI output and exit; not production edge hosting.
