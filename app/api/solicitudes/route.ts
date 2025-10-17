import { NextResponse } from "next/server";
import { adminDB } from "@/app/lib/firebaseAdmin";
import admin from "firebase-admin"; // ✅ Importa admin también

export async function POST(req: Request) {
  try {
    const { name, uid, message } = await req.json();

    if (!uid || !name) {
      return NextResponse.json(
        { error: "Faltan datos obligatorios" },
        { status: 400 }
      );
    }

    const solicitudesRef = adminDB.collection("solicitudes");
    // Validación real de solicitud
    const doc = await solicitudesRef.doc(uid).get();
    // const querySnapshot = await solicitudesRef.where("uid", "==", uid).get();

    if (doc.exists) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Ya existe una solicitud pendiente o enviada para este usuario.",
        },
        { status: 409 }
      );
    }

    // Creamos un documento con ID igual al UID del usuario
    await solicitudesRef.doc(uid).set({
      name,
      uid,
      message: message || "",
      status: "pendiente",
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Error en /api/solicitudes:", err);
    return NextResponse.json(
      { error: "Error al procesar la solicitud" },
      { status: 500 }
    );
  }
}
