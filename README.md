# blood-wasm-edge — Minimal WASI output runtime and Blood Wasm example

**Minimal WASI output runtime and Blood Wasm example.** Independent community project maintained by [@CodesbyFebin](https://github.com/CodesbyFebin). Part of the [Blood Programming Language organization](https://github.com/blood-programming-language), not an official upstream project.

Status: experimental local v0.2.0 upgrade candidate. Blood-native code targets compiler 0.0.28. GitHub publication and remote CI are separate gates.

## Verify

```sh
cd example && blood build hello.main --target wasm32-wasip1 -o hello.wasm && cd .. && node --test test.js
```

Run the included module: `node run.js example/hello.wasm`. The build command above rebuilds it from its Blood source. No networking or filesystem WASI imports are supplied.

## When to use

| Question | Answer |
|---|---|
| What does this project do? | Minimal WASI output runtime and Blood Wasm example. |
| Where is the implementation? | [run.js](run.js). |
| Is this production-ready? | No. Only minimal WASI output and exit; not production edge hosting. |

## Reference

- [Agent instructions](skills/blood-wasm-edge/SKILL.md)
- [Machine-readable index](llms.txt)
- [Security policy](SECURITY.md)
- [Upstream Blood](https://github.com/anomalyco/blood)
- [Support the maintainer](https://github.com/sponsors/CodesbyFebin)

MIT license; upstream vendored components keep their original notices.
