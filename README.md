# ZeroBlink

[ZeroBlink](https://zeroblink.vercel.app/) is an independent capture the flag team founded in 2025. We compete as [sansynx](https://sanathr.dev/) and [Detective](https://smohith.vercel.app/).

[CTFtime profile](https://ctftime.org/team/415603) · [Competition archive](https://zeroblink.vercel.app/archives)

## Run locally

Use Node.js 22.12 or newer in the Node 22 line, or Node.js 24, with the package manager used by the committed lockfile.

Install the locked dependencies, then run the `dev` script. The terminal prints the local URL.

| Script    | Purpose                                 |
| --------- | --------------------------------------- |
| `lint`    | Check the React source with ESLint      |
| `build`   | Generate the production site in `dist/` |
| `preview` | Serve the production build locally      |

## Update the site

- Edit team aliases and portfolio links in `src/data/team.js`
- Add competition results to `EVENTS` in `src/components/Writeups.jsx`
- Update the palette and responsive layouts in `src/index.css`
- Keep the browser and touch icons in `public/` in sync with `index.html`

The archive is a game puzzle. Keep private data out of the client bundle.

For a static deployment, serve `dist/` and route direct visits to `/archives` back to `index.html`. Check both routes on a phone and a desktop before publishing.
