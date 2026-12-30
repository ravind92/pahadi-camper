# Pahadi Camper

4x4 off-road and camping game set in Himachal (HTML5, Three.js). Hinglish and English.

- `site/` - the game. Everything in this folder goes live.
- `tests/` - opens the game in a browser and checks that a trip starts.
- `.github/workflows/deploy.yml` - runs the test on every push to `main`, then deploys to GitHub Pages.

Licences of the free 3D models, photos and font used: `site/credits.txt`.

## Run on your computer

    npm ci
    npm start

Open http://localhost:8080/pahadi-camper/
