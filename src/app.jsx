import React, { useState } from "react";
import Home from "./pages/Home.jsx";
import CreateBook from "./pages/CreateBook.jsx";
import Library from "./pages/Library.jsx";
import Login from "./pages/Login.jsx";
import "./styles.css";


export default function App() {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [activePage, setActivePage] = useState("home");
  const [user, setUser] = useState(null);

  // ✅ AGREGAR / EDITAR LIBRO
  const handleAddBook = (book) => {
    if (editingBook) {
      setBooks(books.map((b) => (b.id === book.id ? book : b)));
      setEditingBook(null);
    } else {
      setBooks([...books, book]);
    }
    setActivePage("library");
  };

  // ✅ EDITAR LIBRO
  const handleEditBook = (book) => {
    setEditingBook(book);
    setActivePage("create");
  };

  // ✅ ELIMINAR LIBRO
  const handleDeleteBook = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  // ✅ LOGIN
  const handleLogin = (email) => {
    setUser(email);
    setActivePage("home");
  };

  // ✅ LOGOUT
  const handleLogout = () => {
    setUser(null);
    setActivePage("login");
  };

  return (
    <div>
      <nav className="navbar">
        <a href="#" onClick={() => setActivePage("home")}>
          🏠 Inicio
        </a>
        {user && (
          <>
            <a href="#" onClick={() => setActivePage("create")}>
              ➕ Agregar Libro
            </a>
            <a href="#" onClick={() => setActivePage("library")}>
              📖 Biblioteca
            </a>
          </>
        )}
        {user ? (
          <span className="user-info">
            👤 {user} <button onClick={handleLogout}>Salir</button>
          </span>
        ) : (
          <a href="#" onClick={() => setActivePage("login")}>
            🔐 Iniciar Sesión
          </a>
        )}
      </nav>

      <main>
        {activePage === "home" && <Home />}
        {activePage === "create" && user && (
          <CreateBook onAddBook={handleAddBook} editingBook={editingBook} />
        )}
        {activePage === "library" && user && (
          <Library
            books={books}
            onEdit={handleEditBook}
            onDelete={handleDeleteBook}
          />
        )}
        {activePage === "login" && !user && <Login onLogin={handleLogin} />}
      </main>
    </div>
  );
}
