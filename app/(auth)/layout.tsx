export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-[#162456] to-blue-600 p-4 w-full">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-2xl">
        {children}
      </div>
    </div>
  );
}
