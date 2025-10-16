import React, { useState } from "react";
import "../styles.css";

const BookForm = ({ onSave, existingBook }) => {
  const [title, setTitle] = useState(existingBook ? existingBook.title : "");
  const [author, setAuthor] = useState(existingBook ? existingBook.author : "");
  const [year, setYear] = useState(existingBook ? existingBook.year : "");
  const [genre, setGenre] = useState(existingBook ? existingBook.genre : "");
  const [price, setPrice] = useState(existingBook ? existingBook.price : "");
  const [file, setFile] = useState(existingBook ? existingBook.file : null);
  const [alert, setAlert] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validaciones
    if (!title || !author || !year || !genre || !price) {
      setAlert({ type: "warning", message: "⚠️ Por favor completa todos los campos." });
      return;
    }

    const newBook = {
      id: existingBook ? existingBook.id : Date.now(),
      title,
      author,
      year,
      genre,
      price,
      file: file ? URL.createObjectURL(file) : null,
    };

    // Guardar en localStorage
    const storedBooks = JSON.parse(localStorage.getItem("books")) || [];
    const updatedBooks = existingBook
      ? storedBooks.map((b) => (b.id === existingBook.id ? newBook : b))
      : [...storedBooks, newBook];

    localStorage.setItem("books", JSON.stringify(updatedBooks));

    // Notificación
    setAlert({
      type: "success",
      message: existingBook ? "✅ Libro actualizado con éxito" : "📗 Libro agregado correctamente",
    });

    // Resetear campos
    if (!existingBook) {
      setTitle("");
      setAuthor("");
      setYear("");
      setGenre("");
      setPrice("");
      setFile(null);
    }

    if (onSave) onSave(newBook);
    setTimeout(() => setAlert(null), 2000);
  };

  return (
    <div>
      {alert && (
        <div
          className={`alert ${alert.type}`}
          style={{
            textAlign: "center",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "5px",
            background: alert.type === "success" ? "#4CAF50" : "#FF9800",
            color: "white",
          }}
        >
          {alert.message}
        </div>
      )}

      <form className="book-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Autor"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <input
          type="number"
          placeholder="Año"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <input
          type="text"
          placeholder="Género"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
        <input
          type="number"
          placeholder="Precio"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input type="file" accept="image/*" onChange={handleFileChange} />

        <button type="submit">
          {existingBook ? "Guardar cambios" : "Agregar libro"}
        </button>
      </form>
    </div>
  );
};

export default BookForm;
