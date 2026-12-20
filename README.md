# 🎓 TOTC — Online Learning Platform

A modern, responsive **full-stack** e-learning platform. The frontend is built with **React**, **TypeScript**, **Tailwind CSS** and **Motion**; the backend is a **Node.js / Express** REST API with **MongoDB** and **JWT** authentication. Instructors create classes and share access codes, students join with a code and get their own class page.

---

## Tech Stack

**Frontend**
- **Framework:** React 18+ (TypeScript), Vite
- **Styling:** Tailwind CSS
- **Animations:** Motion (`motion/react`)
- **Routing:** React Router DOM
- **Server state:** TanStack Query (queries, mutations, cache invalidation)
- **Client state:** Zustand (auth session with `persist`, modal state)
- **Forms:** React Hook Form + Yup

**Backend**
- **Runtime / framework:** Node.js, Express, TypeScript (`tsx` for dev)
- **Database:** MongoDB Atlas + Mongoose
- **Auth:** JWT, password hashing with bcrypt
- **Validation:** Zod
- **Security:** Helmet, CORS allow-list, rate limiting on auth routes

---

## Features

### Pages

1. **Home Page** — Hero section with animated stat cards, platform overview, latest news preview, a "My classes" list for signed-in users, and a call to action ("Join For Free").
2. **Courses Page** — Catalog of available courses with prices and detailed descriptions.
3. **Careers Page** — Job openings with requirements and an interactive **Apply Modal** (with a submitted state tracker).
4. **Blog / News Page** — News and educational articles with author, view counter, short excerpt, and full-text view. Each article page includes a **Related Posts** section with suggested reading.
5. **About Us Page** — Tab-based catalog (About, Course, Notes, Project, Podcast, Book, Review) with category filtering, **pagination**, and a "Show all / Show less" toggle.
6. **Create Class Page** — Class settings form (title, subject, description, student limit, enrollment open/closed).
7. **Class Page** — Details of a class, visible only to its instructor and members.

### Classes (full-stack)

- **Instructors** configure a class on a dedicated settings page and receive a unique access code (`TOTC-XXXX`).
- **Students** join by entering the code. The server checks that enrollment is open and the class is not full (atomic capacity check, no overbooking under concurrent requests).
- **Instructor tools:** close / reopen enrollment, remove a student, delete the class (with confirmation), see the student list and copy the access code.
- **Student tools:** leave a class.
- **"My classes"** shows both taught and joined classes with role badges.
- Access control is enforced on the server: only the owner can edit or delete, only owner and members can open a class.

### Authentication

- **Sign Up** (name, email, password) and **Login** (email, password) with validation, error messages and loading states.
- Password visibility toggle.
- Working **Remember me**: the session is kept in `localStorage` when checked, otherwise in `sessionStorage` (cleared when the tab closes).
- JWT with 7-day expiry, sent as a `Bearer` token; an expired session logs the user out automatically.
- Protected routes: guests are asked to sign in before creating a class or opening a class page.

### UI Highlights

- **Dynamic Filtering & Pagination:** items are filtered by the active tab, the page resets on tab change, and Prev / Next / numbered controls handle navigation.
- **Fully Responsive:** optimized for phones, tablets and desktops using Tailwind's breakpoint system (`sm`, `md`, `lg`).
- **Smooth Animations:** scroll-triggered reveals, stagger effects, animated modals and page transitions (`AnimatePresence`), hover and press feedback. Respects the system "reduce motion" setting.
- **Reusable Components:** shared `Navbar` (shows the user's name and Logout after sign-in), `ModalShell`, `PasswordInput`, reveal helpers (`Appear`, `Stagger`, `Item`) and typed data models.

---

<img width="1895" height="901" alt="Снимок экрана 2026-11-04 143713" src="https://github.com/user-attachments/assets/95ddd64e-32f9-4de0-8e98-bdd77873de26" />

---

## API

Base URL: `http://localhost:4000/api`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/health` | public | Health check |
| `POST` | `/auth/register` | public | Create an account, returns JWT + user |
| `POST` | `/auth/login` | public | Sign in, returns JWT + user |
| `GET` | `/auth/me` | auth | Current user |
| `POST` | `/classes` | auth | Create a class, returns its access code |
| `GET` | `/classes/mine` | auth | Classes the user teaches or has joined |
| `GET` | `/classes/:id` | owner / member | Class details (owner also gets code and students) |
| `PATCH` | `/classes/:id` | owner | Update settings (e.g. open / close enrollment) |
| `DELETE` | `/classes/:id` | owner | Delete a class |
| `POST` | `/classes/join` | auth | Join a class by access code |
| `POST` | `/classes/:id/leave` | member | Leave a class |
| `DELETE` | `/classes/:id/members/:userId` | owner | Remove a student |

Protected routes expect `Authorization: Bearer <token>`.

---

## Project Structure

```
Online-Platform/
├── public/
├── src/                      # frontend
│   ├── api/                  # fetch client and API modules
│   ├── components/           # UI, modals, navbar, reveal animations
│   ├── hooks/                # TanStack Query hooks
│   ├── Pages/                # route pages
│   ├── store/                # Zustand stores (auth, modals)
│   └── validateForm/         # login / sign-up forms
├── server/                   # backend
│   └── src/
│       ├── index.ts          # app setup, middleware, routes
│       ├── db.ts             # MongoDB connection
│       ├── auth.routes.ts
│       ├── auth.middleware.ts
│       ├── classes.routes.ts
│       ├── classes.store.ts
│       ├── user.model.ts
│       └── class.model.ts
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB database (a free MongoDB Atlas cluster works)

### 1. Clone and install

```bash
git clone <your-repo-url>
cd Online-Platform

npm install                 # frontend
cd server && npm install    # backend
```

### 2. Configure environment

Create `server/.env`:

```env
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/totc?retryWrites=true&w=majority
JWT_SECRET=<long random string>
CLIENT_ORIGIN=http://localhost:5173
```

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Optionally, for the frontend, create `.env` in the project root (defaults to `http://localhost:4000/api`):

```env
VITE_API_URL=http://localhost:4000/api
```

> Never commit `.env` files.

### 3. Run

Use two terminals:

```bash
# terminal 1 — API
cd server
npm run dev

# terminal 2 — frontend
npm run dev
```

Frontend: `http://localhost:5173` · API: `http://localhost:4000`

### 4. Build

```bash
npm run build
```

---

## Security Notes

- Passwords are hashed with bcrypt and never returned by the API.
- Login errors do not reveal whether an email exists.
- Request bodies are validated on the server with Zod; limits are applied to payload size.
- `/api/auth` is rate limited; Helmet sets secure headers; CORS is restricted to the configured client origin.
- Authorization is checked on the server for every class action (ownership and membership).

---

[![Live Demo](https://img.shields.io/badge/demo-online-brightgreen?style=for-the-badge&logo=netlify)](https://eduplatformonline.netlify.app/)
