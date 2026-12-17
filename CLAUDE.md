# Rules for this project

- Generate Maestro flows only inside flows/generated/. Never edit other folders.
- After writing a flow, always run it with Maestro and report the result.
- If a flow fails, fix and retry at most 3 times, then stop and explain.
- Every flow must end with an assertVisible that proves what was requested.
- Never delete files and never touch git branches.
- Selector priority in flows: id first, then test attributes, then English visible text. Details in .claude/skills/maestro-flows/references/selectors.md.
- Language: this project is always tested in English. Every flow must force the page language to English at the start. Details in .claude/skills/maestro-flows/references/toolshop-site.md.
