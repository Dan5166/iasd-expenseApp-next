"use client";

import { useState } from "react";
import Button from "@/app/components/Button";

// --- Tipo de los archivos subidos ---
interface Upload {
  id: string | number;
  filename: string;
  uploaded_at: string;
}

function HomePage() {
  return (
    <>
      <h1>OLA</h1>
    </>
  );
}

export default HomePage;
