# 📌 Full Stack Developer Assignment

**Build Login and Signup App with React.js, Node.js and JWT**

---

## 📝 Overview

This assignment assesses your proficiency in developing a **secure and efficient full-stack application** using ReactJS, Node.js, and JWT authentication. You are required to implement both frontend and backend login/signup functionalities with best practices, showcasing responsive UI and clean architecture.

---

## 🎯 Project Description

* Build a **Node.js API** for a fictional social media platform **Connectverse**:

  * Implement secure registration, login, and JWT-based authentication.
* Build the **Login and Signup UI** for a fictional music streaming platform **MelodyVerse**:

  * Ensure responsive and user-friendly interfaces across desktop, tablet, and mobile.

---

## 🛠️ Requirements

### ✅ Technology Stack

* **Backend**:

  * Node.js and npm
  * Express.js
  * A database of your choice (MongoDB / PostgreSQL / MySQL)
  * `jsonwebtoken` for JWT management

* **Frontend**:

  * React.js
  * Tailwind CSS
  * React Router
  * Formik + Yup for validation
  * Axios

---

## 🔌 API Endpoints

### `POST /signup`

* Registers a new user with username, email, and password.
* Validates input, ensures uniqueness.
* Hashes password securely.
* Stores user in DB.
* Returns success message + JWT token.

### `POST /login`

* Authenticates user via username/email and password.
* Validates credentials.
* Returns JWT token if successful.
* Returns error on failure.

---

## 🔐 JWT Implementation

* Generate JWT with appropriate payload + expiration.
* Protect routes via middleware.
* (Optional) Token refresh mechanism.

---

## 🧩 Frontend UI (MelodyVerse)

### 🔑 Login Screen

* Fields: Username/Email, Password.
* Validations: Empty fields, password strength.
* Features:

  * “Forgot Password” (basic link)
  * “Remember Me” (localStorage / cookies)
  * Clear error messages.
  * Redirect to homepage on success.

### ✍️ Signup Screen

* Fields: Username/Email, Password (with confirmation), Name, Profile Picture (optional).
* Validations: Required fields, email format.
* Features:

  * Terms & conditions checkbox
  * Clear error/success messages
  * Simulated welcome email notification
  * Redirect to login on success

---

## 💎 General Requirements

* Use **Tailwind CSS** for responsive, modern UI.
* Design should match **MelodyVerse** theme (creative freedom allowed).
* Code should follow clean, modular structure.

---

## 📦 Submission

* Upload project as a `.zip` file **or**
* Share **public GitHub repo link**

---

## ✅ Best Practices

* Input validation & sanitization
* Secure password hashing (`bcrypt` or `argon2`)
* Error handling with meaningful messages
* Use `.env` for secrets
* Handle JWT expiry, token management
* Prevent XSS, SQL Injection attacks

---

## 🌟 Bonus Points (Optional)

* 🔁 Password reset flow
* ✅ Email verification (simulation allowed)
* 🚫 Rate limiting (to prevent brute force)
* 🛡️ Middleware for auth
* 🧪 Unit tests (API endpoints + UI components)
* 👁️ Password visibility toggle
* 💫 Animations / microinteractions (e.g., Framer Motion)
* ♿ Accessibility (ARIA attributes, keyboard nav)
* 🔍 Jest / React Testing Library for frontend tests

---

## ⏳ Timeline

> ⏱️ **Estimated time: 12 hours**
> Submit your completed project **within the given time frame**.

---

## 🧪 Evaluation Criteria

| Criteria                          | Weightage |
| --------------------------------- | --------- |
| ✅ Functionality (correctness)     | High      |
| 📐 Code Quality (structure, docs) | High      |
| 🛡️ Security Measures             | High      |
| 🔐 JWT Authentication             | High      |
| 🎨 UI/UX (Responsive Design)      | Medium    |
| 💡 Creativity / Bonus Features    | Bonus     |
| ⚙️ React Best Practices           | High      |

---

## 📘 Additional Notes

* Include `README.md` with:

  * Setup instructions
  * How to run/test
  * API usage guide

* Add **error handling** for edge cases.

* You're free to use any styling or state management libraries you’re comfortable with.

* Think creatively! Add your own flair.

---

> ✨ **This is your chance to shine! Demonstrate your creativity, skill, and problem-solving ability.**

Good luck! 🚀
