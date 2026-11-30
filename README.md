# Custom Clock

Home Screens plugin that shows a digital clock in 24-hour format with the short date **Mon, 11/30/26**.

Matches the look of the built-in Clock (classic/digital) but hard-codes the preferred date line while keeping seconds and 24-hour time.

## Features

- 24-hour time with optional seconds
- Date line: `Mon, 11/30/26` (configurable via date-fns pattern)
- Scales with container (em + container queries)
- Host style frame (border, shadow, font, background, opacity)
- Footer with version + synced time
- Primary font preference: Jost (set via style)

## Install

Clone and build:

```bash
git clone https://github.com/cgeveere-byte/h-s-custom-clock
cd h-s-custom-clock
npm install
npm run build
```

Then side-load `dist/bundle.js` + `manifest.json` into `/opt/home-screens/current/data/plugins/custom-clock/` (or install from the plugin browser once registered).

Install path on the Pi: `/opt/home-screens/current/data/plugins/custom-clock/`

## Config

- **Show seconds**: on/off
- **Show date**: on/off
- **Date format**: date-fns pattern (default `EEE, MM/dd/yy`)
