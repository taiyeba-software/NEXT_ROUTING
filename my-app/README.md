This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/pages/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
# 🛣️ Next.js Routing Guide

This project uses **file-based routing** powered by Next.js (Pages Router). Below is a quick reference on how we created routes and nested routes.

---

## 📁 Basic Routes

Every file inside `src/pages/` becomes a route automatically.

### Example: `/about`

```bash
src/pages/about.js


✅ Summary
Feature	How It Works
Basic Route	src/pages/about.js → /about
Nested Route	src/pages/blog/post.js → /blog/post
Dynamic Route	src/pages/blog/[id].js → /blog/:id
Global Layout	Defined in _app.js with <Layout>
Made with ❤️ by Taiyeba

Code


Copy

---

You can copy-paste this directly into your project’s root as `README.md`. Want me to hel