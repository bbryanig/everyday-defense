# Video Library — Watch & Apply Drill Videos

Add the bonus "Watch & Apply — Kickboxing Drill Videos" as a new page in the member area, unlocked for every customer with an approved purchase (same as the other bonuses).

## What the customer sees
- New menu item "Drill Videos" at `/app/videos`.
- Four sections matching the bonus card: **Front Kicks**, **Roundhouse Kicks**, **Punch-Kick Combos**, **Pad Work** (3 videos each, ~12 total).
- Each video card: embedded player, title, short setup, 3 coaching cues ("Apply on the mats"), and a link to related activities in the library.
- Colors follow the Custom App branding automatically.

## Videos
- Public YouTube kickboxing tutorials (kids/beginner friendly, kickboxing only — no Muay Thai knees/elbows/clinch), embedded with the privacy-enhanced player. No AI video generation (zero extra credit cost).
- Each video ID is checked to exist and allow embedding before it is added.
- Note: these are third-party videos; they can be swapped for your own recordings later.

## Technical details
- Static data file `src/data/videos.json` (id, category, youtubeId, title, setup, cues, relatedActivityIds).
- Route `src/routes/app.videos.tsx` with its own head metadata; add nav link in `src/routes/app.tsx`.
- Access gate reuses the existing bonus entitlement (any approved purchase).
- Lazy-load iframes (`loading="lazy"`, thumbnail click-to-play) to keep the page fast.
- Small test: every video has a valid 11-char YouTube id and a category among the four.
