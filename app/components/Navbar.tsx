"use client";
import Link from "next/link";

interface User {
  id: string;
  name: string;
  role: "tesorero" | "director" | "admin";
  ministryId?: string;
}

export default function Navbar({ user }: { user: User }) {
  const logout = () => {
    window.location.href = "/login";
  };

  return (
    <aside className="w-64 bg-gray-800 text-white p-6 flex flex-col gap-4">
      <h2 className="text-xl font-bold mb-4">
        <i className="fa-solid fa-coins mr-2"></i> IASD Gastos
      </h2>

      {user.role === "tesorero" && (
        <>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 hover:underline"
          >
            <i className="fa-solid fa-chart-line"></i> Dashboard
          </Link>
          <Link
            href="/dashboard/expenses"
            className="flex items-center gap-2 hover:underline"
          >
            <i className="fa-solid fa-money-bill-wave"></i> Todos los gastos
          </Link>
          <Link
            href="/ministries"
            className="flex items-center gap-2 hover:underline"
          >
            <i className="fa-solid fa-building"></i> Ministerios
          </Link>
          <Link
            href="/files-view"
            className="flex items-center gap-2 hover:underline"
          >
            <i className="fa-solid fa-folder-open"></i> Files View
          </Link>
        </>
      )}

      {user.role === "director" && (
        <>
          <Link
            href={`/dashboard/ministerio/${user.ministryId}`}
            className="flex items-center gap-2 hover:underline"
          >
            <i className="fa-solid fa-person-chalkboard"></i> Mi ministerio
          </Link>
          <Link
            href={`/ministries/${user.ministryId}/expenses`}
            className="flex items-center gap-2 hover:underline"
          >
            <i className="fa-solid fa-file-invoice-dollar"></i> Gastos
          </Link>
        </>
      )}

      {user.role === "admin" && (
        <>
          <Link
            href="/admin"
            className="flex items-center gap-2 hover:underline"
          >
            <i className="fa-solid fa-user-shield"></i> Admin
          </Link>
          <Link
            href="/admin/users"
            className="flex items-center gap-2 hover:underline"
          >
            <i className="fa-solid fa-users"></i> Usuarios
          </Link>
          <Link
            href="/admin/settings"
            className="flex items-center gap-2 hover:underline"
          >
            <i className="fa-solid fa-gear"></i> Configuración
          </Link>
        </>
      )}

      <button
        className="mt-auto bg-red-600 p-2 rounded text-white flex items-center gap-2 hover:bg-red-700"
        onClick={logout}
      >
        <i className="fa-solid fa-right-from-bracket"></i> Cerrar sesión
      </button>
    </aside>
  );
}
