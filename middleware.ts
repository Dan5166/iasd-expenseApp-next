// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Rutas públicas que no requieren login
const PUBLIC_PATHS = ["/login", "/api"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  console.log("INTENTANDO VALIDAR USUARIO para ruta:    ", pathname);

  // Permitir rutas públicas
  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Revisar token en cookies
  const token = req.cookies.get("token")?.value;

  if (!token) {
    console.log("No hay token");
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Token existe → dejar pasar (la validación real la hace la API)
  return NextResponse.next();
}

// Aplicar a todas las rutas excepto login y assets
export const config = {
  matcher: ["/((?!login|_next/static|favicon.ico).*)"],
};
