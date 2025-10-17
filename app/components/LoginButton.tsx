"use client";

import { useState } from "react";
import {
  auth,
  provider,
  signInWithPopup,
  signOut,
} from "@/app/lib/firebaseClient";
import { useRouter } from "next/navigation";

export default function LoginButton() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);

    try {
      console.log("🔹 Intentando login con Google...");
      const result = await signInWithPopup(auth, provider);
      const loggedUser = result.user;
      setUser(loggedUser);

      console.log("✅ Usuario logueado:", loggedUser.email);

      // Obtener token y guardarlo en cookie
      const token = await loggedUser.getIdToken();
      if (token) {
        document.cookie = `token=${token}; path=/; Secure; SameSite=Lax`;
      }
      console.log("🔹 Token generado:", token);

      // Llamar a la API validate-user
      const res = await fetch("/api/validate-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      // Leer respuesta como texto primero
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: text };
      }

      console.log("🔹 Respuesta de la API:", data);

      // ✅ Redirección según autorización
      if (res.ok && data.success) {
        console.log("✅ Usuario autorizado, redirigiendo a dashboard...");
        router.push("/dashboard");
      } else if (res.status === 403) {
        console.log("❌ Usuario no autorizado, redirigiendo a solicitud...");
        console.log("UID:   ", data.uid);
        router.push(`/solicitar-unirse?uid=${data.uid}`);
      } else {
        console.error("❌ Error inesperado en login:", data);
      }
    } catch (err) {
      console.error("❌ Error en login o API:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    // Borrar cookie
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    console.log("🔹 Usuario cerró sesión");
    router.push("/login");
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {user ? (
        <div className="flex flex-col items-center justify-center bg-gray-50 text-gray-700">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-6 border-gray-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-lg font-medium">Cargando...</p>
          </div>
        </div>
      ) : (
        <button
          onClick={handleLogin}
          disabled={loading}
          className="flex items-center gap-3 bg-white text-gray-800 border border-gray-300 px-6 py-3 rounded-md font-semibold shadow-md hover:shadow-lg hover:bg-gray-50 active:scale-95 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          <i className="fa-brands fa-google text-gray-500 text-lg"></i>
          {loading ? "Cargando..." : "Iniciar sesión con Google"}
        </button>
      )}
    </div>
  );
}
