# MPloyCheck Assessment Project

## Overview

This project is a Single Page Application (SPA) built using Angular 17 Standalone Components.  
It implements role-based authentication and user management as required in the assessment.

---

## Features Implemented

### 1. Role-Based Login
- Login with User ID, Password, and Role
- Roles:
  - Admin
  - General User
- Role stored in localStorage

### 2. Route Protection
- Auth Guard implemented
- Admin route protected
- Manual URL access restricted
- Unauthorized users redirected

### 3. Admin Panel (User Management)
- View all users
- Add new users
- Delete users
- Loading state during async operations

### 4. Async API Simulation
- RxJS `delay()` used to simulate backend API
- Loading state displayed during operations

### 5. Persistent Storage
- Data stored in browser localStorage
- Users persist after refresh
- Delete and Add operations permanent

### 6. Logout Functionality
- Clears stored role
- Redirects to login
- Prevents back-button access

---

## Architecture

- Angular 17 Standalone Components
- Modular folder structure
- Service-based state management
- Route Guards for access control
- localStorage used as persistence layer
- Clean separation of concerns

Folder Structure:
src/app/
├── pages/
│ ├── login/
│ ├── dashboard/
│ ├── admin/
├── services/
│ ├── auth.ts
│ ├── user.ts
├── guards/
│ ├── auth-guard.ts
├── app.routes.ts
├── app.config.ts


---

## How To Run

1. Install dependencies:
npm install

2. Run application:
ng serve

3. Open browser:
http://localhost:4200

---

## Technologies Used

- Angular 17
- TypeScript
- RxJS
- Standalone Components
- LocalStorage
- Angular Router
- Route Guards

---

## Notes

- This project uses simulated async API calls.
- Designed with modular and scalable architecture.
- Follows clean coding principles.











