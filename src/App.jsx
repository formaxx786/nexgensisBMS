import { useState, useEffect } from 'react';
import { fetchBooks, createBook, updateBook, deleteBook } from './api';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import './App.css';

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [editingBook, setEditingBook] = useState(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const data = await fetchBooks();
      setBooks(data);
      setError(null);
    } catch (err) {
      setError('Failed to load books. Is the API running?');
    } finally {
      setLoading(false);
    }
  };

  const handleAddOrUpdate = async (bookData) => {
    try {
      if (editingBook) {
        await updateBook(editingBook.id, bookData);
        setEditingBook(null);
      } else {
        await createBook(bookData);
      }
      loadBooks();
    } catch (err) {
      setError('An error occurred while saving the book.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await deleteBook(id);
        loadBooks();
      } catch (err) {
        setError('An error occurred while deleting the book.');
      }
    }
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch = 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = genreFilter === '' || book.genre === genreFilter;
    
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container">
      <header>
        <h1>Book Management System</h1>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <div className="main-content">
        <aside className="sidebar">
          <BookForm 
            onSubmit={handleAddOrUpdate} 
            initialData={editingBook} 
            onCancel={() => setEditingBook(null)} 
          />
        </aside>

        <section className="content">
          <div className="filters">
            <input 
              type="text" 
              placeholder="Search by title or author..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <select 
              value={genreFilter} 
              onChange={(e) => setGenreFilter(e.target.value)}
              className="filter-select"
            >
              <option value="">All Genres</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Science Fiction">Science Fiction</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Mystery">Mystery</option>
              <option value="Biography">Biography</option>
            </select>
          </div>

          {loading ? (
            <p className="loading">Loading books...</p>
          ) : (
            <BookList 
              books={filteredBooks} 
              onEdit={setEditingBook} 
              onDelete={handleDelete} 
            />
          )}
        </section>
      </div>
    </div>
  );
}