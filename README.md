# A Little World Made Just For You ♡

A mobile-first, static New Year surprise website for Vaishu. It uses the five actual photos and the MP3 you supplied in this chat. No backend, build step, React install, or database is needed.

## Run it locally
Because the project uses JavaScript modules, open it through a local web server rather than double-clicking `index.html`.

### On a computer
1. Extract the ZIP.
2. Open a terminal inside the project folder.
3. Run `python -m http.server 8000`.
4. Visit `http://localhost:8000`.

### On Android
Use an editor/preview app that can serve a local folder, or upload the project to static hosting (steps below). Opening `index.html` directly from a file manager may block JavaScript modules.

## Publish and share
Upload the extracted project folder to a static host such as Netlify Drop or GitHub Pages. Keep the folder structure unchanged. The public URL can then be shared with Vaishu.

## Personalise
Edit `src/config.js`:
- `herName`, opening copy, captions, little notes, letter, New Year message, and final greeting.
- `photos` lists the image paths and captions.
- `music` is documented there; the audio element currently points to `public/music/romantic-song.mp3`.

Replace photos by putting new files in `public/photos/` and changing each `src` in `CONFIG.photos`. Do not rename a file without updating its path.

Replace the soundtrack by replacing `public/music/romantic-song.mp3` with your own audio file using the same filename. The supplied file is included as requested.

## Features
- Envelope opening and user-initiated music playback.
- Persistent music preference and mute setting using localStorage.
- Actual photo gallery with lazy loading and a lightbox.
- Tap-to-reveal note cards and interactive mini-surprises.
- Unfolding letter.
- Countdown to 1 January 2027 at midnight India time.
- New Year celebration state once the countdown reaches zero.
- Responsive mobile layout, keyboard escape for lightbox, and reduced-motion support.

## Notes
- Music may not start until the visitor taps the opening button. This is intentional browser autoplay compliance.
- The countdown uses India Standard Time (UTC+05:30).
- The uploaded third image is a two-photo collage, kept exactly as supplied.
