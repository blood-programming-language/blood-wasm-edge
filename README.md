# blood-wasm-edge — Minimal WASI output runtime and Blood Wasm example

**Minimal WASI output runtime and Blood Wasm example.** Independent community project maintained by [@CodesbyFebin](https://github.com/CodesbyFebin). Part of the [Blood Programming Language organization](https://github.com/blood-programming-language), not an official upstream project.

Status: experimental community project; Blood compiler 0.0.28. This v0.2.1 change is a review candidate until merged and CI passes.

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

## Related projects

- [Blood Programming Language community](https://github.com/blood-programming-language)
- [Documentation](https://blood-programming-language.github.io/libraries-blood-wasm-edge.html)
- [blood-mcp](https://github.com/blood-programming-language/blood-mcp)
- [blood-sandbox](https://github.com/blood-programming-language/blood-sandbox)

## Blood toolchain

Manifest: [workspace.blood](workspace.blood). Check with Blood 0.0.28: `blood check && blood test && blood lint`. The pinned shared CI also checks the build.
