# fonteconomia.com.br

Portfolio of Lucas Font, an economist focused on FinOps, for https://fonteconomia.com.br.

Built with [Astro](https://astro.build) as a fully static site, with no UI framework.

## Development

```sh
npm install
npm run dev      # dev server at http://localhost:4321
npm run check    # type-check
npm run build    # static build to ./dist/
npm run preview  # serve the built site
```

## Adding a project

Copy `src/content/work/_template.md` to a new file in the same folder, without the leading underscore. Until there is at least one project, the Work page shows "Projects coming soon." Its frontmatter is validated by the schema in `src/content.config.ts`; `fields` must come from `src/utils/fields.ts` and technologies from `src/utils/technologies.ts`.

## Deployment

Every push to `main` type-checks, builds and deploys to GitHub Pages (`.github/workflows/ci.yaml`). The custom domain is configured in the repository settings under **Pages**, not with a `CNAME` file.

## License

Content is licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
