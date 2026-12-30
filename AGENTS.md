## Portfolio review and release

Use this file as the source of truth for work on bryisdoinghisbest.com.

- For every site change, run `bun run check` and `bun run build`.
- For changes to metadata, indexing, structured data, or the résumé, also run `bun run verify:search`.
- For visual changes, use OpenCode’s built-in `browser` skill to check desktop and mobile layouts. Navigate by keyboard, confirm focus stays visible, and download the résumé to verify that the PDF opens.
- Use the Vercel preview for the `staging` branch for the first review. Pushing to `staging` triggers a preview deployment.
- Get explicit approval before pushing, merging, deploying, or publishing. Keep approval prompts enabled; never use `--auto`.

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
