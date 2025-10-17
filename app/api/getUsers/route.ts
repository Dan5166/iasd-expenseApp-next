import { NextResponse } from "next/server";
import { adminAuth, adminDB } from "@/app/lib/firebaseAdmin";

export async function POST(req: Request) {
  console.log("=== API /getUsers llamada ===");

  const authHeader = req.headers.get("authorization");
  console.log("Authorization header:", authHeader);

  if (!authHeader) {
    console.log("❌ No hay token en la cabecera");
    return NextResponse.json({ error: "No token" }, { status: 401 });
  }

  const token = authHeader.split("Bearer ")[1];
  console.log("Token extraído:", token);

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    console.log("✅ Token verificado correctamente:", decoded);

    // --- Obtener todos los usuarios ---
    const usersSnapshot = await adminDB.collection("users").get();
    console.log("Número de documentos en 'users':", usersSnapshot.size);

    const users = usersSnapshot.docs.map((doc) => {
      console.log("Documento encontrado:", doc.id, doc.data());
      return { id: doc.id, ...doc.data() };
    });

    console.log("Usuarios procesados:", users);

    return NextResponse.json({ success: true, uid: decoded.uid, users });
  } catch (err: any) {
    console.error("❌ Error al verificar token o leer Firestore:", err.message);
    return NextResponse.json({ error: "Token inválido" }, { status: 401 });
  }
}
