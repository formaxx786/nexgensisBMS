import { useState, useEffect } from 'react';

export default function BookForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    year: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ title: '', author: '', genre: '', year: '' });
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h3>{initialData ? 'Edit Book' : 'Add New Book'}</h3>
      <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} required />
      <input type="text" name="author" placeholder="Author" value={formData.author} onChange={handleChange} required />
      <select name="genre" value={formData.genre} onChange={handleChange} required>
        <option value="" disabled>Select Genre</option>
        <option value="Fiction">Fiction</option>
        <option value="Non-Fiction">Non-Fiction</option>
        <option value="Science Fiction">Science Fiction</option>
        <option value="Fantasy">Fantasy</option>
        <option value="Mystery">Mystery</option>
        <option value="Biography">Biography</option>
      </select>
      <input type="number" name="year" placeholder="Publication Year" value={formData.year} onChange={handleChange} required />
      
      <div className="form-actions">
        <button type="submit" className="btn-primary">{initialData ? 'Update Book' : 'Add Book'}</button>
        {initialData && <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}