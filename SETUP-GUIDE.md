# 🍕🐾 Eef's Apps — Setup Guide

---

## PART 1: Deploy to Netlify (5 minutes each)

### Pizza Palloza
1. Go to **https://netlify.com** → Sign up for a free account (use your Google or email)
2. From the dashboard, look for **"Deploy manually"** or drag-and-drop zone
3. Open your file explorer and find the **`pizza-palloza`** folder
4. Drag the entire **`pizza-palloza` folder** onto the Netlify page
5. Netlify will give you a URL like `https://random-name-123.netlify.app`
6. Click **Site Settings → Change site name** → rename it to something like `eefs-pizza-palloza`
7. Your final URL will be: `https://eefs-pizza-palloza.netlify.app` ✅

### Dog Walking App
1. Same process — drag the **`dog-walking`** folder onto Netlify
2. Rename the site to something like `eefs-dog-walking`
3. Your final URL: `https://eefs-dog-walking.netlify.app` ✅

**To make a QR code** for the dog walking app:
- Go to https://qr-code-generator.com
- Paste your Netlify URL
- Download the QR code image — done!

---

## PART 2: Google Sheets Sync (optional, ~10 minutes)

This is completely optional. The apps already save data locally in the browser.
Use this if you want orders to also appear in a Google Sheet automatically.

### Step 1: Create your Google Sheet
1. Go to **https://sheets.google.com**
2. Create a new blank spreadsheet
3. Name it something like **"Eef's Apps Data"**
4. Leave it open — you'll come back to it

### Step 2: Open Apps Script
1. In your Google Sheet, click the top menu: **Extensions → Apps Script**
2. A new tab will open with a code editor
3. You'll see some default code like `function myFunction() {}`
4. **Select all of it and delete it** (Ctrl+A, then Delete)

### Step 3: Paste the script
1. Open the file **`google-apps-script.js`** (included in this folder)
2. Copy all of its contents
3. Paste it into the Apps Script editor
4. Click the **💾 Save** button (or Ctrl+S)

### Step 4: Deploy as a Web App
1. Click the blue **"Deploy"** button in the top right
2. Select **"New deployment"**
3. Click the gear icon ⚙️ next to "Type" and select **"Web app"**
4. Fill in the settings:
   - **Description:** Eef's Apps
   - **Execute as:** Me (your Google account)
   - **Who has access:** Anyone ← IMPORTANT! Must be set to "Anyone"
5. Click **"Deploy"**
6. Google will ask you to authorize — click through and approve it
7. You'll get a **Web App URL** — it looks like:
   `https://script.google.com/macros/s/LONG_RANDOM_ID/exec`
8. **Copy that URL** — you'll need it next

### Step 5: Connect the apps
**For Pizza Palloza:**
1. Open your Pizza Palloza site
2. Click **"Admin access"** → enter password: `eef2024`
3. Scroll to **"Google Sheets Sync"**
4. Paste your Web App URL and click **Save**

**For Dog Walking:**
1. Open your Dog Walking site
2. Click **"Admin access"** → enter password: `eef2024`
3. Paste your Web App URL and click **Save**

From now on, every new order/booking will automatically appear in your Google Sheet in a new tab called "Pizza Orders" or "Dog Bookings". ✅

---

## App Passwords

Both apps use the admin password: **`eef2024`**

To change it, open the `index.html` file in a text editor (like Notepad or TextEdit),
search for `ADMIN_PWD`, and change the value in quotes.

---

## FAQ

**Q: If I close the browser, will the data disappear?**
A: No! Data is saved in your browser's local storage, so it persists between sessions
   as long as you use the same browser on the same device.
   For extra safety, set up Google Sheets sync (Part 2 above).

**Q: Can I share the admin view with someone else?**
A: Yes — just share your Netlify URL + the password. Anyone with both can access admin.

**Q: How do I update the apps later?**
A: Make changes to the `index.html` file, then re-drag the folder to Netlify.
   Netlify will ask if you want to update the existing site — click yes.

**Q: What if the Netlify URL gets long or ugly?**
A: Go to Netlify → Site Settings → Change Site Name to something short and memorable.

---

## Need Help?
If something isn't working, the most common issues are:
- Google Apps Script: make sure "Who has access" is set to **Anyone** (not "Anyone with link")
- Netlify: make sure you're dragging the **folder**, not just the index.html file
