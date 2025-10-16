import React from "react";

export default function BookItem({ book, onEdit, onDelete }) {
  return (
    <li className="book-item">
      <strong>{book.title}</strong> – {book.author} ({book.year}) [{book.genre}]
      <div>
        <button onClick={() => onEdit(book)}>Editar</button>
        <button onClick={() => onDelete(book.id)}>Eliminar</button>
      </div>
    </li>
  );
}
