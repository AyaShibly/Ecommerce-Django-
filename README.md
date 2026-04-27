# Nea Skincare E-Commerce

A full-stack skincare e-commerce platform built with Django REST Framework for the backend and Next.js for the frontend.

This project includes:
- a customer-facing storefront
- JWT authentication
- product catalog, cart, checkout, orders, reviews, and contact form
- a skincare quiz with rule-based recommendations
- a custom admin dashboard for staff/admin users

## Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT
- django-cors-headers
- SQLite

### Frontend
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## Main Features

- User registration and login
- JWT-based authentication
- Product listing and product detail pages
- Product reviews
- Cart and checkout
- Discount codes
- Order history and order tracking
- Contact form
- Skincare quiz with personalized product recommendations
- Custom admin dashboard for:
  - users
  - products
  - orders
  - messages
  - quiz content
  - discount codes

## Project Structure

```text
skincare-ecommerce/
├── backend/
│   ├── cart/
│   ├── config/
│   ├── contact/
│   ├── dashboard/
│   ├── media/
│   ├── orders/
│   ├── products/
│   ├── quiz/
│   ├── users/
│   └── manage.py
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── services/
│   │   ├── store/
│   │   └── types/
│   └── package.json
└── README.md
```

## Backend Setup

Open a terminal in the project root, then:

```powershell
cd backend
.\venv\Scripts\activate
python manage.py migrate
python manage.py runserver
```

Backend runs on:

```text
http://127.0.0.1:8000
```

## Frontend Setup

Open a new terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

## Environment Variables

### Frontend

Create:

```text
frontend/.env.local
```

with:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

### Backend

The backend already supports environment variables in `backend/config/settings.py`.

Optional environment variables:

```env
DJANGO_SECRET_KEY=your-secret-key
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

## Database and Seed Data

The local SQLite database file is ignored in Git, so after cloning the project you should run migrations.

To load demo data after cloning:

```powershell
cd backend
.\venv\Scripts\activate
python manage.py migrate
python manage.py seed_demo
```

This command seeds:
- the current Nea product catalog
- demo admin, staff, and customer accounts
- demo addresses
- reviews
- quiz results
- contact messages
- discount codes
- sample cart data
- sample orders

Demo accounts:

```text
Admin: demo_admin / AdminPass123!
Staff: support_staff / StaffPass123!
Customer: demo_customer / DemoPass123!
```

## Admin Access

### Django Admin

Backend admin:

```text
http://127.0.0.1:8000/admin/
```

Create a superuser:

```powershell
cd backend
.\venv\Scripts\activate
python manage.py createsuperuser
```

### Custom Frontend Admin Dashboard

Frontend admin:

```text
http://localhost:3000/admin
```

Staff/admin users can manage:
- products
- users
- orders
- messages
- quiz content
- discount codes

## Useful Commands

### Backend checks

```powershell
cd backend
.\venv\Scripts\activate
python manage.py check
python manage.py test
```

### Frontend production build

```powershell
cd frontend
npm run build
```

## How to Upload This Project to GitHub

If this project is not already connected to a GitHub repository:

### 1. Initialize Git

```powershell
git init
```

### 2. Add files

```powershell
git add .
```

### 3. Create your first commit

```powershell
git commit -m "Initial commit"
```

### 4. Create a repository on GitHub

Create a new empty repository on GitHub, then copy its URL.

Example:

```text
https://github.com/your-username/nea-skincare-ecommerce.git
```

### 5. Connect your local project to GitHub

```powershell
git branch -M main
git remote add origin https://github.com/your-username/nea-skincare-ecommerce.git
git push -u origin main
```

If the remote already exists:

```powershell
git remote set-url origin https://github.com/your-username/nea-skincare-ecommerce.git
git push -u origin main
```

## Notes Before Pushing

- Do not push your virtual environment folder
- Do not push `db.sqlite3`
- Do not push private secrets
- Keep `frontend/.env.local` local unless you intentionally want to share it

The current `.gitignore` already protects the main local-only files.

## Customer and Admin URLs

### Customer
- Home: `http://localhost:3000`
- Shop: `http://localhost:3000/shop`
- Quiz: `http://localhost:3000/quiz`

### Admin
- Custom admin dashboard: `http://localhost:3000/admin`
- Django admin: `http://127.0.0.1:8000/admin/`

## Summary

This project is a portfolio-ready skincare e-commerce system with a modern frontend, a structured Django API backend, a quiz recommendation system, and both Django Admin and a custom admin dashboard for store management.
