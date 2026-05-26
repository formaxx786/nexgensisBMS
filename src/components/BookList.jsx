export default function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return <p className="no-data">No books found matching your criteria.</p>;
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <div key={book.id} className="book-card">
          <div className="book-info">
            <h4>{book.title}</h4>
            <p><strong>Author:</strong> {book.author}</p>
            <p><strong>Genre:</strong> <span className="badge">{book.genre}</span></p>
            <p><strong>Year:</strong> {book.year}</p>
          </div>
          <div className="card-actions">
            <button onClick={() => onEdit(book)} className="btn-edit">Edit</button>
            <button onClick={() => onDelete(book.id)} className="btn-delete">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}