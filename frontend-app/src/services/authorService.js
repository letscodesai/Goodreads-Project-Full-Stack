// -----------------------------------------------------------------------
// AUTHOR SERVICE
// -----------------------------------------------------------------------
//   getAuthors()          -> GET /authors/
//   getAuthorById(id)     -> GET /authors/:authorId/
// -----------------------------------------------------------------------

import { authors as initialAuthors } from '../data/authors.js'
import { delay } from './apiConfig.js'

const authors = [...initialAuthors]

export async function getAuthors() {
  await delay()
  // SELECT * FROM author;
  return [...authors]
}

export async function getAuthorById(authorId) {
  await delay()
  // SELECT * FROM author WHERE author_id = ?;
  const id = Number(authorId)
  const author = authors.find((a) => a.author_id === id)
  return author ? { ...author } : null
}
