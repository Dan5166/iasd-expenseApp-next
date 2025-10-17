"use client";

import { useState } from "react";
import Button from "@/app/components/Button";

// --- Tipo de los archivos subidos ---
interface Upload {
  id: string | number;
  filename: string;
  uploaded_at: string;
}

function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) return;

    const form = new FormData();
    form.set("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: form,
    });

    const data = await res.json();
    console.log(data);

    // refrescar la lista después de subir
    await fetchUploads();
  };

  const fetchUploads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/upload", { method: "GET" });
      const data: Upload[] = await res.json();
      setUploads(data);
    } catch (err) {
      console.error("Error fetching uploads:", err);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 gap-6">
      <form
        className="flex flex-col gap-4 p-6 bg-white shadow-md rounded-xl w-full max-w-sm"
        onSubmit={handleUpload}
      >
        <h2 className="text-xl font-semibold text-gray-700 text-center">
          Upload File
        </h2>

        <label className="text-sm font-medium text-gray-600">
          Selecciona un archivo
        </label>
        <input
          type="file"
          className="border border-gray-300 rounded-lg p-2 text-gray-500 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          onChange={(e) => {
            setFile(e.target.files?.[0] || null);
          }}
        />

        <button
          type="submit"
          className="p-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
        >
          Upload
        </button>
      </form>

      <div className="w-full max-w-sm flex flex-col items-center gap-4">
        <Button
          type="accept"
          text="Ver archivos subidos"
          handleClick={fetchUploads}
          icon="✅"
        />

        {loading && <p className="text-gray-600">Cargando...</p>}

        <ul className="w-full bg-white shadow rounded-xl divide-y divide-gray-200">
          {uploads.map((u) => (
            <li key={u.id} className="p-3 text-sm flex justify-between">
              <a
                href={`/${u.filename}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col"
              >
                <span className="text-blue-600 hover:underline">
                  {u.filename}
                </span>
                <span className="text-gray-500 text-xs">
                  {new Date(u.uploaded_at).toLocaleString()}
                </span>
              </a>
            </li>
          ))}
          {uploads.length === 0 && !loading && (
            <li className="p-3 text-sm text-gray-800 text-center">
              No hay archivos
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default HomePage;
