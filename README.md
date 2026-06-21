# 🚀 Modern Product Inventory Dashboard

A sleek, premium, and responsive **Product Management & Inventory System** built using Node.js, Express, EJS, and MongoDB. Featuring a modern glassmorphism dark-mode UI, smooth animations, and full CRUD operations.

---

## 📸 Preview

![Dashboard Screenshot](assets/dashboard.png)

---

## ✨ Features

- **🌐 Live Dashboard**: Displays all products dynamically in a structured, modern tablescape.
- **⚡ Quick Add Form**: Responsive input form with instant addition of products to the MongoDB database.
- **📝 Complete CRUD Operations**:
  - **Create**: Add new products with Name, Category, Company, Price, and Stock details.
  - **Read**: Fetch and display all product data dynamically.
  - **Update**: Edit product details in a dedicated form populated with existing values.
  - **Delete**: Remove products from the inventory instantly.
- **🎨 Premium Aesthetics**:
  - Deep dark theme with glassmorphic cards (`backdrop-filter`).
  - Sleek linear-gradients (`#0f172a` to `#1e293b` & `#00c6ff` to `#0072ff`).
  - Google Font integrated (`Poppins`).
  - Smooth micro-interactions and transitions.

---

## 🛠️ Tech Stack

- **Backend**: [Node.js](https://nodejs.org/), [Express.js](https://expressjs.com/)
- **Frontend**: [EJS (Embedded JavaScript)](https://ejs.co/), Vanilla CSS3 (Custom animations & responsive grids)
- **Database**: [MongoDB](https://www.mongodb.com/), [Mongoose ODM](https://mongoosejs.com/)

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v14+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on port `27017`)

### Installation & Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/princecherry9905/product-project.git
   cd product-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local MongoDB database** (if not already running).

4. **Run the application:**
   ```bash
   npm start
   ```

5. **Open in browser:**
   Go to [http://localhost:8000](http://localhost:8000)

---

## 📂 Project Structure

```text
├── assets/
│   └── dashboard.png        # Application Preview Screenshot
├── views/
│   ├── index.ejs            # Main Dashboard template (List & Add form)
│   └── edit.ejs             # Edit product template
├── server.js                # Express Server, Mongoose connection & API Routes
├── package.json             # NPM dependencies & start script
└── README.md                # Project documentation
```
