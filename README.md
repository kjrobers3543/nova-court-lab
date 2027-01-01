# Nova Court Lab: Free 90-Day Shooting Tracker

Static lead-magnet landing page for Nova Court Lab (Coach Kimberly Roberson), hosted on GitHub Pages.

- `index.html`: hero + tracker signup form (saves to the "Nova Court Lab Tracker Signups" Google Form in kjrobers@gmail.com, which emails new responses; adults/parents only)
- `thank-you.html`: Letter + A4 PDF downloads and the Remote Training invite
- `index.html#waitlist` + `waitlist-thanks.html`: Remote Training waitlist (saves to the "Nova Court Lab Waitlist" Google Form in kjrobers@gmail.com, which emails new responses) and its confirmation page
- Free call buttons: Nova Court Lab Google Calendar booking page on kjrobers@gmail.com. Do not use the insurance Calendly link here.
- `downloads/`: printable tracker PDFs and the training liability waiver (linked from `index.html#waiver`, the FAQ and `waitlist-thanks.html`)

## To do
- Plan checkout: every paid plan goes to the waitlist for now. App memberships will bill through Apple/Google and live calls through Stripe; each card shows the split. Update the plan cards in both `index.html` and `thank-you.html`.
- Forms: each input's `entry.N` name in `index.html` must match its question in the Google Form.
