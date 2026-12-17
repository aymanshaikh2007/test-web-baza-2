# RAG

A static storefront built with HTML, CSS, and JavaScript. No build step or package installation is required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. `product.html` is the built-in product and cart page.

## Deploy with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the repository root to GitHub Pages whenever changes are pushed to `main`. In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The first workflow run publishes the site; its URL appears in the Actions run summary.

## Before launch

Update the brand contact details and WhatsApp number in the `BRAND` object near the top of `app.js`. Replace any `example.com` links with real store URLs if you use external account or checkout links. The built-in product page works without an external store.
