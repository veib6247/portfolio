## Portfolio review and release

Use this file as the source of truth for work on bryisdoinghisbest.com.

- For every site change, run `bun run check` and `bun run build`.
- For changes to metadata, indexing, structured data, or the résumé, also run `bun run verify:search`.
- For visual changes, use OpenCode’s built-in `browser` skill to check desktop and mobile layouts. Navigate by keyboard, confirm focus stays visible, and download the résumé to verify that the PDF opens.

### Branches and pull requests

Get explicit approval before pushing, merging, deploying, or publishing. Keep approval prompts enabled; never use `--auto`.

1. Before editing, fetch the latest `origin/staging` and create a branch from it. Use `feat/`, `fix/`, `chore/`, or `docs/` followed by a short description. Only work directly on `staging` or `main` if the user explicitly requests it.
2. Make and verify the changes on that branch. Run the applicable checks above, then push the branch and open a pull request into `staging` for code review.
3. After approval, merge the pull request into `staging`. This triggers a Vercel preview deployment. Review the staging preview before proceeding.
4. Open a separate pull request from `staging` into `main` for production review. Wait for explicit production approval before merging.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
