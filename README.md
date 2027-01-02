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

## Ecosystem discovery and source evidence

- [Project reference](https://blood-programming-language.github.io/libraries-blood-wasm-edge.html) and [ecosystem catalog](https://blood-programming-language.github.io/api/repositories.json)
- [Machine-readable project metadata](discovery.json), [CodeMeta](codemeta.json) and [citation](CITATION.cff)
- [Public evidence ledger](https://blood-programming-language.github.io/api/evidence.json) and [compiler compatibility ledger](https://blood-programming-language.github.io/api/compatibility.json)

This independent community repository is experimental. The metadata records observed public source at [980f4d08ca55](https://github.com/blood-programming-language/blood-wasm-edge/commit/980f4d08ca554efc26186c38c26e20003607aa69); it does not certify compilation, registry publication, search ranking, or a qualified release. Suggested topics are proposals until observed in live GitHub metadata.
