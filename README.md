# doug-keller.com

A static site: plain HTML and CSS, a few lines of JavaScript that remember the theme choice, and no third-party requests.

- `articles/` holds the writing, one Markdown file per article. Front matter needs `title`, `summary`, `date` and `source`.
- `site/claims.yaml` holds the claims on the How I build page; each names the article that argues it.
- `templates/` renders every page from one shared header, theme picker and footer.
- `site/` holds the stylesheet, 404 page, favicons and the fonts (Pixelify Sans and Bricolage Grotesque, both under the SIL Open Font License).
- `STYLE.md` is the style guide: colours, type, components and effects.
- `assets/photos/` holds the original photographs. They are never served as-is.
- `build.mjs` writes `dist/`: it copies `site/`, resizes the photo to AVIF, WebP and JPEG at several
  widths with all embedded metadata removed, renders every page and the Atom feed, and fails on a missing
  front-matter field or a link to an article that does not exist.

```sh
npm ci
npm run build                          # writes dist/
docker build -t doug-keller-site .     # copies dist/ into a small busybox web server image
docker run --rm -p 8080:8080 doug-keller-site
```

The 2020 Angular version of the site is at the `angular-2020` tag.

## Deploy

A push to `master` runs `.github/workflows/deploy.yml`: it builds the image and streams it to
the server over SSH, where the site container restarts on it. Run it by hand from the Actions
tab with "Run workflow".

Every workflow job must set `timeout-minutes`, at most 5. `npm run check` enforces this and
the deploy job runs it first.
