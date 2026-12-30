# blogs

A small Astro blog, served at <https://randomuser6789.github.io/blogs/>.

## Writing a post

Copy `src/content/posts/_template.md` to a new file in the same folder. The file name becomes the URL: `my-post.md` is served at `/blogs/posts/my-post/`.

Files whose names start with `_` are not published, so that prefix also works for drafts. The home page says "Coming soon" until there is at least one published post.

## Running locally

```sh
npm install
npm run dev
```

Then open <http://localhost:4321/blogs/>.

## Deploying

Every push to `main` builds and deploys the site through GitHub Actions. In the repository settings, Pages > Source must be set to "GitHub Actions".
