# Zachary Jon C. Alaba — Portfolio

This is a Next.js (App Router) + Tailwind CSS portfolio starter built for Zachary Jon C. Alaba.

Quick start
1. Open a terminal in the project root (`C:\Users\Student\Downloads\test2-1`).
2. Install dependencies:

```powershell
npm install
```

3. Start the dev server:

```powershell
npm run dev
```

What to expect
- The site is located in `app/page.tsx` and uses Tailwind utility classes.
- `app/layout.tsx` imports `app/globals.css` which contains Tailwind directives.

Troubleshooting (if the page looks unstyled)
1. Make sure you ran `npm install` after the repository changes. If you modified `package.json`, run `npm install` again.
2. If CSS still doesn't load:
   - Stop the dev server (Ctrl+C) and run `npm install` again.
   - Remove `node_modules` and `package-lock.json` and run `npm install`.
   - Restart the server with `npm run dev`.
3. Confirm `app/layout.tsx` contains `import './globals.css'` and that `app/globals.css` has Tailwind directives (`@tailwind base; @tailwind components; @tailwind utilities;`).
4. In the browser devtools, check the Network tab for `globals.css` and the Elements tab to see if Tailwind utility classes are present on elements.

Node version compatibility
- This project was set up to work on Node.js 18 by pinning Next.js to `^13.5.0`. If you upgrade Node to >=20.9.0 you can use the latest Next.js release by changing `next` in `package.json` back to `latest` and running `npm install`.

If you'd like, I can:
- Add a dark-mode toggle and persist preference.
- Wire project cards to example detail pages.
- Prepare a `vercel.json` and deploy guide for Vercel.
# test2
yes
