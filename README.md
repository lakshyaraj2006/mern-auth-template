# 🔐 Production Auth Template (JWT + Email Flows + Profile Base)

A reusable authentication infrastructure template built with Node.js and TypeScript, designed for **full control over security**, **token lifecycle**, and **clean backend architecture**.

This template was extracted from a real full-stack project after implementing authentication and identity-related flows carefully in a production-style environment.

It is intended to be reused across future projects instead of rebuilding authentication from scratch each time.

---

## ✨ Purpose

This repository focuses on **authentication + identity foundations**, not business logic.

It provides a secure and modular starting point for:

- User authentication
- Token lifecycle management
- Identity-level profile handling
- Email-based verification flows
- Middleware-driven access control

The goal is to provide an **engineering-grade auth base**, not just another login boilerplate.

---

## 🔐 Authentication Features

- User registration flow
- Email verification system
- Resend verification codes
- JWT-based authentication
- Access token + refresh token architecture
- Refresh token rotation
- Password recovery using verification codes
- Secure logout flow
- Authentication middleware (protected & optional routes)
- Endpoint-level validation
- Centralized error handling pattern

---

## 👤 Identity Profile (Base Layer)

Includes only identity-level profile capabilities that commonly live close to authentication:

- Get profile
- Update basic profile fields
- Upload / remove profile avatar
- Delete account using confirmation codes

Domain-level features (social systems, advanced profile metadata, etc.) should be implemented outside this template.

---

## 🧱 Architecture

Layered backend structure:

controllers → services → models → middleware → utilities

This separation keeps authentication logic reusable and easy to plug into new projects.

---

## 📧 Email Infrastructure

- Nodemailer setup
- MJML email templates
- Verification flows
- Password reset flows
- Sensitive action confirmations

The mail layer is intentionally modular so it can be replaced easily.

---

## 🛠️ Tech Stack

- Node.js
- Express
- TypeScript
- JWT
- MongoDB (replaceable)
- Nodemailer
- MJML

---

## 🚀 Getting Started

1. Clone the repository  
2. Install dependencies

npm install

3. Create a `.env` file and configure:

- JWT secrets  
- Database connection  
- Email credentials  
- Client URLs  

4. Run the development server

npm run dev

---

## 🔧 Designed for Reuse

This project is structured as an infrastructure template so it can be:

- copied into new backends
- extended with custom domain logic
- adapted to different databases
- integrated with different frontend stacks

---

## 👨‍💻 Message from the Author

This template was created after building authentication flows carefully in a real project environment instead of relying entirely on plug-and-play solutions.

The goal was to understand how production authentication systems are structured — including token lifecycle management, verification flows, middleware boundaries, and security-focused design decisions.

After implementing and refining these flows piece by piece, I extracted the system into a reusable template so future projects can start from a solid foundation rather than rebuilding authentication repeatedly.

This repository reflects that learning process.

---

## 📌 Future Improvements

- Role-based access control module
- Session tracking
- OAuth adapters
- Rate limiting layer
- Test coverage

---