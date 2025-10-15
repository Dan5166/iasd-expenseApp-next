"use client";

import { useRouter } from "next/navigation";

interface NavButtonProps {
  to: string;
  text: string;
  color?: string;
}

export default function NavButton({
  to,
  text,
  color = "blue",
}: NavButtonProps) {
  const router = useRouter();
  return (
    <button
      onClick={() => router.push(to)}
      className={`p-2 rounded-lg bg-${color}-600 text-white hover:bg-${color}-700 transition`}
    >
      {text}
    </button>
  );
}
