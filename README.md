# doug-keller.com

The home page is a pixel terrarium: a glass tank drawn on a canvas, with no words until you point at
something. The things in it are the navigation. Everything else is plain HTML and CSS, and there are no
third-party requests.

The tank holds one of six places from a trip through Japan, each drawn from that place's mood board
in Photo Moments. Every place has the same seven things to click, in its own form:

| Role | Opens | Kyoto | Tokyo | Kanazawa | Hakone | Nara | Osaka |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Something tall in four parts | Experience, at `/about/` | Bamboo grove | Pagoda | Utility pole | Ropeway pylon | Pagoda | Billboard building |
| Lines of text | Writing, at `/writing/` | Notebook on a rock | Print kiosk | Bookshop | Timetable book | Prayer plaques | Paper menus |
| A vermilion door | Sign in, to the directory | House | Izakaya | Teahouse | Station | Temple gate | Shopfront |
| A way out | The next place | Window: Kanazawa | Station: Hakone | Print: Hakone | Gondola: Kanazawa | Train: Osaka | Print: Nara |
| A second way out | The one before | Torii: Nara | Alley: Osaka | Alley: Kyoto | Painting: Tokyo | Torii: Kyoto | Arcade: Tokyo |
| The crab in its burrow | How I build, at `/how-i-build/` | | | | | | |
| The figure | Waves. Click the ground and he walks there | | | | | | |

The places form a ring (Tokyo, Hakone, Kanazawa, Kyoto, Nara, Osaka, and round again), so every way
out has a way back, and each way out shows the place it leads to.

The place is also the theme: travelling changes the colours of the panels and the article pages, and
the choice is remembered. With no choice made, the tank shows Kyoto by day and Tokyo by night.

Also: a tap on the glass startles the crab (and the koi, where there is a pond) and rings everything
that can be clicked for a moment, and the brass mister on the lid makes it rain.

`npm run check` checks that no source file passes 300 lines, and that every place has
a theme and fits the narrowest phone.

- `src/terrarium/` is the scene. `scenes/` holds one file for each place (`scenes/README.md` says what a
  place must export); `sprites.mjs` holds the shared pixel art as text, `palette.mjs` its colours,
  `layout.mjs` fits a place to the window, `render.mjs` paints a frame, `light.mjs` does night,
  `panels.mjs` opens the panels and keeps the address in step. The build bundles it into one file with esbuild.
- `templates/themes.mjs` holds each place's colours. The build writes them into the stylesheet, and
  fails if any text pair is below 4.5:1 or a place has no theme.
- `templates/terrarium.mjs` renders the page. It is served at `/`, `/writing/`, `/how-i-build/` and
  `/about/`: the same scene with a different panel open, so a refresh or a shared link lands on the
  same view. The panels are ordinary HTML, so with scripts off the page is a plain document.
- `articles/` holds the writing, one Markdown file per article. Front matter needs `title`, `summary`, `date` and `source`.
- `site/claims.yaml` holds the claims in the How I build panel; each names the article that argues it.
- `site/apps.yaml` lists the apps on the signed-in directory.
- `templates/pages.mjs` and `partials.mjs` render the article pages and the directory from one shared head, header and footer.
- `site/` holds the stylesheets, 404 page, favicons, the share image and the fonts (Pixelify Sans and Bricolage Grotesque, both under the SIL Open Font License).
- `STYLE.md` is the style guide: colours, type, components and effects.
- `assets/photos/` holds the original photographs. They are not served; the bamboo grove in the tank is drawn from one of them.
- `build.mjs` writes `dist/`: it copies `site/`, bundles the scene, renders every page and the Atom feed,
  and fails on a missing front-matter field or a link to an article that does not exist.
- `npm run check` fails on a source file over 300 lines and on a place without a theme.

```sh
npm ci
npm run build                          # writes dist/
docker build -t doug-keller-site .     # checks, builds, and puts the result in a small busybox web server image
docker run --rm -p 8080:8080 doug-keller-site
```

## Sign in and the directory

The house in the tank, and "Sign in" in the header of the other pages, go to `directory.doug-keller.com`, which sits behind the Google sign-in
gate (Cloudflare Access) and lists the household's apps from `site/apps.yaml`. Each app has its
own address behind the same gate, so going straight to one lands on it after sign-in.

The build writes the directory to `dist-directory/`, apart from `dist/`. The image serves `dist/`
on port 8080 and `dist-directory/` on port 8081; the tunnel sends the directory's address to 8081,
so the public address never serves it. To list another app, add it to `site/apps.yaml`.

The 2020 Angular version of the site is at the `angular-2020` tag.

## Deploy

A push to `master` deploys. The home server's cluster watches this repository with a read-only
key, builds the image in `deploy/images.txt` from the `Dockerfile` (which runs `npm run check`
and the build, so a failure there deploys nothing) and rolls the site over to it. Nothing
runs on GitHub. How that works is in the housebot repository, `infra/k3s/build/README.md`.
