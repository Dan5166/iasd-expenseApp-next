// app/api/admin/create-user/route.ts
import { NextResponse } from "next/server";
import { adminAuth, adminDB } from "@/app/lib/firebaseAdmin";

export async function POST(req: Request) {
  try {
    const { email, role } = await req.json();

    if (!email || !role) {
      return NextResponse.json({ error: "Faltan datos" }, { status: 400 });
    }

    // Crear usuario en Firebase Auth
    const userRecord = await adminAuth.createUser({
      email,
      password: "Temporal123!", // Puedes usar un password por defecto y luego cambiarlo
    });

    // Guardar en Firestore solo los campos que quieres
    await adminDB.collection("users").doc(userRecord.uid).set({
      email,
      role,
      active: true,
    });

    return NextResponse.json({ success: true, email });
  } catch (err: any) {
    console.error("Error creando usuario:", err);
    return NextResponse.json(
      { error: err.message || "Error desconocido" },
      { status: 400 }
    );
  }
}
