# Native Sharing from Salesforce (LWC + Web Share API)

A lightweight Lightning Web Component (LWC) that adds **one-tap native sharing** for Salesforce records using the **Web Share API** — no Apex required.

![Share Button Example](docs/banner.png) <!-- Optional: add screenshot or banner -->

---

## 📌 Features
- **One-tap record sharing** directly from Salesforce
- **Mobile-first** — uses device’s native share sheet
- **No Apex** — entirely client-side
- Works with any Salesforce object (just change the imported field)

---

## 📂 Project Structure
force-app/
└── main/
└── default/
└── lwc/
└── recordSharer/
├── recordSharer.html
├── recordSharer.js
├── recordSharer.js-meta.xml
└── recordSharer.css (optional)


---

## 🚀 Deployment

### 1. Prerequisites
- Salesforce CLI (**sf**) installed — [Install Guide](https://developer.salesforce.com/tools/salesforcecli)
- Authenticated org (Sandbox or Dev Hub)

### 2. Deploy to Your Org
```bash
# Login (Sandbox example)
sf org login web --alias mySandbox --instance-url https://test.salesforce.com

# Deploy the LWC
sf project deploy start --target-org mySandbox --source-dir force-app


### Adding to a Record Page

Go to Lightning App Builder
Setup → App Builder → New → Record Page

Select the Object & Template

Choose your target object (e.g., Opportunity)

Select a page template

Add Standard Record Detail

Drag Record Detail into the main content region

(Optional) Add Highlights Panel to the header

Add the Share Component

Drag RecordSharer into a side region or below details

Save & Activate

Set as Org Default or assign to Profiles/Apps


🛠️ Adding to a Record Page

Go to Lightning App Builder
Setup → App Builder → New → Record Page

Select the Object & Template

Choose your target object (e.g., Opportunity)

Select a page template

Add Standard Record Detail

Drag Record Detail into the main content region

(Optional) Add Highlights Panel to the header

Add the Share Component

Drag RecordSharer into a side region or below details

Save & Activate

Set as Org Default or assign to Profiles/Apps

🔄 Changing the Target Object

Update the NAME_FIELD import in recordSharer.js:

// Example for Account
import NAME_FIELD from '@salesforce/schema/Account.Name';


Redeploy:
sf project deploy start --target-org mySandbox --source-dir force-app

📄 License
This project is licensed under the MIT License.

🤝 Contributing
Pull requests welcome! Please fork this repository and submit a PR for any improvements or fixes.