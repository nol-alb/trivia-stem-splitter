# Name That Stem!

A trivia board: each category plays a song stem by stem (4x drums → 3x + bass → 2x/1x + more instruments), teams type the title, and checking it off reveals the full song.

- Open `index.html` (or the GitHub Pages site) to play.
- Song answers and point values are in the config section at the top of the script in `index.html`.
- To change songs: put stems in `Trivia/<Category>/<Song>/` (Drums.wav, Bass.wav, … plus the full mix), then run `python3 build_songs.py` (needs ffmpeg). It writes `mixes/` and `songs.js`. `Trivia/` itself is not committed.

## Leaderboard

"I'm Done" (in the header, or at the bottom of the page on phones) shows your final score, asks for a name, and saves it as `Name#1234`. The 4 digits are random but stay the same on each device.

- By default scores are saved in each device's browser only.
- For one shared leaderboard, follow the steps at the top of `leaderboard-apps-script.gs` (a free Google Sheet + Apps Script, no database to run) and paste the web app URL into `LEADERBOARD_URL` in `index.html`.
