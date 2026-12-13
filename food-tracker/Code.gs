// Food Tracker v0.3.1 — repository edition.
// Set SPREADSHEET_ID in Project Settings > Script properties before deployment.
const TZ = 'Europe/Berlin';
function doGet(){return HtmlService.createHtmlOutputFromFile('Index').setTitle('Food Tracker').addMetaTag('viewport','width=device-width, initial-scale=1');}
function sheet_(name){const id=PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');if(!id)throw Error('Configure SPREADSHEET_ID in Script properties');const s=SpreadsheetApp.openById(id).getSheetByName(name);if(!s)throw Error('Missing sheet: '+name);return s;}
function rows_(name,n){const s=sheet_(name);return s.getLastRow()<2?[]:s.getRange(2,1,s.getLastRow()-1,n).getValues();}
function date_(v){return v instanceof Date?Utilities.formatDate(v,TZ,'yyyy-MM-dd'):String(v).slice(0,10);}
function today_(){return date_(new Date());}
// Serialize writes and retain request IDs to prevent duplicate diary entries.
function locked_(fn){const l=LockService.getScriptLock();l.waitLock(30000);try{return fn();}finally{l.releaseLock();}}
// Blank nutrient values are unknown, not zero. Custom meals may use portion values.
function foods_(){return ['Official Foods','Custom Foods'].flatMap(s=>rows_(s,s==='Custom Foods'?8:7).filter(r=>r[0]&&r[1]).map(r=>({source:s,id:String(r[0]),name:String(r[1]),values:r.slice(2,7).map(v=>typeof v==='number'?v:null),portion:s==='Custom Foods'&&r[7]==='portion'})));}
function bootstrap(){return {foods:foods_(),today:today_(),targets:rows_('Targets',3).map(r=>({name:r[0],value:typeof r[1]==='number'?r[1]:null,unit:r[2]}))};}
function day(date){if(!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('Invalid date');const entries=rows_('Diary',12).filter(r=>date_(r[1])===date).map(r=>({id:String(r[0]),name:r[4],grams:r[5]===''?null:r[5],values:r.slice(6,11).map(v=>typeof v==='number'?v:null),timestamp:r[11] instanceof Date?Utilities.formatDate(r[11],TZ,'HH:mm'):null}));return {entries,totals:Array.from({length:5},(_,i)=>entries.some(e=>e.values[i]===null)?null:entries.reduce((a,e)=>a+e.values[i],0))};}
// Store nutrition snapshots so later changes to the food catalog do not alter the diary.
function addEntry(p){return locked_(()=>{if(!/^[a-zA-Z0-9-]{10,80}$/.test(p.requestId)||!/^\d{4}-\d{2}-\d{2}$/.test(p.date)||!Number.isFinite(p.grams)||p.grams<=0||p.grams>10000)throw Error('Invalid entry');if(rows_('Diary',1).some(r=>r[0]===p.requestId))return day(p.date);const f=foods_().find(f=>f.id===p.id&&f.source===p.source);if(!f)throw Error('Food not found');const sheet=sheet_('Diary');const header=sheet.getRange(1,12);if(!header.getValue())header.setValue('Registered at');else if(header.getValue()!=='Registered at')throw Error('Diary column L is already in use');sheet.appendRow([p.requestId,p.date,f.source,f.id,f.name,f.portion?'':p.grams,...f.values.map(v=>v===null?'':f.portion?v:v*p.grams/100),new Date()]);sheet.getRange(sheet.getLastRow(),12).setNumberFormat('dd.MM.yyyy HH:mm:ss');return day(p.date);});}
function deleteEntry(id,date){return locked_(()=>{const s=sheet_('Diary');const i=rows_('Diary',2).findIndex(r=>String(r[0])===id&&date_(r[1])===date);if(i<0)throw Error('Entry not found');s.deleteRow(i+2);return day(date);});}
// Save the whole-portion meal to the catalog and diary in one locked operation.
// A retry can recover a catalog entry created before an interrupted diary write.
function addCustom(p){return locked_(()=>{
const name=String(p.name||'').trim();
if(!/^[a-zA-Z0-9-]{10,80}$/.test(p.requestId)||!/^\d{4}-\d{2}-\d{2}$/.test(p.date)||!name||name.length>200||/^[=+@-]/.test(name)||!Array.isArray(p.values)||p.values.length!==5||p.values.some(v=>!Number.isFinite(v)||v<0)||p.values[3]>p.values[2])throw Error('Check meal name and nutrition values');
const custom=sheet_('Custom Foods'), diary=sheet_('Diary');
const header=custom.getRange(1,8);if(!header.getValue())header.setValue('Nutrition basis');else if(header.getValue()!=='Nutrition basis')throw Error('Custom Foods column H is already in use');
const dh=diary.getRange(1,12);if(!dh.getValue())dh.setValue('Registered at');else if(dh.getValue()!=='Registered at')throw Error('Diary column L is already in use');
const id='meal-'+p.requestId;
let food=foods_().find(f=>f.source==='Custom Foods'&&f.id===id);
if(!food){custom.appendRow([id,name,...p.values,'portion']);food={source:'Custom Foods',id,name,values:p.values,portion:true};}
if(!rows_('Diary',1).some(r=>String(r[0])===p.requestId)){diary.appendRow([p.requestId,p.date,food.source,id,food.name,'',...food.values,new Date()]);diary.getRange(diary.getLastRow(),12).setNumberFormat('dd.MM.yyyy HH:mm:ss');}
return {food,day:day(p.date)};
});}
