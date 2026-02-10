# 🛍️ Gift Card Availability Project

## 📌 Overview
This project identifies **offline gift card brands available in shopping malls** using only the provided datasets:
- A list of 1252 shopping malls
- Store directories for each mall
- A list of offline gift card brands with known variations

Since store names often vary (e.g., *Titan World – Orion Mall* vs *Titan*), exact matching doesn’t work.  
We use **normalization + fuzzy matching** to detect brand presence and save results into MongoDB.

---

## 🎯 Objectives
- For each mall, determine which offline gift card brands are present.
- Save one record per mall into the database:
  - Mall Name
  - City
  - State
  - List of products (brand name, product ID, store name)
- Skip malls with no matching brands.
- Ensure **accuracy > speed**.

---

## 🛠️ Tech Stack
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Frontend:** React (Vite), TailwindCSS
- **Data Processing:** `xlsx` for Excel parsing, `string-similarity` for fuzzy matching

---

## 📂 Project Structure
giftcard-project/
│
├── backend/
│   ├── server.js              # Express server entry point
│   ├── models/Mall.js         # MongoDB schema
│   ├── controllers/mallController.js # Business logic
│   ├── routes/mallRoutes.js   # API routes
│   ├── utils/
│   │   ├── matcher.js         # Normalization + fuzzy matching
│   │   └── loadBrands.js      # Load brand list from Excel
│   └── scripts/processAllMalls.js # Batch processor for all malls
│   └── data/
│       ├── malls.json         # Mall list with directories
│       └── brands.xlsx        # Brand list with variations
│
├── frontend/ (React + Vite + Tailwind)
│   ├── src/
│   │   ├── api.js             # Axios API helper
│   │   ├── components/
│   │   │   └── MallDashboard.jsx # Dashboard UI
│   │   └── App.jsx
│   └── tailwind.config.js
│
└── README.md

Code

---

## ⚙️ Setup Instructions

### 1. Backend
```bash
cd backend
npm install
Create .env file:

Code
MONGO_URI=mongodb://localhost:27017/giftcarddb
Run server:

bash
node server.js
Batch Processing
To process all malls at once:

bash
node scripts/processAllMalls.js
2. Frontend
bash
cd frontend
npm install
npm run dev
Open http://localhost:5173 (localhost in Bing) in your browser.

📊 Features
Backend

Normalizes store names

Fuzzy matches against brand list

Deduplicates brands per mall

Saves results into MongoDB

Batch processor for all malls

Frontend

Dashboard showing malls + matched brands

Loading spinner while fetching

Search bar (mall, city, state, brand)

Clean Tailwind styling

✅ Example Output
json
{
  "mallName": "Orion Mall",
  "city": "Bengaluru",
  "state": "Karnataka",
  "products": [
    {
      "brandName": "Titan",
      "productId": "0",
      "storeName": "Titan World - Brigade Orion Mall, Bengaluru"
    },
    {
      "brandName": "The Body Shop",
      "productId": "1",
      "storeName": "The Body Shop"
    }
  ]
}
📌 Submission Notes
✔ Uses only provided data (no external sources).

✔ Handles store name variations.

✔ Each mall = one record, ≥1 product.

✔ No duplicate brands per mall.

✔ Results saved in MongoDB.

✔ Code stored in GitHub with clear structure.
