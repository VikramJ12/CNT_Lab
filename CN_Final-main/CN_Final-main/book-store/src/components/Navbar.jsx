import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const role = typeof window !== "undefined" ? localStorage.getItem("role") : null;
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">📚 Online Bookstore</h1>
      <div className="space-x-4 flex items-center">
        <Link className="hover:underline" to="/">Home</Link>
        <Link className="hover:underline" to="/catalog">Catalog</Link>
        {!token && <Link className="hover:underline" to="/login">Login</Link>}
        {!token && <Link className="hover:underline" to="/signup">Signup</Link>}
        {role === "admin" && <Link className="hover:underline" to="/admin">Admin</Link>}
        {token && (
          <button className="ml-2 bg-white text-blue-600 px-2 py-1 rounded" onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}
