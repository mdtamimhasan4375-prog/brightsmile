# BrightSmile Dental

A complete static website for BrightSmile Dental, a fictional three-clinic dental practice.
Part of the pro-websites pipeline (site #81).

## Pages
- `index.html` — hero with treatment search, stats, featured treatments, first-visit steps, dentists, smile results, reviews, membership, FAQ preview, locations
- `treatments.html` — 18 treatments with search, category filter, sort by price/rating/duration
- `treatment.html?id=` — detail with who it suits, steps, aftercare, dentists, reviews + write-a-review
- `dentists.html` — 8 dentists, specialty filter, profile modal
- `book.html` — multi-step booking (treatment → dentist → date/time with booked slots → details → confirmation with reference), SMILE10 promo
- `pricing.html` — full price list, cost estimator with options + instalments, 3 membership plans with join/cancel
- `smile.html` — results gallery, interactive whitening shade guide, 4-question smile quiz
- `emergency.html` — symptom triage checker with urgency guidance
- `about.html`, `contact.html` (form + insurance checker), `faq.html` (searchable accordion)
- `login.html`, `signup.html`, `forgot.html` (in-page reset code), `dashboard.html` (appointments with cancel/reschedule, treatment-plan checklist, family members, membership, reminders, profile), `policies.html`

## Tech
Static HTML/CSS/JS, GitHub Pages compatible. Shared `style.css` + `app.js`;
header/footer injected by JS. All state persists in `localStorage` under the `bs_` prefix
(accounts with hashed passwords, appointments, membership, family, quiz, messages, reviews).
Dark/light theme toggle persisted. Fully responsive with a mobile call/book bar.

## Images
Real photography from Pexels (Pexels License), stored locally in `images/`.
See `images/SOURCES.md` for every file, source URL and description.
