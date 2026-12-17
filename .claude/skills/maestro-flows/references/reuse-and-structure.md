# Reuse and structure

## Contents
- Flow file layout
- Subflows
- Variables and env
- Scripts
- Tags and config
- Web specifics
- Project constraint

## Flow file layout
Header (config keys), then `---`, then commands.

```yaml
url: https://practicesoftwaretesting.com
tags:
  - smoke
env:
  BASE_URL: https://practicesoftwaretesting.com
---
- openLink: ${BASE_URL}
```

## Subflows
- `runFlow: file` reuses steps from another file.
- `runFlow: commands` groups inline steps. `when` runs them conditionally
  (`visible`, `notVisible`, `platform`, `true`). Multiple conditions are AND.
- `env` on `runFlow` passes values to the subflow.

## Variables and env
- Header `env` defines constants. CLI: `maestro test -e USERNAME=x flow.yaml`.
- Read with `${USERNAME}`. Default: `${USERNAME || "guest"}`.
- Never put real credentials in a flow. Pass them as env at run time.

## Scripts
- `evalScript: ${output.x = ...}` for one-line logic.
- `runScript: file` for a `.js` file. Results go to `output` and are read as `${output.x}`.
- Inside `evalScript` use string concatenation, not template literals.
- `console.log` prints only its first argument.
- Maestro does not inject JavaScript into the page DOM. Do not plan around DOM manipulation.

## Tags and config
- `tags:` in the header, filter with `--include-tags` and `--exclude-tags`.
- `config.yaml` (workspace root or `.maestro/`) can set `flows`, `includeTags`,
  `excludeTags`, `executionOrder`, `testOutputDir`.

## Web specifics
- Header uses `url:` instead of `appId:`.
- Chromium only, Beta. Locale defaults to en-US, but the browser here has
  rendered Spanish, so never assume it.
- Cookies and localStorage persist between flows in the same run. `clearState`
  clears them for the origin.
- The docs show `launchApp` as the first web command, and the Maestro MCP says
  web flows start with `openLink`. The flows in this project use `openLink`
  and pass.

## Project constraint
Generated flows may only be written in `flows/generated/`. Do not create shared
subflows elsewhere. If reuse is needed, put the subflow in `flows/generated/`
and say so in the final answer.
