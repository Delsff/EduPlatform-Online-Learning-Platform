
# 🎓 TOTC — Online Learning Platform

A modern, responsive e-learning platform built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion (Motion)**. Features interactive course browsing, filterable content catalogs with pagination, authentication forms, and smooth reveal animations.

---

## Tech Stack

- **Framework:** React 18+ (TypeScript)
- **Styling:** Tailwind CSS
- **Animations:** Motion (`motion/react`)
- **Routing:** React Router DOM
- **Build Tool:** Vite

---

## Features

The application consists of **5 core pages**:
1. **Home Page** — Hero section with animated stat cards, platform overview, latest news preview, and a call to action ("Join For Free").
2. **Courses Page** — Catalog of available courses with prices and detailed descriptions.
3. **Careers Page** — Job openings with requirements and an interactive **Apply Modal** (with a submitted state tracker).
4. **Blog / News Page** — News and educational articles with author, view counter, short excerpt, and full-text view. Each article page includes a **Related Posts** section with suggested reading.
5. **About Us Page** — Tab-based catalog (About, Course, Notes, Project, Podcast, Book, Review) with category filtering, **pagination**, and a "Show all / Show less" toggle.

### Authentication:
- **Login** and **Sign Up** forms with input validation, error messages, and loading states.

### Additional Highlights:
- **News Articles:** Typed article data model (`Post`) with title, author, image, excerpt, full text, and views. Related articles are shown below each post.
- **Dynamic Filtering & Pagination:** Items are filtered by the active tab, the page resets on tab change, and Prev / Next / numbered controls handle navigation between pages.
- **Fully Responsive:** Optimized for mobile phones, tablets, and desktop displays using Tailwind's fluid breakpoint system (`sm`, `md`, `lg`).
- **Smooth Animations:** Scroll-triggered fade-ins, stagger effects, animated page transitions (`AnimatePresence`), and interactive hover feedback powered by `motion/react`.
- **Reusable Components:** Shared `Navbar`, reveal-animation helpers (`Appear`, `Stagger`, `Item`), and typed data models.

---

<img width="1895" height="901" alt="Снимок экрана 2026-11-04 143713" src="https://github.com/user-attachments/assets/95ddd64e-32f9-4de0-8e98-bdd77873de26" />

---

[![Live Demo](https://img.shields.io/badge/demo-online-brightgreen?style=for-the-badge&logo=netlify)](https://eduplatformonline.netlify.app/)
