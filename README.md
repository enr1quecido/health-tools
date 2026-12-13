# Health Tools

A collection of privacy-first health and nutrition tools designed for simplicity, accessibility, and personal data ownership.

## Food Tracker

Food Tracker is a free, self-hosted personal nutrition diary using Google Apps Script and Google Sheets. It is designed for one user per installation, with no external AI or nutrition API.

- Search 7,140 foods from the German BLS 4.0 reference database.
- Log weighed foods and entire-portion custom meals.
- Track calories, fat, carbohydrates, sugars and protein.
- Review daily totals and compare them with your own goals.
- Use a mobile-friendly interface with explicit saving feedback and accessible status labels.

**[Installation and user guide](food-tracker/README.md)** · [Spreadsheet schema](food-tracker/SCHEMA.md) · [Changelog](food-tracker/CHANGELOG.md)

## Privacy and ownership

The repository contains reusable code and public reference data only. Each person creates their own private spreadsheet and private web app deployment. There is no shared diary or centralized service operated by this project. Personal foods, recipes, diary entries, targets and deployment identifiers should never be committed or shared in issues.

Read the [security and privacy guidance](SECURITY.md) before deploying.

## Status

Early development (v0.3.1). The repository edition requires a fresh end-to-end installation test. Google account, internet access and Google service quotas apply. Food Tracker is not a medical device and does not provide medical advice.

## Licensing

- Original application code and documentation: [MIT](LICENSE).
- Adapted BLS food reference dataset: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), with attribution to Max Rubner-Institut. See [data attribution](food-tracker/data/README.md). The MIT license does not replace the data license.

## Contributing

Suggestions and bug reports are welcome once the repository is public. Use synthetic examples only; never attach your personal spreadsheet, health information or credentials. See [contribution guidance](CONTRIBUTING.md).
