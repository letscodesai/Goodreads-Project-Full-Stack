// -----------------------------------------------------------------------
// BOOK SERVICE
// -----------------------------------------------------------------------
// Every function here corresponds to a future Express route. Right now
// they read and write an in-memory copy of src/data/books.js. Later,
// each function body becomes a fetch() call to API_BASE_URL and the
// components that call getBooks(), createBook(), etc. do not change
// at all.
//
//   getBooks()                -> GET    /books/
//   getBookById(bookId)       -> GET    /books/:bookId/
//   createBook(bookData)      -> POST   /books/
//   updateBook(bookId, data)  -> PUT    /books/:bookId/
//   deleteBook(bookId)        -> DELETE /books/:bookId/
//   getBooksByAuthor(authorId)-> GET    /authors/:authorId/books/
// -----------------------------------------------------------------------

import { books as initialBooks } from '../data/books.js'
import { delay } from './apiConfig.js'

// In-memory "table". A real backend keeps this in MySQL; we keep a
// module-level array so edits/adds/deletes persist for the session.
let books = [...initialBooks]
let nextId = Math.max(...books.map((b) => b.book_id)) + 1

export async function getBooks() {
  await delay()
  // SELECT * FROM book;
  return [...books]
}

export async function getBookById(bookId) {
  await delay()
  // SELECT * FROM book WHERE book_id = ?;
  const id = Number(bookId)
  const book = books.find((b) => b.book_id === id)
  return book ? { ...book } : null
}

export async function getBooksByAuthor(authorId) {
  await delay()
  // SELECT * FROM book WHERE author_id = ?;
  const id = Number(authorId)
  return books.filter((b) => b.author_id === id).map((b) => ({ ...b }))
}

export async function createBook(bookData) {
  await delay()
  // INSERT INTO book (...) VALUES (...);
  const newBook = {
    book_id: nextId++,
    title: bookData.title,
    author_id: Number(bookData.authorId),
    rating: Number(bookData.rating) || 0,
    rating_count: Number(bookData.ratingCount) || 0,
    review_count: Number(bookData.reviewCount) || 0,
    description: bookData.description || '',
    pages: Number(bookData.pages) || 0,
    date_of_publication: bookData.dateOfPublication || null,
    edition_language: bookData.editionLanguage || 'English',
    price: Number(bookData.price) || 0,
    online_stores: bookData.onlineStores || '',
    cover_image: bookData.coverImage || `https://picsum.photos/seed/book${nextId}/400/600`,
  }
  books = [newBook, ...books]
  return { ...newBook }
}

export async function updateBook(bookId, bookData) {
  await delay()
  // UPDATE book SET ... WHERE book_id = ?;
  const id = Number(bookId)
  let updated = null
  books = books.map((b) => {
    if (b.book_id !== id) return b
    updated = {
      ...b,
      title: bookData.title ?? b.title,
      author_id: bookData.authorId !== undefined ? Number(bookData.authorId) : b.author_id,
      rating: bookData.rating !== undefined ? Number(bookData.rating) : b.rating,
      rating_count: bookData.ratingCount !== undefined ? Number(bookData.ratingCount) : b.rating_count,
      review_count: bookData.reviewCount !== undefined ? Number(bookData.reviewCount) : b.review_count,
      description: bookData.description ?? b.description,
      pages: bookData.pages !== undefined ? Number(bookData.pages) : b.pages,
      date_of_publication: bookData.dateOfPublication ?? b.date_of_publication,
      edition_language: bookData.editionLanguage ?? b.edition_language,
      price: bookData.price !== undefined ? Number(bookData.price) : b.price,
      online_stores: bookData.onlineStores ?? b.online_stores,
    }
    return updated
  })
  return updated ? { ...updated } : null
}

export async function deleteBook(bookId) {
  await delay()
  // DELETE FROM book WHERE book_id = ?;
  const id = Number(bookId)
  const existed = books.some((b) => b.book_id === id)
  books = books.filter((b) => b.book_id !== id)
  return existed
}
