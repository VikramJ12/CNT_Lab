import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({ title: "", author: "", price: "", description: "", image: "" });
  const token = localStorage.getItem("token");

  const fetchBooks = () => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data));
  };

  useEffect(() => fetchBooks(), []);

  const addBook = async () => {
    await axios.post("http://localhost:5000/api/books", newBook, { headers: { Authorization: token } });
    alert("Book added!");
    fetchBooks();
  };

  const deleteBook = async (id) => {
    await axios.delete(`http://localhost:5000/api/books/${id}`, { headers: { Authorization: token } });
    alert("Book deleted!");
    fetchBooks();
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 border rounded shadow">
          <h3 className="font-bold mb-2">Add New Book</h3>
          {Object.keys(newBook).map(k => (
            <input
              key={k}
              placeholder={k}
              className="border p-2 w-full mb-2"
              onChange={e => setNewBook({ ...newBook, [k]: e.target.value })}
            />
          ))}
          <button className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700" onClick={addBook}>Add Book</button>
        </div>
        <div>
          <h3 className="font-bold mb-2">Books List</h3>
          {books.map(b => (
            <div key={b.id} className="flex justify-between border p-2 mb-2 rounded shadow">
              <span>{b.title}</span>
              <button className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700" onClick={() => deleteBook(b.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
