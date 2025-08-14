# 🏢 Udyam Registration (Step 1 & Step 2) – Web Scraping & Form UI

This project replicates the **first two steps** of the [Udyam Registration Portal](https://udyamregistration.gov.in/UdyamRegistration.aspx), including **form field scraping**, **responsive UI**, **real-time validation**, and **data storage** using PostgreSQL.

---

## 📌 Overview
The system is divided into two parts:

1. **Frontend** – Built with React (Vite) + Tailwind CSS, renders a mobile-first, responsive form dynamically based on scraped schema.
2. **Backend** – Built with Node.js, Express, Prisma, and Puppeteer. Scrapes Udyam form fields, validates inputs, and stores submissions in PostgreSQL.

---

## 🗂 Project Structure
```
project-root/
│
├── backend/        # Node.js + Express + Prisma + Puppeteer
│   ├── package.json
│   ├── prisma/
│   ├── src/
│   └── .env
│
└── frontend/       # React + Vite + Tailwind CSS
    ├── package.json
    ├── src/
    └── public/
```
> Backend runs at **http://localhost:5000** and Frontend at **http://localhost:5173**.

---

## ⚙️ Tech Stack
### **Frontend**
- React 19 (Vite)
- Tailwind CSS
- Axios

### **Backend**
- Node.js + Express
- Puppeteer (Web Scraping)
- Prisma ORM
- PostgreSQL
- CORS & Body-Parser for API handling

---

## 🚀 Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone <repo-url>
cd <repo-folder>
```

---

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

#### Configure Environment Variables
Create a `.env` file in **backend**:
```env
DATABASE_URL="postgresql://<username>:<password>@localhost:5432/<database_name>?schema=public"
PORT=5000
```
Replace `<username>`, `<password>`, and `<database_name>` with your PostgreSQL credentials.

#### Setup Prisma & Database
```bash
npx prisma migrate dev --name init
npx prisma generate
```

#### Run the Backend
```bash
npm start
```
Backend will run at: **http://localhost:5000**

---

### 3️⃣ Frontend Setup
```bash
cd ../frontend
npm install
```

#### Configure API URL
(Optional) Create a `.env` in **frontend**:
```env
VITE_API_URL=http://localhost:5000
```

#### Run the Frontend
```bash
npm run dev
```
Frontend will run at: **http://localhost:5173**

---

## 🔌 API Endpoints

| Method | Endpoint     | Description                              |
|--------|--------------|------------------------------------------|
| GET    | `/fields`    | Fetch scraped form fields (Step 1 & 2)    |
| POST   | `/submit`    | Validate form data & store in database    |

> **Validation:** Include PAN format `^[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}$` and Aadhaar basic digit checks on both frontend & backend.

---

## 🛠 Features
- **Web Scraping:** Extracts Udyam form fields, labels, validation rules (PAN/Aadhaar formats).
- **Dynamic Form Rendering:** Fields are generated from scraped JSON schema.
- **Validation:** Real-time checks for PAN & Aadhaar formats.
- **Responsive UI:** Works seamlessly on mobile and desktop.
- **Database Integration:** Stores submissions in PostgreSQL.
- **REST API:** Fully functional backend endpoints for integration.

---

## 🧪 Testing
(If implemented)
```bash
npm test
```

---

## 📦 Deployment (Optional)
- **Frontend:** Deploy to Vercel / Netlify
- **Backend:** Deploy to Heroku / Railway
- **Database:** Supabase / Railway PostgreSQL

---

## 🔐 Notes
- Do **NOT** commit your `.env` files. Use the provided `*.env.example` templates.
- Ensure PostgreSQL is running locally and the `DATABASE_URL` is correct.
- Puppeteer may require additional dependencies on some Linux servers.

---

## 📜 License
This project is licensed under the ISC License.
