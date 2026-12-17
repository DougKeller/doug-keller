# doug-keller.com

A static site: plain HTML and CSS, a few lines of JavaScript that remember the theme choice, and no third-party requests.

- `articles/` holds the writing, one Markdown file per article. Front matter needs `title`, `summary`, `date` and `source`.
- `site/claims.yaml` holds the claims on the How I build page; each names the article that argues it.
- `site/apps.yaml` lists the apps on the signed-in directory.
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

## Sign in and the directory

"Sign in" in the header goes to `directory.doug-keller.com`, which sits behind the Google sign-in
gate (Cloudflare Access) and lists the household's apps from `site/apps.yaml`. Each app has its
own address behind the same gate, so going straight to one lands on it after sign-in.

The build writes the directory to `dist-directory/`, apart from `dist/`. The image serves `dist/`
on port 8080 and `dist-directory/` on port 8081; the tunnel sends the directory's address to 8081,
so the public address never serves it. To list another app, add it to `site/apps.yaml`.

The 2020 Angular version of the site is at the `angular-2020` tag.

## Deploy

A push to `master` runs `.github/workflows/deploy.yml`: it builds the image and streams it to
the server over SSH, where the site container restarts on it. Run it by hand from the Actions
tab with "Run workflow".

Every workflow job must set `timeout-minutes`, at most 2. `npm run check` enforces this and
the deploy job runs it first.
