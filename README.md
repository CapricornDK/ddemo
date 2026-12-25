# ddemo

A small static site. GitHub Actions tests every push and pull request, and deploys `main` to Vercel (https://ddemo-eosin.vercel.app) and GitHub Pages (https://capricorndk.github.io/ddemo/).

## Run locally

```
npm start
npm test
```

The site opens at http://localhost:3000.

## Deployment setup (once)

1. Run `npx vercel login`, then `npx vercel link` in this folder. This creates `.vercel/project.json`.
2. Create a token at https://vercel.com/account/tokens.
3. In the GitHub repository, open Settings > Secrets and variables > Actions and add:

| Secret | Value |
| --- | --- |
| `VERCEL_TOKEN` | the token from step 2 |
| `VERCEL_ORG_ID` | `orgId` in `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | `projectId` in `.vercel/project.json` |

4. In Settings > Pages, set Source to GitHub Actions.

After that, every push to `main` that passes the tests goes live. Vercel's own Git deployments are turned off in `vercel.json` so that nothing skips the tests.
