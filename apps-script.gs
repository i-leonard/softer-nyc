function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (d.type === "share") {
    var s = ss.getSheetByName("Shares") || ss.insertSheet("Shares");
    if (s.getLastRow() === 0) s.appendRow(["Timestamp","Session","Name","Card","Choice 1","Choice 2","Answer","Show on screen"]);
    s.appendRow([new Date(), d.sid, d.name, d.card, d.choice1, d.choice2, d.text, true]);
  } else {
    var g = ss.getSheetByName("Get involved") || ss.insertSheet("Get involved");
    if (g.getLastRow() === 0) g.appendRow(["Timestamp","Session","Name","Email","What they do","Working on","Link","Directory","Submit a project","Beta test"]);
    g.appendRow([new Date(), d.sid, d.name, d.email, d.what, d.working, d.link, !!d.directory, !!d.project, !!d.beta]);
  }
  return ContentService.createTextOutput("ok");
}

function doGet() {
  var s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Shares");
  var rows = s ? s.getDataRange().getValues().slice(1) : [];
  var shares = rows.filter(function (r) { return String(r[7]).toUpperCase() !== "FALSE"; })
    .map(function (r) { return { card: r[3], choice1: r[4], choice2: r[5], text: r[6] }; });
  return ContentService.createTextOutput(JSON.stringify({ shares: shares })).setMimeType(ContentService.MimeType.JSON);
}
