# Documentation repository

## Scope
Public VIVEKSHA documentation only. Markdown in docs/, VitePress configuration and Pages workflow. Never copy private project history or notebooks.

## Definition of Done
- npm run build exits 0; internal dead links fail the build.
- Generated HTML has correct canonical URLs and sitemap matches the publishing address.
- No credentials, private host addresses or customer data in tracked files.
- Do not change dependencies or package-lock.json without a concrete need; use npm ci.
- Secrets only from environment; do not put secrets in docs or workflow.
- Inspect actual git diff and build output.

## Publication
GitHub Actions builds and deploys main to Pages. Initial public URL: https://viveksha-ai.github.io/docs/. Custom domain migration is pending; do not add CNAME until DNS and Pages settings are ready. Existing viveksha.ru/docs URLs must remain available until redirects are verified.
