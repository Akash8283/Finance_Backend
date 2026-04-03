# 📊 Finance Data Processing & Access Control Backend

## 🚀 Overview

This project is a backend system for a finance dashboard that manages financial records and enforces role-based access control.

It provides APIs for:

* User management
* Financial transaction management
* Dashboard analytics (aggregated data)
* Role-based authorization

The system is designed with clean architecture principles focusing on scalability, maintainability, and clarity.

---

## 🧠 Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* Nodemon (development)

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <https://github.com/Akash8283/Finance_Backend>
cd finance-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

### 4. Run the server

```bash
npm run dev
```

Server will start at:

```
http://localhost:3000
```

---

## 🔐 Authentication & Authorization

This project uses **mock authentication** for simplicity.

### Headers Required:

```http
x-user-id: <MongoDB User ID>
x-user-role: admin | analyst | viewer
```

### Roles:

* **Admin** → Full access (CRUD operations)
* **Analyst** → Read + analytics access
* **Viewer** → Read-only access

---

## 📦 API Endpoints

### 👤 User APIs

#### Create User

```http
POST /api/users
```

**Headers:**

```http
x-user-role: admin
```

**Body:**

```json
{
  "name": "Akash",
  "email": "akash@example.com",
  "role": "admin"
}
```

---

#### Get Users

```http
GET /api/users
```

**Access:** Admin, Analyst

---

---

### 💰 Transaction APIs

#### Create Transaction

```http
POST /api/transactions
```

**Access:** Admin

**Body:**

```json
{
  "amount": 5000,
  "type": "income",
  "category": "salary",
  "date": "2026-04-03"
}
```

---

#### Get Transactions (with filters)

```http
GET /api/transactions?type=income&category=salary&startDate=2026-01-01&endDate=2026-12-31
```

**Access:** All roles

---

#### Update Transaction

```http
PUT /api/transactions/:id
```

**Access:** Admin (owner only)

---

#### Delete Transaction

```http
DELETE /api/transactions/:id
```

**Access:** Admin (owner only)

---

---

### 📊 Dashboard APIs

#### Summary

```http
GET /api/transactions/summary
```

Returns:

* Total income
* Total expenses

---

#### Category-wise Summary

```http
GET /api/transactions/summary/category
```

---

#### Monthly Trends

```http
GET /api/transactions/summary/trends
```

---

## 🔍 Features Implemented

* Role-Based Access Control (RBAC)
* Ownership-based data access
* Filtering (type, category, date range)
* Aggregation (summary, category, trends)
* Structured architecture (Controller → Service → Model)
* Error handling middleware
* Input validation

---

## ⚠️ Assumptions Made

* Authentication is mocked using request headers
* Users are pre-created or created via API
* Categories are stored as plain strings (no separate collection)
* Each transaction belongs to a single user
* No concurrency control (simplified for assignment)

---

## ⚖️ Trade-offs Considered

### 1. Mock Authentication

* Used headers instead of JWT for simplicity
* Trade-off: Not secure, but acceptable for demonstration

---

### 2. No Pagination

* Focused on core functionality
* Trade-off: May not scale for large datasets

---

### 3. No Separate Category Model

* Simplified schema design
* Trade-off: Less normalization, but faster development

---

### 4. Basic Validation

* Used manual validation instead of full schema validation
* Trade-off: Less strict, but easier to implement quickly

---

## 🧪 Testing

APIs were tested using Postman with different roles:

* Admin → full access
* Analyst → read + analytics
* Viewer → read-only

---

## 📈 Future Improvements

* JWT-based authentication
* Pagination & search
* Rate limiting
* Advanced validation (Zod/Joi)
* Caching for analytics
* Unit & integration tests

---

## 👨‍💻 Author

Akash K S
Full Stack Developer
