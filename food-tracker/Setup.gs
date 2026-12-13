// Optional blank spreadsheet template generator.
// Run manually from the Apps Script editor after configuring SPREADSHEET_ID.
// Existing populated rows are never overwritten.
function setupFoodTracker(){
  const id=PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if(!id)throw Error('Configure SPREADSHEET_ID first');
  const db=SpreadsheetApp.openById(id);
  const food=['Food ID','Food name','Calories (kcal/100 g)','Fat (g/100 g)','Carbohydrates (g/100 g)','Sugars (g/100 g)','Protein (g/100 g)'];
  const nutrition=['Calories (kcal)','Fat (g)','Carbohydrates (g)','Sugars (g)','Protein (g)'];
  const schemas={
    'Official Foods':food,
    'Custom Foods':[...food,'Nutrition basis'],
    'Diary':['Entry ID','Date','Food source','Food ID','Food name','Quantity (g)',...nutrition,'Registered at'],
    'Targets':['Metric','Daily target','Unit'],
    'Daily Totals':[],
    'Settings':['Key','Value'],
    'Recipes':['Recipe ID','Recipe name','Finished weight (g)','Created at','Updated at'],
    'Recipe Ingredients':['Recipe ID','Ingredient ID','Food source','Food ID','Food name','Quantity (g)',...nutrition]
  };
  // Preflight existing headers before writing anything.
  for(const [name,headers] of Object.entries(schemas)){
    const s=db.getSheetByName(name);
    if(!s||!s.getLastRow()||!headers.length)continue;
    const existing=s.getRange(1,1,1,headers.length).getValues()[0];
    if(headers.some((h,i)=>existing[i]!==h))throw Error('Unexpected header in '+name+'; no data overwritten');
  }
  for(const [name,headers] of Object.entries(schemas)){
    const s=db.getSheetByName(name)||db.insertSheet(name);
    if(s.getLastRow()===0&&headers.length){
      s.getRange(1,1,1,headers.length).setValues([headers]).setFontWeight('bold').setWrap(true);
      s.setFrozenRows(1);
    }
    if(name==='Targets'&&s.getLastRow()===1){
      s.getRange(2,1,5,3).setValues([['Calories','','kcal'],['Fat','','g'],['Carbohydrates','','g'],['Sugars','','g'],['Protein','','g']]);
    }
  }
  db.setSpreadsheetTimeZone('Europe/Berlin');
  db.setSpreadsheetLocale('de_DE');
}
