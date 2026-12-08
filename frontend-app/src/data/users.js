// Mirrors the future MySQL `users` table:
//   user_id   INT PRIMARY KEY
//   username  VARCHAR(255) UNIQUE
//   name      VARCHAR(255)
//   gender    VARCHAR(50)
//   location  VARCHAR(255)
//   password  -- NEVER stored or shown in plain text in a real app.
//               In the real backend this becomes a bcrypt hash and is
//               never sent to the frontend. It only exists here, in an
//               obviously fake form, so the demo login has something to
//               check against before a real API exists.

export const users = [
  {
    user_id: 1,
    username: 'demo_user',
    name: 'Demo Reader',
    gender: 'Prefer not to say',
    location: 'Springfield, USA',
    // Clearly fake demo credential — not a real security mechanism.
    password: 'demo123',
  },
]
