import { writeFile } from "fs/promises";
import path from "path";
import db from "@/app/lib/db"; // <-- importa la conexión

export async function POST(request) {
  const data = await request.formData();
  const file = data.get("file");

  if (!file) {
    return new Response(JSON.stringify({ error: "No file uploaded" }), { status: 400 });
  }

  // Guardar archivo en /public
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const filePath = path.join(process.cwd(), "public", file.name);
  await writeFile(filePath, buffer);

  // Insertar en SQLite
  const stmt = db.prepare("INSERT INTO uploads (filename) VALUES (?)");
  stmt.run(file.name);

  console.log("File uploaded and registered:", file.name);

  return new Response(JSON.stringify({
    message: "File uploaded and saved in DB!",
    filename: file.name
  }));
}

export async function GET() {
  const rows = db.prepare("SELECT * FROM uploads ORDER BY uploaded_at DESC").all();
  return new Response(JSON.stringify(rows));
}
