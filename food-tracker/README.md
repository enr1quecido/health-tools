# Food Tracker

Version 0.3.1 (public-release candidate). A single-user, mobile-friendly nutrition diary using Google Apps Script and Google Sheets. No external API or AI service is required. Google service quotas apply.

## Features
- Search the BLS food catalog and saved custom foods.
- Log weighed foods or whole-portion custom meals.
- Track calories, fat, carbohydrates, sugars and protein.
- Review historical daily entries, delete entries and compare totals with personal targets.
- Berlin-time day rollover, entry timestamps, immediate saving feedback and request-ID duplicate protection.
- High-contrast dark interface with text-based goal statuses.

## Installation
1. Create a new private Google spreadsheet (not a copy of somebody's personal diary). Open Extensions > Apps Script, add Code.gs, Index.html and optionally Setup.gs. Enable showing appsscript.json in Project Settings and copy the manifest. Set SPREADSHEET_ID in Script properties to the ID of your new spreadsheet.
2. Create the tabs and headers specified in [SCHEMA.md](SCHEMA.md), or run setupFoodTracker manually from the Apps Script editor if you added Setup.gs. Use Europe/Berlin time zone and German locale (File > Settings).
3. Import [data/BLS_Food_Database.csv](data/BLS_Food_Database.csv) into Official Foods. The CSV uses comma separators, quoted fields and decimal points. For reliable numeric import, temporarily set the spreadsheet locale to United States, import the CSV with comma separator, verify columns C:G are numeric, then restore German locale. Alternatively obtain the original BLS 4.0 files from https://blsdb.de/download and prepare the seven columns in the documented order.
4. Populate Targets with your own targets in the documented order; leave untracked targets blank.
5. Deploy > New deployment > Web app. Execute as Me; Who has access: Only myself. Authorize the requested Google Sheets permission.
6. Open the deployment URL while signed into your account. Test using non-personal sample data. On Android, add the page to your home screen using the browser menu.

For upgrades, back up your private spreadsheet and use Deploy > Manage deployments > Edit > New version. Do not overwrite your diary or custom foods.

## Data handling
All personal data is stored in the user's Google spreadsheet. The app sends its catalog and selected day's diary to the user's browser via Apps Script. Keep both spreadsheet and deployment private. No analytics, external API or AI calls are present. Do not commit exports or deployment IDs. Blank nutrients mean unknown, not zero. Sugars are part of carbohydrates. Whole-portion meals are marked portion in Custom Foods; blank nutrition basis means per 100 g.

## Limitations
Single-user only; requires internet and a Google account. No offline mode, editable diary entries, recipe editor, or weekly/monthly dashboard in this version. Nutrition values are estimates, not medical advice. The repository configuration change requires a fresh deployment test.

## Data attribution
Max Rubner-Institut (2025): Bundeslebensmittelschlüssel (BLS), Version 4.0 — Deutsche Nährstoffdatenbank. https://blsdb.de/download. Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Food Tracker uses an adapted subset: English names, food identifiers and five nutrient columns per 100 g; original missing values remain blank. No endorsement implied.

## Licensing and security

Application code and documentation are licensed under [MIT](../LICENSE). The BLS dataset is separately licensed under CC BY 4.0. Read [SECURITY.md](../SECURITY.md) for private deployment requirements. Do not share a personal Google Sheet to make Food Tracker available to others.
