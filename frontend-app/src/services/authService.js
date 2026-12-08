// -----------------------------------------------------------------------
// AUTH SERVICE
// -----------------------------------------------------------------------
// Simulates the future flow:
//
//   React -> authService -> fetch() -> Express -> authenticateToken
//            middleware -> Controller -> MySQL (bcrypt.compare, JWT)
//
// Today, authService checks against the single dummy user in
// src/data/users.js and issues an obviously-fake token instead of a
// real JWT. AuthContext is the only thing that calls this file, so
// swapping the internals for real fetch() calls later never touches
// any page or component.
//
//   registerUser(userData) -> POST /users/
//   loginUser(credentials) -> POST /login
//   getProfile(token)      -> GET  /profile/   (Authorization: Bearer <token>)
// -----------------------------------------------------------------------

import { users as initialUsers } from '../data/users.js'
import { delay } from './apiConfig.js'

// In-memory "table", seeded with the one demo user. Registering adds
// to this list for the rest of the session.
let users = [...initialUsers]

function makeFakeToken(user) {
  // NOT a real JWT. A real JWT is signed on the backend with a secret
  // that must never exist in frontend code. This is only a stand-in
  // so the UI has something to store and display conceptually as
  // `Authorization: Bearer <token>`.
  const payload = btoa(JSON.stringify({ sub: user.user_id, username: user.username, iat: Date.now() }))
  return `demo.${payload}.token`
}

export async function registerUser(userData) {
  await delay()
  // INSERT INTO user (...) VALUES (...);
  const usernameTaken = users.some((u) => u.username === userData.username)
  if (usernameTaken) {
    throw new Error('That username is already taken.')
  }
  const newUser = {
    user_id: Math.max(...users.map((u) => u.user_id)) + 1,
    username: userData.username,
    name: userData.name,
    gender: userData.gender,
    location: userData.location,
    // A real backend runs bcrypt.hash(password, saltRounds) here and
    // only ever stores the hash. We never persist the raw password
    // anywhere outside this in-memory demo array.
    password: userData.password,
  }
  users = [...users, newUser]
  const { password, ...safeUser } = newUser
  return safeUser
}

export async function loginUser(credentials) {
  await delay()
  // SELECT * FROM user WHERE username = ?;  then bcrypt.compare(password, hash)
  const user = users.find((u) => u.username === credentials.username)
  if (!user || user.password !== credentials.password) {
    throw new Error('Incorrect username or password.')
  }
  const token = makeFakeToken(user)
  const { password, ...safeUser } = user
  return { user: safeUser, token }
}

export async function getProfile(token) {
  await delay()
  // Real backend: authenticateToken middleware decodes the JWT and
  // attaches req.user before the controller runs SELECT * FROM user
  // WHERE user_id = req.user.id.
  if (!token) throw new Error('No token provided.')
  try {
    const payloadPart = token.split('.')[1]
    const payload = JSON.parse(atob(payloadPart))
    const user = users.find((u) => u.user_id === payload.sub)
    if (!user) throw new Error('User not found.')
    const { password, ...safeUser } = user
    return safeUser
  } catch {
    throw new Error('Invalid or expired token.')
  }
}
