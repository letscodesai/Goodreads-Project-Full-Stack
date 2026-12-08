# Goodreads — Book Library (Frontend)

A book library app in the spirit of Goodreads, built as a **frontend-only React app** on
top of dummy data, and deliberately architected to plug into a real
**Express + MySQL** backend later without rewriting any page.

## Current version

```
React (Vite) + Tailwind CSS + React Router
        ↓
   Service layer
        ↓
   Dummy data (src/data/*.js, held in memory)
```

There is no backend yet. Every "API call" in this app is a service
function that reads/writes an in-memory copy of the dummy data and
resolves after a short artificial delay, so loading states are visible
just like they will be with a real network request.

## Future version

```
React (Vite) + Tailwind CSS + React Router
        ↓
   Service layer            <-- only this layer changes
        ↓
   fetch() → Express.js REST API
        ↓
   Controllers
        ↓
   MySQL (via mysql2)
```

Authentication will move from a fake demo token to a real flow:

```
User → Login form → POST /login → Express → MySQL
     → bcrypt.compare() → JWT signed → JWT returned to React
     → React stores JWT → sent as "Authorization: Bearer <token>"
     → authenticateToken middleware protects routes → Controller runs
```

## Getting started

```bash
npm install
npm run dev
```

Demo login: `demo_user` / `demo123`

## Folder structure

```
src/
├── components/     Reusable UI: BookCard, AuthorCard, Navbar, forms, dialogs...
├── pages/          One file per route (Home, Books, BookDetails, Login, ...)
├── layouts/         MainLayout wraps every page with Navbar + Footer
├── services/        The abstraction layer — see below
├── data/            Dummy "tables": books.js, authors.js, users.js
├── context/          AuthContext (session state), ToastContext (notifications)
├── hooks/            (reserved for future shared hooks)
├── utils/            Formatting helpers (price, dates, numbers)
├── App.jsx           Route definitions
└── main.jsx          App entry point, wraps providers
```

## How the dummy data works today

`src/data/books.js`, `authors.js`, and `users.js` are plain arrays that
mirror the future MySQL tables field-for-field (snake_case column
names, `author_id` foreign keys on books instead of duplicated author
names, etc). Each `services/*.js` file copies the relevant array into
module-level state once, then exposes functions like `getBooks()` that
read and mutate that in-memory copy — so adding, editing, or deleting a
book updates the whole app immediately, the same way a real database
write would.

## Service layer → future API mapping

This is the most important part of the architecture. Pages never touch
`src/data/*.js` directly — they only ever call functions from
`src/services/*.js`. That means the *only* files that need to change
when the backend exists are inside `src/services/`.

| Frontend call                        | HTTP method | Future endpoint             | SQL it represents                          |
|---------------------------------------|-------------|------------------------------|---------------------------------------------|
| `getBooks()`                          | GET         | `/books/`                    | `SELECT * FROM book;`                       |
| `getBookById(id)`                     | GET         | `/books/:bookId/`            | `SELECT * FROM book WHERE book_id = ?;`     |
| `createBook(data)`                    | POST        | `/books/`                    | `INSERT INTO book (...) VALUES (...);`      |
| `updateBook(id, data)`                | PUT         | `/books/:bookId/`            | `UPDATE book SET ... WHERE book_id = ?;`    |
| `deleteBook(id)`                      | DELETE      | `/books/:bookId/`            | `DELETE FROM book WHERE book_id = ?;`       |
| `getBooksByAuthor(authorId)`          | GET         | `/authors/:authorId/books/`  | `SELECT * FROM book WHERE author_id = ?;`   |
| `getAuthors()`                        | GET         | `/authors/`                  | `SELECT * FROM author;`                     |
| `getAuthorById(id)`                   | GET         | `/authors/:authorId/`        | `SELECT * FROM author WHERE author_id = ?;` |
| `registerUser(data)`                  | POST        | `/users/`                    | `INSERT INTO user (...) VALUES (...);`      |
| `loginUser(credentials)`              | POST        | `/login`                     | lookup user, `bcrypt.compare()`, sign JWT   |
| `getProfile(token)`                   | GET         | `/profile/`                  | resolved via `authenticateToken` middleware |

## Turning a service function into a real API call

Today, `src/services/bookService.js` looks like this:

```js
export async function getBooks() {
  await delay()
  return [...books] // in-memory dummy data
}
```

Later, it becomes:

```js
export async function getBooks() {
  const response = await fetch(`${API_BASE_URL}/books/`)
  return response.json()
}
```

**No page or component changes.** `Books.jsx` still just calls
`getBooks()` and renders whatever comes back.

`src/services/apiConfig.js` already contains a commented-out
`apiRequest()` helper that adds the `Authorization: Bearer <token>`
header automatically — that's the one place token handling will live
once real requests exist.

## Authentication & protected routes today

- `AuthContext` holds the current user and a demo token (stored in
  `localStorage` so a refresh doesn't log you out).
- `ProtectedRoute` (in `src/components/ProtectedRoute.jsx`) is the
  frontend's stand-in for the future Express `authenticateToken`
  middleware — it blocks access to a page/action until a session
  exists, then redirects to `/login` with a "Please login to continue"
  message.
- Protected right now: **Add Book**, **Edit Book**, **Delete Book**,
  **Profile**. Browsing books and authors stays public.
- The Profile page has a small developer panel showing the demo token
  as it would be sent in an `Authorization: Bearer <token>` header —
  this is purely illustrative and is not a real JWT.

## UI polish: a few simple GSAP animations

A handful of small, beginner-friendly [GSAP](https://gsap.com/) touches
make the app feel a little more alive, in the spirit of the small
motion details on award-winning websites — kept intentionally simple so
they're easy to read and extend:

- `src/hooks/useFadeIn.js` — fades and lifts a single element into
  place (used for the homepage hero and the book details card).
- `src/hooks/useStaggerReveal.js` — fades in a grid of cards one after
  another (used on Home, Books, Authors, and Author Details).
- `src/hooks/useCountUp.js` — animates the dashboard numbers counting
  up from 0 (used for the Books / Authors / Average rating stats on
  Home).
- `src/hooks/usePageTransition.js` — a quick fade-and-rise every time
  the route changes, wired into `layouts/MainLayout.jsx`.
- `BookCard` and `AuthorCard` also get a small GSAP "lift" (a few
  pixels up, deeper shadow) on hover.

None of this touches the service layer or the data model — it's purely
presentational, so it won't get in the way of wiring up the real
backend later.

## What's intentionally not built yet

Per the project brief, none of the following exist in this repo:
Express server, MySQL database or SQL files, bcrypt/JWT backend code,
Render deployment config, or any real network call. Everything runs
from React state and `src/data/*.js`.
