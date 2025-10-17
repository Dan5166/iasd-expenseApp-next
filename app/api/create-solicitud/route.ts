import { NextResponse } from "next/server";
import { adminAuth, adminDB } from "@/app/lib/firebaseAdmin";

export async function POST(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader) {
    return NextResponse.json({ error: "No token" }, { status: 401 });
  }

  const token = authHeader.split("Bearer ")[1];

  try {
    const decoded = await adminAuth.verifyIdToken(token);

    // Validación de solicitud duplicada de usuario
    const doc = await adminDB.collection("solicitudes").doc(decoded.uid).get();
    if (doc.exists) {
      return NextResponse.json(
        {
          error: "Ya hay una solicitud activa para este usuario",
          uid: decoded.uid,
        },
        { status: 403 }
      );
    }

    const userData = doc.data();

    // Validar si está activo
    if (!userData?.active) {
      return NextResponse.json({ error: "Usuario inactivo" }, { status: 403 });
    }

    // Validar acceso a admin si se requiere (puedes usar en front o rutas específicas)
    console.log("DECODED UID:   ", decoded.uid);
    return NextResponse.json({
      success: true,
      uid: decoded.uid,
      email: decoded.email,
      role: userData.role,
    });
  } catch (err) {
    return NextResponse.json({ error: "Token inválido" }, { status: 401 });
  }
}
