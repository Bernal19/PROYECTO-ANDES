import React, { useState } from "react";
import BookItem from "./BookItem";
import BookForm from "./BookForm";

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [alert, setAlert] = useState(null);

  const handleSave = (book) => {
    if (editingBook) {
      setBooks(books.map((b) => (b.id === book.id ? book : b)));
      setEditingBook(null);
    } else {
      setBooks([...books, book]);
    }
    setAlert({
      type: "success",
      message: editingBook ? "📗 Libro actualizado" : "✅ Libro agregado con éxito",
    });
    setTimeout(() => setAlert(null), 2500);
  };

  const handleDelete = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <div>
      <h2>📚 Lista de Libros</h2>
      {alert && <div className={`alert ${alert.type}`}>{alert.message}</div>}

      <BookForm onSave={handleSave} existingBook={editingBook} />
      <ul className="book-list">
        {books.map((book) => (
          <BookItem
            key={book.id}
            book={book}
            onEdit={setEditingBook}
            onDelete={handleDelete}
            showAlert={setAlert}
          />
        ))}
      </ul>
    </div>
  );
};

export default BookList;
