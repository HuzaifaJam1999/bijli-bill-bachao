# Bijli Bill Bachao

**One unit over 200 can double your electricity bill.** Pakistani households that use up to 200 units a month pay the protected rate (Rs 10.54 and Rs 13.01 a unit). Cross 200 once and the base rate jumps to about Rs 28.91 for **six months**. More than 8.8 million households lost that status in a single year.

Bijli Bill Bachao reads your bill and tells you, in plain words:

- **Units left** this month before you cross the limit, your **daily limit**, and the date you'll cross at your current pace
- **What crossing would cost**: this month and over the six-month penalty
- **The six-month rule**: when you crossed, what it has cost you so far, and which bill brings the protected rate back
- **Overbilling checks**: billing periods over 31 days, meter readings that don't add up, bills just over 200 after months under it, big jumps from last year, estimated readings, and a protected bill charged at the unprotected rate
- A **complaint letter** written from the problems it found, ready for the SDO or NEPRA
- **Appliance cuts** you can tap to see your forecast move
- A **WhatsApp share card**, English and Roman Urdu, and it works offline after the first visit

Live: https://bijli.ks-dev-mode.website/

## How it works

| Part | What it does |
|---|---|
| `index.html`, `assets/app.css`, `assets/app.js` | The whole app. All calculations run in the browser; saved bills stay on the phone (localStorage). |
| `api/read-bill.php` | Sends one bill photo or PDF to Google Gemini with a strict JSON schema and returns units, readings, dates, amount and the 12-month history. The image is never stored, and names and reference numbers are not requested. |
| `api/config.sample.php` | Copy to `api/config.php` and add a free Gemini key from https://aistudio.google.com/apikey. `config.php` is blocked from the web by `.htaccess`. |

Works on any PHP shared hosting (built on Hostinger). No build step, no framework.

## Rates and rules

Defaults: protected 1–100 units Rs 10.54, 101–200 Rs 13.01 (NEPRA, 2026); unprotected base rate Rs 28.91 ("Variable upto 200 units (Unprotected)" on a November 2026 K-Electric bill); six months unprotected after crossing. The government is discussing a 250-unit limit, so every number is editable in the app's settings.

Estimates of energy charges only, before taxes, fixed charges and fuel adjustment. Not an official bill.

Built in 72 hours for **Banao Express** (December 2026) by team **Kreative Splash**.
