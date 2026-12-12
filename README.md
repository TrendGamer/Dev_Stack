# Dev Stack

Dev Stack is a responsive guide to the tools and technologies used to build modern software. Explore curated tools, save a personal stack, and browse project ideas with suggested technologies.

## Built with

- React and Vite
- JavaScript (ES modules)
- React-Toastify and Lucide icons
- Responsive CSS and JSON technology data

## Features

- Search and filter 12 technologies loaded from JSON, with a loading state and retry on load errors
- Build a personal stack with add, remove, clear, toast feedback, and browser storage
- Browse starter combinations for a portfolio, API, or full-stack dashboard
- Responsive navigation, hero, project showcase, and footer

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## React questions

1. **What is JSX, and why is it used in React?** JSX lets us write markup-like UI inside JavaScript. React turns it into elements to display.
2. **What is the difference between props and state?** Props are values a component receives from its parent. State is data the component manages and can update.
3. **What does `useState` do, and where is it used here?** It stores changing values. The catalog uses it for search, filters, loaded data, and the selected stack.
4. **What does `useEffect` do, and why load JSON with it?** It runs side effects after rendering. Here it fetches the technology JSON when the catalog appears.
5. **Why does each `.map()` item need a unique `key`?** Keys help React identify which list items changed, moved, or were removed.
6. **What is conditional rendering?** Showing UI only when a condition is true. The stack displays an empty message when it has no selected technologies.
7. **How does a parent pass data to a child, and how can a child send something back?** A parent passes values and callbacks as props. The child calls a callback to ask the parent to update something.
