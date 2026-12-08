import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

import Home from './pages/Home.jsx'
import Books from './pages/Books.jsx'
import BookDetails from './pages/BookDetails.jsx'
import AddBook from './pages/AddBook.jsx'
import EditBook from './pages/EditBook.jsx'
import Authors from './pages/Authors.jsx'
import AuthorDetails from './pages/AuthorDetails.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Profile from './pages/Profile.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/new" element={<ProtectedRoute><AddBook /></ProtectedRoute>} />
        <Route path="/books/:bookId" element={<BookDetails />} />
        <Route path="/books/:bookId/edit" element={<ProtectedRoute><EditBook /></ProtectedRoute>} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/authors/:authorId" element={<AuthorDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
