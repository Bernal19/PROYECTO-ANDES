import { useState } from "react";

export default function useBooks() {
  const [books, setBooks] = useState([
    { id: 1, title: "Cien años de soledad", author: "Gabriel García Márquez", year: 1967, genre: "Realismo mágico" },
    { id: 2, title: "1984", author: "George Orwell", year: 1949, genre: "Distopía" }
  ]);

  const addBook = (book) => {
    setBooks([...books, { ...book, id: Date.now() }]);
  };

  const updateBook = (id, updatedBook) => {
    setBooks(books.map((b) => (b.id === id ? updatedBook : b)));
  };

  const deleteBook = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  return { books, addBook, updateBook, deleteBook };
}
