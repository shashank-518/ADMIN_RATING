
# ⭐ Store Rating & Review Management System  

A complete **role-based rating platform** where users can rate stores, store owners can monitor ratings, and admins can manage the entire system.

---

## 📸 Sample Screenshots



### 🔐 ADMIN PANEL 
![USER STORE](https://res.cloudinary.com/dgifxppyp/image/upload/v1765567156/Screenshot_2025-12-13_002806_avv1ex.png)
# ⭐ Store Rating & Review Management System  

A complete **role-based rating platform** where users can rate stores, store owners can monitor ratings, and admins can manage the entire system.

---

## 📸 Sample Screenshots



### 🔐 LIST OF STORES
![Login Page](https://res.cloudinary.com/dgifxppyp/image/upload/v1765566745/Screenshot_2025-12-13_002708_akczi8.png)

### 🏪 Owner Dashboard  
![Owner Dashboard](https://res.cloudinary.com/dgifxppyp/image/upload/v1765567248/Screenshot_2025-12-13_002838_bjzcdt.png)

### 👑 Admin User Management  
![USER STORE](https://res.cloudinary.com/dgifxppyp/image/upload/v1765566953/Screenshot_2025-12-13_002825_lazmud.png)

---

# 📌 Project Overview  

This project includes **three roles** with separate dashboards and capabilities.

---

## 👤 User  
- View all available stores  
- Submit ratings for stores  
- Update existing ratings  
- Fully responsive UI  
- Dark/Light mode support  

---

## 🏪 Store Owner  
- Dashboard showing:  
  - Store Name  
  - Average Rating  
  - Total Ratings  
- View list of users who rated their store  
- Update password  
- View personal profile  
- Sidebar menu  
- Theme toggle  

---

## 👑 Admin  
- Add users (Admin / Owner / User)  
- Add stores  
- Manage all users  
- Manage all stores  
- Filter users by: Name, Email, Address, Role  
- Dashboard showing:  
  - Total Users  
  - Total Stores  
  - Total Ratings  

---

# 🧱 Main Features

### 🔐 Authentication  
- Login & Signup  
- JWT-based authentication  
- Auto logout after **2 hours**  
- Protected Routes  
- Role-based route system  
- Token stored in Redux + localStorage  
- Auto token expiry check every 1 minute  

---

### 🎨 UI / UX  
- Modern Tailwind UI  
- Responsive on all screens  
- Sidebar for each role  
- Smooth transitions  
- Animated star rating system  

---

# 🗄 Backend API (Node.js + Express + MySQL)

## 🔑 Auth Routes

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Login user |
| POST | `/auth/updatePassword` | Change logged-in user's password |

---

## 👑 Admin Routes

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/admin/users/create` | Create new user |
| GET | `/admin/users` | Get all users (with filters) |
| GET | `/admin/users/:id` | Get single user details |
| POST | `/admin/stores/create` | Create new store |
| GET | `/admin/stores` | Get all stores |
| GET | `/admin/dashboard` | Admin stats dashboard |

---

## 🏪 Owner Routes

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/owner/storeAverage` | Returns average store rating |
| POST | `/owner/storeRate` | Returns users who rated store |

---

## 👤 User Routes

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/user/getAllStores` | Get list of all stores |
| POST | `/user/submitRating` | Submit rating for store |
| POST | `/user/updateRating` | Update existing rating |
| GET | `/user/store/:id` | Get store name by ID |

---

)


---

# 📌 Project Overview  

This project includes **three roles** with separate dashboards and capabilities.

---

## 👤 User  
- View all available stores  
- Submit ratings for stores  
- Update existing ratings  
- Fully responsive UI  
- Dark/Light mode support  

---

## 🏪 Store Owner  
- Dashboard showing:  
  - Store Name  
  - Average Rating  
  - Total Ratings  
- View list of users who rated their store  
- Update password  
- View personal profile  
- Sidebar menu  
- Theme toggle  

---

## 👑 Admin  
- Add users (Admin / Owner / User)  
- Add stores  
- Manage all users  
- Manage all stores  
- Filter users by: Name, Email, Address, Role  
- Dashboard showing:  
  - Total Users  
  - Total Stores  
  - Total Ratings  

---

# 🧱 Main Features

### 🔐 Authentication  
- Login & Signup  
- JWT-based authentication  
- Auto logout after **2 hours**  
- Protected Routes  
- Role-based route system  
- Token stored in Redux + localStorage  
- Auto token expiry check every 1 minute  

---

### 🎨 UI / UX  
- Modern Tailwind UI  
- Responsive on all screens  
- Sidebar for each role  
- Smooth transitions  
- Animated star rating system  

---

# 🗄 Backend API (Node.js + Express + MySQL)

## 🔑 Auth Routes

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Login user |
| POST | `/auth/updatePassword` | Change logged-in user's password |

---

## 👑 Admin Routes

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/admin/users/create` | Create new user |
| GET | `/admin/users` | Get all users (with filters) |
| GET | `/admin/users/:id` | Get single user details |
| POST | `/admin/stores/create` | Create new store |
| GET | `/admin/stores` | Get all stores |
| GET | `/admin/dashboard` | Admin stats dashboard |

---

## 🏪 Owner Routes

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/owner/storeAverage` | Returns average store rating |
| POST | `/owner/storeRate` | Returns users who rated store |

---

## 👤 User Routes

| Method | Route | Description |
|--------|--------|-------------|
| POST | `/user/getAllStores` | Get list of all stores |
| POST | `/user/submitRating` | Submit rating for store |
| POST | `/user/updateRating` | Update existing rating |
| GET | `/user/store/:id` | Get store name by ID |

---

