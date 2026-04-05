# 💰 Finance Tracking System (SaaS Application)

A full-stack financial management system that allows users to track income and expenses, analyze financial data, and manage records with role-based access.

---

# 🚀 Features

## 🔹 Financial Records Management

* Create, Read, Update, Delete (CRUD) transactions
* Fields:

  * Amount
  * Type (Income / Expense)
  * Category
  * Date
  * Notes
* Filtering:

  * By type
  * By category
  * By date range

---

## 📊 Analytics & Insights

* Total Income
* Total Expense
* Current Balance
* Category-wise breakdown (Pie Chart)
* Monthly summary (Bar Chart)
* Recent activity tracking

---

## 🔐 Role-Based Access Control (RBAC)

| Role    | Permissions                        |
| ------- | ---------------------------------- |
| Viewer  | View records & analytics           |
| Analyst | View + filter + analytics          |
| Admin   | Full access (CRUD + import/export) |

---

## 📁 Import / Export

* Import transactions via CSV
* Export data as:

  * CSV
  * JSON

---

## 🌐 API Features

* RESTful APIs (Django REST Framework)
* Token-based authentication
* Filtering, search, ordering
* Pagination support

---

## 🎨 Frontend (React + Tailwind)

* SaaS-style UI (glassmorphism + gradients)
* Dashboard with summary cards
* Transaction management UI
* Analytics dashboard (charts)
* Role-based UI restrictions
* Responsive design

---

# 🏗️ Tech Stack

## Backend

* Python
* Django
* Django REST Framework
* MySQL

## Frontend

* React (Vite)
* Tailwind CSS
* Framer Motion
* Recharts

---

# ⚙️ Setup Instructions

## 🔹 Backend Setup

```bash
git clone <your-repo-url>
cd finance_tracker

python -m venv venv
venv\Scripts\activate   # Windows

pip install -r requirements.txt

python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

---

## 🔹 Frontend Setup

```bash
cd finance-frontend

npm install
npm run dev
```

---

# 🔐 Authentication

* Login API returns:

  * Token
  * Role
* Token is stored in localStorage
* All API requests use:

```
Authorization: Token <your_token>
```

---

# 📡 API Endpoints

## 🔹 Auth

* POST `/api/users/login/`
* POST `/api/users/register/`

## 🔹 Transactions

* GET `/api/transactions/`
* POST `/api/transactions/`
* PUT `/api/transactions/{id}/`
* DELETE `/api/transactions/{id}/`

## 🔹 Filters

```
/api/transactions/?type=income&category=food&start_date=2024-01-01&end_date=2024-12-31
```

## 🔹 Import / Export

* POST `/api/transactions/import_csv/`
* GET `/api/transactions/export_csv/`
* GET `/api/transactions/export_json/`

## 🔹 Analytics

* GET `/api/analytics/summary/`
* GET `/api/analytics/category/`
* GET `/api/analytics/monthly/`
* GET `/api/analytics/recent/`

---

# 🧪 How to Test

## 🔹 Using Postman

1. Login → get token
2. Add token in headers:

```
Authorization: Token <token>
```

3. Test CRUD APIs

---

## 🔹 Using Frontend

1. Register / Login
2. Add transactions
3. Apply filters
4. View analytics dashboard
5. Import/export data

---

# ⚠️ Assumptions Made

* Each user can only access their own transactions
* Role is stored in user model
* CSV format must match:

```
amount,category,type,date
```

* Dates are expected in `YYYY-MM-DD` format
* Token-based authentication is sufficient (no refresh tokens)

---

# 🧠 Design Decisions

* Used **services layer** for business logic separation
* Implemented **custom permissions** for RBAC
* Used **React Context** for global auth state
* Built reusable UI components (Button, Card, Input)
* Applied **clean architecture** (components, utils, hooks)

---

# 🚨 Error Handling

* Centralized exception handler (backend)
* Validation at serializer level
* Frontend error handling with toast notifications

---

# 📈 Future Improvements

* JWT + refresh token support
* Dark mode
* Advanced analytics (trend lines, forecasting)
* Notifications system
* Deployment (Docker + AWS)

---

# 🏆 Project Status

✅ Fully functional
✅ Production-ready architecture
✅ Clean UI/UX
✅ Role-based access implemented

---

# 👨‍💻 Author

**Swaroop**

---

# ⭐ Conclusion

This project demonstrates:

* Full-stack development
* Backend API design
* Frontend UI/UX
* Authentication & authorization
* Data analytics

---

👉 Ready for production-level enhancement and deployment.
