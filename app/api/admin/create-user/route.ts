// app/api/admin/create-user/route.ts
import { NextResponse } from "next/server";
import { adminDB } from "@/app/lib/firebaseAdmin";

interface UserInDB {
  active: boolean,
  email: string,
  role: string,
}

export async function POST(req: Request) {
  try {
    const { uid, email, role } = await req.json();

    if (!email || !role) {
      return NextResponse.json({ error: "Faltan datos" }, { status: 400 });
    }

    const user:UserInDB = {
      active: true,
      email: email,
      role: role
    } 

    // Crear usuario en Firebase Auth - No debería porque ya está
    // const userRecord = await adminAuth.createUser({
    //   email,
    //   password: "Temporal123!", // Puedes usar un password por defecto y luego cambiarlo
    // });

    // Guardar en Firestore solo los campos que quieres
    await adminDB.collection("users").doc(uid).set(user);

    return NextResponse.json({ success: true, email });
  } catch (err: unknown) {
    console.error("Error creando usuario:", err);
    const message =
    err instanceof Error ? err.message : "Error desconocido";
    return NextResponse.json(
      { error: message || "Error desconocido" },
      { status: 400 }
    );
  }
}
