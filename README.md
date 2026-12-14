# dudaq

Use dudaq when you want type case on media types to fail loudly in CI instead of quietly in production.

Type case checks for media types (typescript, single file, no dependencies)

## Documentation

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)

## The problem

Edge cases drive this project. Example one: parameters like charset are part of the media type and change its meaning. Example two: browsers sniff content and may ignore a declared type unless nosniff is set.

## Setup

```sh
npm install github:tahuq/dudaq
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx dudaq sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Checks

- File extensions map to types differently across operating systems.
- Application/octet-stream is the safe default for unknown binary data.
- Multipart boundaries must not appear inside any part body.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Parameters like charset are part of the media type and change its meaning. Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body. Type and subtype are case-insensitive, parameter values may not be.

## Example run

```
[FIXABLE] dudaq type=1 parameters like charset are part of the media type and chang
[FIXABLE] dudaq type=2 browsers sniff content and may ignore a declared type unless
[WARN] dudaq type=3 file extensions map to types differently across operating sy
[OK] dudaq type=4 application/octet-stream is the safe default for unknown bin
[OK] dudaq type=5 multipart boundaries must not appear inside any part body
[OK] dudaq type=6 type and subtype are case-insensitive, parameter values may 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
