import Navbar from "@/app/components/Navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full bg-gray-50">
      {/* Navbar a la izquierda */}
      <Navbar />

      {/* Contenido principal ocupa el resto */}
      <main className="flex-1 p-6 overflow-auto">{children}</main>
    </div>
  );
}
