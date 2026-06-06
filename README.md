# 📋 LeadFlow CRM — Mini Client Lead Management System

A fully functional **Mini CRM** built with **React + Vite** to manage client leads generated from website contact forms. Developed as part of the **Future Interns Internship Program (Task 2)**.

---

## 🚀 Features

- 🔐 **Secure Admin Login** — access-controlled dashboard (username: `admin`, password: `crm123`)
- 📋 **Lead Listing** — displays name, email, source, status, notes, and date
- 🔄 **Status Management** — cycle leads through `New → Contacted → Converted` with one click
- ✏️ **Add / Edit Leads** — modal form with full field support
- 🗑️ **Delete Leads** — confirmation dialog to prevent accidental deletion
- 🔍 **Search & Filter** — real-time search by name/email + filter by status
- 📊 **Stats Dashboard** — live count cards for each status

---

## 🛠️ Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Frontend | React 18, Vite          |
| Styling  | Inline CSS + CSS vars   |
| State    | React useState (client) |
| Fonts    | Google Fonts (Syne, DM Sans) |

> **Note:** This is a frontend-only implementation. In a production environment, the state layer would be replaced with REST API calls to a **Node.js / Express** backend connected to a **MongoDB or MySQL** database.

---

## 📁 Project Structure

```
LeadFlow-CRM/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx           → App entry point
    ├── App.jsx            → Root component, global state & logic
    ├── index.css          → Global styles
    ├── constants.js       → Shared data (statuses, sources, sample leads)
    └── components/
        ├── Badge.jsx          → Colored status pill
        ├── LoginScreen.jsx    → Secure admin login gate
        ├── StatsBar.jsx       → 4-card summary stats
        ├── LeadsTable.jsx     → Main data table
        ├── LeadModal.jsx      → Add / Edit modal form
        └── DeleteConfirm.jsx  → Delete confirmation dialog
```

---

## ⚙️ Setup & Run

```bash
# 1. Clone the repo
git clone https://github.com/sureshagirishetty/leadflow-crm.git
cd leadflow-crm

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Build for production
npm run build
```

---

## 🔑 Demo Credentials

| Field    | Value    |
|----------|----------|
| Username | `admin`  |
| Password | `crm123` |

---

## 📚 Skills Demonstrated

- React component architecture (props, state, lifting state up)
- CRUD operations in a stateful frontend application
- Reusable component design patterns
- Form handling and validation in React
- Conditional rendering and modal management
- Array methods: `.map()`, `.filter()`, `.reduce()`
- Business workflow implementation (lead pipeline)

---

*Built by [Suresh Agirishetty](https://github.com/sureshagirishetty) | Future Interns Task 2*
