"use client";

import { useState } from "react";

export default function CrearUsuarioPage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMensaje("");

    try {
      const res = await fetch("/api/admin/create-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role }),
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje(`Usuario creado correctamente: ${data.email}`);
        setEmail("");
        setRole("user");
      } else {
        setMensaje(`Error: ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      setMensaje("Error al crear el usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 gap-6 text-gray-800">
      <h1 className="text-2xl font-bold">Crear Usuario</h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 w-full max-w-sm"
      >
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded-md"
          required
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-2 rounded-md"
        >
          <option value="user">Usuario</option>
          <option value="admin">Admin</option>
        </select>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
        >
          {loading ? "Creando..." : "Crear Usuario"}
        </button>
      </form>
      {mensaje && <p className="text-center">{mensaje}</p>}
    </div>
  );
}
