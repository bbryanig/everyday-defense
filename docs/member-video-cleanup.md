# Member video audit and supported corrections

The sales page was not modified. The target is 250 total folder videos, not 250 per folder.

| Scope | Result |
| --- | --- |
| Activities audited | 338 |
| Existing folder sources audited | 100 unique YouTube IDs |
| Exact activity demonstrations | 0; all 338 missing, players remain hidden |
| Duplicate folder / demonstration IDs | 0 / 0 |
| Public source/player metadata | 100 available / OK at audit time |
| Duration evidence | 100 sources; 37 exceed five minutes (reporting threshold, not a user-defined limit) |
| Titles corrected | 100 synthetic labels replaced by actual source titles |
| Folder correction | `9s7Mvi0Nhwc`, “Basic Kickboxing Combos”: Front Kicks → Punch-Kick Combos |
| Final folder counts | Front Kicks 24; Roundhouse Kicks 25; Punch-Kick Combos 26; Pad Work 25 |
| Additional research | 18 unverified candidates; none published |
| Requested expansion | Blocked: 150 additional verified sources required |

`scripts/audit-videos.py --online` writes all missing activity IDs, source titles, durations, caption-language evidence, availability and potential mismatch flags to `docs/member-video-audit.json`.

English captions do not establish that all audio is English. Public metadata and player OK do not establish full playback, child safety, exact drill correspondence or absence of prohibited techniques. Existing sources are not certified. No activity links, purchase rules, activity IDs or access tiers were invented or altered.