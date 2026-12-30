# Portfolio Pi setup

`AGENTS.md` is the release policy. Start `pi` at the repo root and review the project trust prompt yourself. Only after trust does Pi load the guard and install the pinned Superpowers package. Without trust (including unattended runs without a saved decision), **the guard is absent**, not blocking. Check `/skill:brainstorming` and `/skill:verification-before-completion` in command completion after startup.

`extensions/release-guard.ts` checks Pi agent `bash` calls before execution. It asks once for the full command and blocks on cancellation, timeout, dialog failure or no UI. It looks for literal `git push` (including global flags), `gh pr merge`, and `vercel` / `vc` invocations, including bare deploys, `--prod`, `deploy`, `promote`, and common `bunx` / `npx` forms. Known local or inspection subcommands such as `vercel build` pass. Unknown Vercel commands may prompt too.

This is a text check, not a sandbox or permission to release. Visible commands in chains or shell wrappers may match, even in quoted examples. It cannot reliably parse shell syntax, expand aliases or variables, inspect scripts, or intercept direct API calls, other tools, user `!` / `!!` commands or external terminals. Recheck coverage if release scripts are added.
