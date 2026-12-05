# Run log

## v2 (build-ahead, branch v2-build-ahead)
- Candidates brainstormed: 12, across 5 angles (session/login, autocorrect/typing, notifications/reminders, forms/data loss, media/devices).
- Tournament: pairwise in 5 groups (both orderings), winners round-robin, punch-up.
- Group winners: #1 session-timeout, #4 spellchecker-'Nobody', #5 3 a.m. reminder, #7 postcode form wipe, #10 music-app pause loop.
- Winner: "The app asked 'Are you still there?' and logged me out while I was still reading the question."
- Character count: 94 (limit 140).
- Different angle from v1 (ad-button bait-and-switch): different software (session/auth), different mechanism (self-contradicting question vs identity swap).
- Deliberately avoided the brief's own examples (sliding dialog button, reopened tab, 99% progress bar) — criterion 5 penalises the most obvious complaints.

## v1

- Candidates brainstormed: 16, across 5 angles (dialog/button tricks, progress bars/updates, autosave/undo betrayals, passwords/captchas, printers/notifications).
- Tournament: pairwise in 5 groups (both orderings), winners round-robin, punch-up, final 3-way.
- Winner: "The 'Skip' button became 'Subscribe' in the last half-second, and the ad thanked me for my enthusiasm."
- Character count: 103 (limit 140).
- Deliberately avoided the brief's own examples (sliding dialog button, reopened tab, 99% progress bar) — criterion 5 penalises the most obvious complaints.
- Verification: ran `node main.ts` twice with MAKEFUN_OUTPUT_DIR pointed at two temp dirs; both runs exited cleanly and produced byte-identical entry.txt matching the chosen line exactly.
