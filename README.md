# vitest-pool-workers space-path repro

Minimal reproduction for [cloudflare/workers-sdk#15048](https://github.com/cloudflare/workers-sdk/issues/15048): a relative `require()` inside an externalized CommonJS dependency fails under `@cloudflare/vitest-pool-workers` 0.16.20 when the project's path contains a space.

## Run

Clone into a directory with a space in its name:

```
git clone https://github.com/rajpreetcodes/vpw-space-path-repro "vpw repro"
cd "vpw repro"
npm install
npx vitest run
```

The single test fails before it runs:

```
Error: No such module "C:/.../vpw%20repro/deps/cjs-demo/lib/impl.js".
 ❯ deps/cjs-demo/index.js:1:42
      1| module.exports = require("./lib/impl.js");
```

The fallback service log shows the space double-encoded (`vpw%2520repro`) in the specifier while `rawSpecifier` stays `./lib/impl.js`, so the decode added in workers-sdk#14152 never fires.

Clone the same repo into a space-free path and the test passes.

## What's inside

- `deps/cjs-demo`: a two-file CommonJS package installed as a `file:` dependency, where `index.js` does `require("./lib/impl.js")`
- `test/basic.test.ts`: imports the package and asserts `demo.answer === 42`

`package-lock.json` pins `@cloudflare/vitest-pool-workers` 0.16.20 and `vitest` 4.1.10, the versions from the issue. Verified on Windows 11 with Node 22.18.0; the original #14107 report was macOS, so the mangling is not platform-specific.
