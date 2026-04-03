# Voters Registration Management System

A full-stack Database Management System demonstrating real-world data tracking, dynamic GUI interactivity, and automated SQL processing. Built as an academic project to digitize and manage the voter registration pipeline.

## 🚀 Key Features

* **Real-time Data Manipulation (DML):** Perform direct database inserts, updates, and deletes straight from the React dashboard via floating glass-morphism modals.
* **Smart Application Engine:** The backend automatically calculates a single voter's eligibility based on their Date of Birth and assigns them a generated registration application with 'Smart Remarks'.
* **Generative Mock Data:** Features a "Gen-AI Data Stream" button capable of instantly securely simulating hundreds of realistic, unique citizen records across multiple predefined polling stations for load demonstration.
* **SQL Integrity:** Includes rigorous SQL relational design with defined `FOREIGN KEY` constraints, cascading behaviors, and `UNIQUE` fields.

## 🛠️ Technology Stack

* **Frontend:** React.js, Tailwind CSS, Vite
* **Backend:** Node.js, Express.js
* **Database:** SQLite (Upgraded for zero-configuration local deployment from MySQL to ensure instant plug-and-play viewing).

## 📥 Installation & Running Locally

1. Clone this repository to your local machine.
2. Install all dependencies for both the frontend and backend:
   ```bash
   cd frontend
   npm install
   
   cd ../backend
   npm install
   ```
3. **Initialize the Database:**
   Start the backend server. Since it uses auto-generating SQLite architecture, the `setup_sqlite.js` script will automatically create `database.sqlite` and seed it with baseline schemas on its first run smoothly.
   ```bash
   npm run dev
   ```
4. **Start the Frontend:**
   Open a second terminal window.
   ```bash
   cd frontend
   npm run dev
   ```
5. Navigate to `http://localhost:5173` in your browser.

## 🗄️ Core Database Architecture
The backend operations execute complex `LEFT JOIN` algorithms to cross-reference constraints. The schema natively involves:
- `VOTER`
- `POLLING_STATION`
- `ELECTION`
- `CANDIDATE`
- `REGISTRATION_APPLICATION`
- `VOTE`

---
*Created by Divyesh Sadhasivam (Reg: 24BAI1252)*
