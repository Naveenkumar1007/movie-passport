# My Movie Passport 🎟️

A personal journal for the movies you watch in theatres and on OTT, styled like a passport.

**Open the app:** https://naveenkumar1007.github.io/movie-passport/

## Features

- **Passport view:** a cover, a holder page, and your movies as passport pages with posters and stamps. Pages turn upward on phones and sideways on wide screens.
- **Theatre log:** theatre, screen, show time, row, seat, format, language and ticket photo.
- **OTT log:** platform and type (Movie, Anime or Series).
- **Expenses:** ticket, parking, snacks, travel, convenience fee and other costs.
- **Ratings:** out of 5, in quarter stars.
- **Watchlist:** save movies to watch later.
- **Summary:** monthly and yearly spending, theatre and OTT counts, theatres, languages, best and worst rated, and a shareable image.
- **Movie search:** titles and posters from TMDB.
- **Account:** email and password login, with entries saved to the cloud.

## How to use

1. Open the app link and tap **Create account**.
2. Enter your name on the passport holder page.
3. Tap **+** to log a movie.
4. For movie search, enter your own free TMDB API key when asked. Get one at https://www.themoviedb.org under Settings, then API.

### Install on your phone

- **Android (Chrome):** menu **⋮**, then **Install app** or **Add to Home screen**.
- **iPhone (Safari):** **Share**, then **Add to Home Screen**.

## Run your own copy

1. Create a Firebase project.
2. Under Authentication, enable **Email/Password**.
3. Create a Firestore database and publish these rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

4. Register a web app in Firebase and put its values in `config.js`.
5. Upload the files to a public GitHub repository.
6. In Settings, then Pages, deploy from the `main` branch, `/ (root)`.

## Files

| File | Purpose |
|---|---|
| `index.html` | The app |
| `config.js` | Firebase settings |
| `manifest.json` | Install details |
| `sw.js` | Caches the app files |
| `logo-192.png`, `logo-512.png`, `logo-maskable.png` | App icons |

## Privacy

The security rules let each user read and write only their own data in the app. The owner of the Firebase project can still view stored accounts and entries in the Firebase console. The TMDB key stays in your browser. Do not add it to this repository.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

For personal, non-commercial use.
