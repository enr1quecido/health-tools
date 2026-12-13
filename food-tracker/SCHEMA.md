# Spreadsheet schema (empty template)

Create each tab with its exact name and paste its header row. Only Official Foods contains public reference data. Do not import someone's personal workbook.

| Tab | Header row (in column order) |
| --- | --- |
| Official Foods | Food ID; Food name; Calories (kcal/100 g); Fat (g/100 g); Carbohydrates (g/100 g); Sugars (g/100 g); Protein (g/100 g) |
| Custom Foods | Food ID; Food name; Calories (kcal/100 g); Fat (g/100 g); Carbohydrates (g/100 g); Sugars (g/100 g); Protein (g/100 g); Nutrition basis |
| Diary | Entry ID; Date; Food source; Food ID; Food name; Quantity (g); Calories (kcal); Fat (g); Carbohydrates (g); Sugars (g); Protein (g); Registered at |
| Targets | Metric; Daily target; Unit |
| Daily Totals | Reserved for future use |
| Settings | Key; Value |
| Recipes | Recipe ID; Recipe name; Finished weight (g); Created at; Updated at |
| Recipe Ingredients | Recipe ID; Ingredient ID; Food source; Food ID; Food name; Quantity (g); Calories (kcal); Fat (g); Carbohydrates (g); Sugars (g); Protein (g) |

Targets must contain exactly these five rows in this order; enter your own numeric targets in column B:

| Metric | Daily target | Unit |
| --- | --- | --- |
| Calories | | kcal |
| Fat | | g |
| Carbohydrates | | g |
| Sugars | | g |
| Protein | | g |

Custom Foods column H: blank for weight-based foods, portion for whole-meal nutrition. Diary column L stores the registration timestamp. Leave all personal data tabs empty initially. Daily Totals, Settings and recipe tabs are not required by the current runtime.

## Optional setup helper

Copy `Setup.gs` into your Apps Script project, configure the `SPREADSHEET_ID` Script property, and run `setupFoodTracker` manually from the Apps Script editor. It creates missing tabs and headers and seeds empty targets without overwriting existing rows. It does not import the reference CSV. Run this only against your intended private spreadsheet.
