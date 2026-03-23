# Cook It

A static web app that finds recipes from the ingredients you have, powered by the Spoonacular API.

## Setup

1. Clone or download this repository.
2. Copy `config.example.js` to `config.js`.
3. Add your Spoonacular API key from [spoonacular.com/food-api](https://spoonacular.com/food-api) to the `API_KEY` field in `config.js`.

```powershell
# PowerShell
Copy-Item config.example.js config.js
```

```bash
# bash
cp config.example.js config.js
```

4. **Never** commit `config.js` to Git (it is listed in `.gitignore`).

## Running locally

ES modules (`import` / `export`) are often blocked when you open `index.html` via the `file://` protocol. Serve the project over HTTP:

```bash
npx serve .
```

Or use the VS Code **Live Server** extension to serve `index.html`.

## Deployment and environment variables

The API key is used in the browser, so it is visible to users. Use quota limits and a restricted key in production.

### Netlify

1. In the site dashboard go to **Site settings** → **Build & deploy** → **Environment** → **Environment variables** and add something like `SPOONACULAR_API_KEY`.
2. Generate `config.js` during the build (Netlify’s build image runs Linux), for example:

```bash
echo "export const API_KEY = '$SPOONACULAR_API_KEY'" > config.js
```

3. Set the publish directory to the project root (`.`) so the built `config.js` is deployed. It is not stored in the repo.

### Vercel

1. Open **Settings** → **Environment Variables** and add `SPOONACULAR_API_KEY`.
2. Use the same `echo` command in your build step to create `config.js`, or a small build script.

### GitHub Pages

Plain static hosting has no server-side secrets. Either generate `config.js` in CI using a GitHub Actions secret, use a small proxy, or avoid putting the raw key in the repo. Do not commit real keys.

## Stack

- HTML5, Tailwind CSS (CDN), vanilla JavaScript (ES modules)
- Spoonacular `findByIngredients` endpoint

## License

For personal or educational use; follow [Spoonacular’s terms](https://spoonacular.com/food-api/terms).
