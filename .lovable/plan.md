# Student Progress colors, badges from Rewards, and a fully custom Weekly Plan

## 1. Fix the Student Progress colors (and the same bug everywhere else)
The earlier contrast fix accidentally turned the "text on filled color" style into a style that doesn't exist. Because of that, filled buttons and checkmarks lost their text color (the "Add student" button, the checkboxes, today's day on the home page). With a white custom color they show up white on white.
- Restore the correct readable text color on every filled button/checkbox across the member area.
- Awarded badges in Student Progress: use the Custom App color with a clearly readable label instead of the faded gold. Badges not yet given stay as plain outlined pills that are fully readable.

## 2. Award badges from the Rewards page
- Each badge card on Motivation & Rewards gets an "Award to student" button.
- It opens a small list of the students already created in Student Progress, with a checkmark next to each one. Tap to give or remove the badge.
- The card shows how many students have it (e.g. "Awarded to 3").
- Uses the same saved data as Student Progress, so both pages always match.
- If no students exist yet: "Add students in Student Progress first" with a link there.

## 3. New "Weekly Plan" page (fully customizable)
New page in the menu: "My Weekly Plan".
- 7 days (Mon to Sun). Each day can be turned on/off (rest day).
- For each day the instructor sets: a focus/title, class time, duration, free notes, and a list of activities picked from the activity library (search by name, reorder, remove). Custom items with free text are also allowed.
- "Copy to another day", "Clear day" and "Reset week" buttons, plus "Download PDF" (print) like the other resources.
- Saved automatically on the device.
- The home page card "This Week's Plan" reads from this plan: shows each day's focus, today highlighted, and the link goes to "Edit my plan". When nothing is set yet, it shows the current default focuses.
- Locked activities (Premium for Basic customers) still show the lock when picked.
- Everything follows the Custom App colors; all text in English.

## Technical details
- Replace every `text-accent-text-foreground` with `text-primary-foreground` (src/routes/app.progress.tsx, app.index.tsx and any other match).
- Extract student/badge storage (`kmt_students`, `kmt_student_badges`) into `src/lib/student-store.ts`, used by app.progress.tsx and app.rewards.tsx.
- New route `src/routes/app.weekly-plan.tsx` with head metadata; storage helper `src/lib/weekly-plan.ts` (localStorage key `kmt_weekly_plan`), menu entry in `src/routes/app.tsx`, home card reads it.
- Small test for weekly plan defaults and badge toggle helper.
