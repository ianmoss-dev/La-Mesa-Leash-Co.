// ============================================================
//  GOOGLE APPS SCRIPT — Eef's Apps (Pizza Palloza + Dog Walking)
//  Paste this into ONE Google Sheet's Apps Script editor.
//  It will write to two separate sheets (tabs) in the same file.
// ============================================================

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (data.action === "pizza") {
      // ---- Pizza Palloza ----
      var pizzaSheet = ss.getSheetByName("Pizza Orders");
      if (!pizzaSheet) {
        pizzaSheet = ss.insertSheet("Pizza Orders");
        pizzaSheet.appendRow(["Name", "Date Preference", "Time Preference", "Address", "Phone", "Venmo", "Submitted At"]);
        pizzaSheet.getRange(1, 1, 1, 7).setFontWeight("bold").setBackground("#c8001e").setFontColor("#ffffff");
      }
      pizzaSheet.appendRow([
        data.name,
        data.date,
        data.time,
        data.address,
        data.phone,
        data.venmo,
        data.at || new Date().toISOString()
      ]);
    }

    else if (data.action === "dog") {
      // ---- Dog Walking ----
      var dogSheet = ss.getSheetByName("Dog Bookings");
      if (!dogSheet) {
        dogSheet = ss.insertSheet("Dog Bookings");
        dogSheet.appendRow(["Name", "Pet Name", "Service", "Price", "Date", "Time", "Address", "Phone", "Venmo", "Notes", "Photo", "Status", "Submitted At"]);
        dogSheet.getRange(1, 1, 1, 13).setFontWeight("bold").setBackground("#2d6a4f").setFontColor("#ffffff");
      }
      dogSheet.appendRow([
        data.name,
        data.petName,
        data.service,
        "$" + data.price,
        data.date,
        data.time,
        data.address,
        data.phone,
        data.venmo,
        data.notes || "",
        data.photo || "none",
        "pending",
        data.at || new Date().toISOString()
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// This handles GET requests (just for testing the script is alive)
function doGet(e) {
  return ContentService
    .createTextOutput("✅ Eef's Apps Script is running!")
    .setMimeType(ContentService.MimeType.TEXT);
}
