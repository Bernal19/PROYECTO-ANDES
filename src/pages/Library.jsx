import React, { useState, useEffect } from "react";
import "../styles.css";

const Library = () => {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    year: "",
    genre: "",
    price: "",
    file: null,
  });
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const storedBooks = JSON.parse(localStorage.getItem("books")) || [];
    setBooks(storedBooks);
  }, []);

  // Cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Cargar imagen portada
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFormData({ ...formData, file: URL.createObjectURL(selected) });
    }
  };

  // Guardar o editar libro
  const handleSubmit = (e) => {
    e.preventDefault();

    const { title, author, year, genre, price } = formData;
    if (!title || !author || !year || !genre || !price) {
      setAlert({ type: "warning", message: "⚠️ Por favor completa todos los campos." });
      return;
    }

    let updatedBooks;

    if (editingBook) {
      updatedBooks = books.map((b) =>
        b.id === editingBook.id ? { ...formData, id: editingBook.id } : b
      );
      setAlert({ type: "success", message: "✅ Libro actualizado correctamente." });
    } else {
      const newBook = { ...formData, id: Date.now() };
      updatedBooks = [...books, newBook];
      setAlert({ type: "success", message: "📗 Libro agregado correctamente." });
    }

    setBooks(updatedBooks);
    localStorage.setItem("books", JSON.stringify(updatedBooks));
    setFormData({ title: "", author: "", year: "", genre: "", price: "", file: null });
    setEditingBook(null);
    setFormVisible(false);

    setTimeout(() => setAlert(null), 2000);
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      year: book.year,
      genre: book.genre,
      price: book.price,
      file: book.file,
    });
    setFormVisible(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este libro?")) {
      const updated = books.filter((book) => book.id !== id);
      setBooks(updated);
      localStorage.setItem("books", JSON.stringify(updated));
      setAlert({ type: "warning", message: "📕 Libro eliminado correctamente." });
      setTimeout(() => setAlert(null), 2000);
    }
  };

  return (
    <div className="container">
      <h2>📚 Biblioteca</h2>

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

      {/* Botón para mostrar formulario */}
      {!formVisible && (
        <button
          onClick={() => {
            setFormVisible(true);
            setEditingBook(null);
          }}
          style={{
            background: "#333",
            color: "white",
            padding: "10px 20px",
            borderRadius: "5px",
            marginBottom: "20px",
          }}
        >
          ➕ Agregar libro
        </button>
      )}

      {/* FORMULARIO (solo visible si formVisible = true) */}
      {formVisible && (
        <form className="book-form" onSubmit={handleSubmit}>
          <h3 style={{ textAlign: "center" }}>
            {editingBook ? "✏️ Editar Libro" : "📘 Nuevo Libro"}
          </h3>

          <input
            type="text"
            name="title"
            placeholder="Título"
            value={formData.title}
            onChange={handleChange}
          />
          <input
            type="text"
            name="author"
            placeholder="Autor"
            value={formData.author}
            onChange={handleChange}
          />
          <input
            type="number"
            name="year"
            placeholder="Año"
            value={formData.year}
            onChange={handleChange}
          />
          <input
            type="text"
            name="genre"
            placeholder="Género"
            value={formData.genre}
            onChange={handleChange}
          />
          <input
            type="number"
            name="price"
            placeholder="Precio"
            value={formData.price}
            onChange={handleChange}
          />
          <input type="file" accept="image/*" onChange={handleFileChange} />

          {formData.file && (
            <img
              src={formData.file}
              alt="Vista previa"
              style={{
                width: "80px",
                height: "100px",
                objectFit: "cover",
                margin: "10px auto",
                display: "block",
                borderRadius: "5px",
              }}
            />
          )}

          <div style={{ display: "flex", gap: "10px" }}>
            <button type="submit" style={{ flex: 1, background: "#4CAF50", color: "white" }}>
              {editingBook ? "Guardar cambios" : "Agregar libro"}
            </button>
            <button
              type="button"
              style={{ flex: 1, background: "#9E9E9E", color: "white" }}
              onClick={() => {
                setFormVisible(false);
                setEditingBook(null);
                setFormData({
                  title: "",
                  author: "",
                  year: "",
                  genre: "",
                  price: "",
                  file: null,
                });
              }}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      {/* LISTA DE LIBROS */}
      {books.length === 0 ? (
        <p>No hay libros agregados aún.</p>
      ) : (
        <ul className="book-list">
          {books.map((book) => (
            <li key={book.id} className="book-item">
              {book.file && (
                <img
                  src={book.file}
                  alt="Portada"
                  style={{
                    width: "80px",
                    height: "100px",
                    objectFit: "cover",
                    marginRight: "15px",
                  }}
                />
              )}
              <div>
                <strong>{book.title}</strong> – {book.author} ({book.year}) [{book.genre}]
                <br />
                💰 <strong>${book.price}</strong>
              </div>
              <div style={{ marginTop: "8px" }}>
                <button
                  style={{
                    background: "#4CAF50",
                    color: "white",
                    marginRight: "10px",
                  }}
                  onClick={() => handleEdit(book)}
                >
                  Editar
                </button>
                <button
                  style={{
                    background: "#F44336",
                    color: "white",
                  }}
                  onClick={() => handleDelete(book.id)}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Library;
