"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function SolicitarUnirsePage() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [uid, setUid] = useState(searchParams.get("uid"));
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [submitedForm, setSubmitedForm] = useState(false);
  const [submitExist, setSubmitExist] = useState(false);

  const router = useRouter();

  const handleClick = () => {
    setSubmitExist(false); // 🔹 Reinicia el estado
    router.push("/login"); // 🔹 Redirige al login
  };

  useEffect(() => {
    if (uid) {
      console.log("✅ UID recibido:", uid);
    }
  }, [uid]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/solicitudes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, uid, message }),
      });

      const data = await res.json();

      if (res.status === 409) {
        console.error("Ya existe una solicitud con este UID");
        setError(data.error);
        setSubmitExist(true);
        return;
      }

      if (!res.ok) {
        throw new Error(data.error || "Error al enviar la solicitud");
      }

      setSuccess(true);
      setName("");
      setUid("");
      setMessage("");
      setSubmitedForm(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Error al enviar la solicitud");
    } finally {
      setLoading(false);
    }
  };

  if (!uid) {
    if (submitedForm) {
      return (
        <div className="flex flex-col items-center justify-center bg-gray-50 text-center px-6">
          <h1 className="text-2xl font-semibold text-green-500 mb-4">
            ✅ Datos enviados.
          </h1>
          <p className="text-gray-600 mb-6">
            Espera confirmacion e inicia sesion nuevamente.
          </p>
          <Link
            href="/login"
            className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-medium transition-all duration-150 shadow-sm"
          >
            Ir al Login
          </Link>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center justify-centertext-center px-6">
        <h1 className="text-2xl font-semibold text-red-500 mb-4">
          Acceso no válido
        </h1>
        <p className="text-gray-600 mb-6">
          No se recibió tu identificación de usuario. Inicia sesión nuevamente.
        </p>
        <Link
          href="/login"
          className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-medium transition-all duration-150 shadow-sm"
        >
          Ir al Login
        </Link>
      </div>
    );
  }

  if (submitExist) {
    return (
      <div className="flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-2xl font-semibold text-red-500 mb-4">
          La solicitud ya existe.
        </h1>
        <p className="text-gray-600 mb-6">
          Espera su aceptación para ingresar. En caso de urgencia, contactate a
          ---@---.cl
        </p>
        <button
          onClick={handleClick}
          className="bg-blue-500 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-600 transition-all duration-150"
        >
          Ir al Login
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto rounded-xl text-gray-800">
      <div className="flex items-center gap-2 mb-3 justify-center">
        <i className="fa-solid fa-paper-plane" />
        <h1 className="text-3xl font-bold text-center">Solicitar unirse</h1>
      </div>

      {/* 🔹 Texto informativo */}
      <p className="text-center text-gray-600">
        Aún no tienes una cuenta asociada.
      </p>
      <p className="text-center text-gray-600 mb-6">
        Completa este formulario para enviar tu solicitud.
      </p>

      {success && (
        <p className="text-green-600 mb-4 text-center">
          ¡Solicitud enviada correctamente!
        </p>
      )}

      {error && <p className="text-red-600 mb-4 text-center">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <textarea
          placeholder="Mensaje (opcional)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={4}
        />

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-3 bg-blue-500 text-white px-6 py-3 rounded-md font-semibold shadow-md hover:bg-blue-600 active:scale-95 transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? "Enviando..." : "Enviar solicitud"}
        </button>
      </form>

      {/* 🔹 Botón para ir al Login */}
      <div className="text-center mt-6">
        <p className="text-gray-600 mb-2">¿Ya tienes una cuenta?</p>
        <Link
          href="/login"
          className="inline-block bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-medium transition-all duration-150 shadow-sm"
        >
          Ir al Login
        </Link>
      </div>
    </div>
  );
}
