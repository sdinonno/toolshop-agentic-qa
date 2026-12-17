# Waiting and stability

## Contents
- Golden rule
- Commands
- retry and optional
- Stability check
- Typical causes of flaky flows

## Golden rule
If something should appear or disappear shortly, use an assertion or
`extendedWaitUntil`. They poll and continue as soon as the condition holds.
Never use fixed sleeps.

## Commands
- `assertVisible` already waits (about 7 seconds by default, per Maestro docs).
- `extendedWaitUntil` for longer waits. Set a realistic timeout; do not put 60 s everywhere.
- `assertNotVisible` or `extendedWaitUntil: notVisible` for spinners and closing modals.
- `waitForAnimationToEnd` for animations. On timeout it continues instead of failing.
- `scrollUntilVisible` for elements below the fold.

```yaml
- extendedWaitUntil:
    visible:
      id: "language"
    timeout: 15000
```

## retry and optional
- `retry` (`maxRetries` 0 to 3) is for one flaky step. Wrapping large parts of
  a flow hides real instability, so do not.
- `optional: true` turns a failure into a warning. Never use it on a step that
  matters to the test. Only for genuinely optional UI (a cookie banner).
- For something that only appears sometimes, prefer `runFlow` with `when`.

```yaml
- runFlow:
    when:
      visible: "Accept cookies"
    commands:
      - tapOn: "Accept cookies"
```

## Stability check
Run the final flow twice in a row. If the second run behaves differently,
state is leaking between runs: add `clearState` at the start.

## Typical causes of flaky flows
- State persisting between runs (cart, chosen language, cookies).
- Content that renders on scroll (skeletons first). Scroll, then wait for the real element.
- Asserting right after a tap before the page changed.
- Text in a language that depends on the browser.
