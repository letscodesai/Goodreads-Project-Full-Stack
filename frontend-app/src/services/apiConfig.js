// -----------------------------------------------------------------------
// CENTRAL API CONFIGURATION
// -----------------------------------------------------------------------
// This is the ONE place that will need to change when the real
// Express + MySQL backend exists. Right now nothing in this file is
// actually called over the network — the service files below still
// read from src/data/*.js — but every service is already written to
// import from here, so wiring up fetch() later is a one-file change,
// not a rewrite of the app.
//
// FUTURE BACKEND URL MAPPING
// ---------------------------------------------------------------------
// Frontend operation      Future API
// Load books               GET    /books/
// View book                GET    /books/:bookId/
// Add book                 POST   /books/
// Edit book                 PUT   /books/:bookId/
// Delete book               DELETE /books/:bookId/
// Author's books            GET    /authors/:authorId/books/
// Register                  POST   /users/
// Login                     POST   /login
// Profile                   GET    /profile/
// ---------------------------------------------------------------------

export const API_BASE_URL = 'http://localhost:8000/api/v1'

// A small artificial delay so loading states are visible even with
// instant in-memory data. This is what a real network request will
// eventually replace.
export const NETWORK_DELAY_MS = 350

export const delay = (ms = NETWORK_DELAY_MS) =>
  new Promise((resolve) => setTimeout(resolve, ms))

// -----------------------------------------------------------------------
// FUTURE FETCH HELPER (not used yet)
// -----------------------------------------------------------------------
// When the Express backend exists, service functions will call something
// like this instead of touching src/data/*.js directly. It is written
// now so the shape of "add the Authorization header automatically" is
// already decided — no component ever has to think about tokens.
//
// export async function apiRequest(path, { method = 'GET', body, token } = {}) {
//   const headers = { 'Content-Type': 'application/json' }
//   if (token) headers.Authorization = `Bearer ${token}`
//
//   const response = await fetch(`${API_BASE_URL}${path}`, {
//     method,
//     headers,
//     body: body ? JSON.stringify(body) : undefined,
//   })
//
//   if (!response.ok) {
//     const errorBody = await response.json().catch(() => ({}))
//     throw new Error(errorBody.message || `Request failed: ${response.status}`)
//   }
//
//   return response.json()
// }
