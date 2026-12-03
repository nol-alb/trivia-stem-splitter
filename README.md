# Name That Stem!

A trivia board: each category plays a song stem by stem (4x drums → 3x + bass → 2x/1x + more instruments), teams type the title, and checking it off reveals the full song.

- Open `index.html` (or the GitHub Pages site) to play.
- Song answers and point values are in the config section at the top of the script in `index.html`.
- To change songs: put stems in `Trivia/<Category>/<Song>/` (Drums.wav, Bass.wav, … plus the full mix), then run `python3 build_songs.py` (needs ffmpeg). It writes `mixes/` and `songs.js`. `Trivia/` itself is not committed.
