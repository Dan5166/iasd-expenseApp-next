import React from "react";

// --- Tipos de botón permitidos ---
type ButtonType = "accept" | "cancel" | "warning" | "info";

interface ButtonProps {
  handleClick: () => void;
  type: ButtonType;
  text: string;
  icon?: string;
  iconFirst?: boolean;
}

// --- Estilos por tipo ---
const buttonStyles: Record<ButtonType, string> = {
  accept: "bg-green-600 hover:bg-green-700 text-white",
  cancel: "bg-red-600 hover:bg-red-700 text-white",
  warning: "bg-yellow-500 hover:bg-yellow-600 text-black",
  info: "bg-blue-600 hover:bg-blue-700 text-white",
};

export default function Button({
  handleClick,
  type,
  text,
  icon,
  iconFirst = false,
}: ButtonProps) {
  return (
    <button
      onClick={handleClick}
      className={`p-2 rounded-lg font-medium transition w-full flex items-center justify-center gap-2 ${buttonStyles[type]}`}
    >
      {icon && iconFirst && <span>{icon}</span>}
      {text}
      {icon && !iconFirst && <span>{icon}</span>}
    </button>
  );
}
