import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const signup = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/signup", form);
      alert("Registered successfully!");
      navigate("/login");
    } catch {
      alert("Error registering user");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 shadow-md bg-white rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>
      <input
        placeholder="Name"
        className="border p-2 w-full mb-2"
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        className="border p-2 w-full mb-2"
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-2"
        onChange={e => setForm({ ...form, password: e.target.value })}
      />
      <button
        className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700"
        onClick={signup}
      >
        Signup
      </button>
    </div>
  );
}
