# doug-keller.com

A single static page: plain HTML and CSS, no JavaScript and no third-party requests.

- `site/` holds the page, stylesheet, favicons and the fonts (Pixelify Sans and Bricolage Grotesque, both under the SIL Open Font License).
- `assets/photos/` holds the original photographs. They are never served as-is.
- `build.mjs` writes `dist/`: it copies `site/`, resizes each photo to AVIF, WebP and JPEG at several
  widths with all embedded metadata removed, and fills in the `<picture>` tags.

```sh
npm ci
npm run build                          # writes dist/
docker build -t doug-keller-site .     # copies dist/ into a small busybox web server image
docker run --rm -p 8080:8080 doug-keller-site
```

The 2020 Angular version of the site is at the `angular-2020` tag.
