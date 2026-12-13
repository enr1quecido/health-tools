# Security and privacy

## Deployment

- Use a new private Google spreadsheet for each installation.
- Deploy the Apps Script web app with Execute as Me and access set to Only myself. Never expose a deployment that executes as its owner to anonymous visitors.
- Keep the spreadsheet ID in Script properties under SPREADSHEET_ID. Do not commit it, deployment URLs, tokens or local configuration.
- Keep Google account access protected and review sharing permissions on your spreadsheet.
- Do not use a personal spreadsheet as a public template. Use the empty schema or setup helper instead.
- Personal data is stored in Google Sheets and processed through Google Apps Script and the user's browser; Google service terms and privacy policies apply.
- Back up personal data privately before upgrades.

## Reporting problems

Do not publish vulnerabilities containing exploitable details, health information, credentials or private document identifiers in public issues. If GitHub private vulnerability reporting is enabled, use the repository Security tab. Otherwise contact the repository owner privately through an appropriate channel.

The repository edition is early-stage software, not independently security audited. Test a new installation with synthetic data before relying on it.
