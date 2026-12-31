"use client";

import { usePathname } from "next/navigation";
import ForestScene from "@/components/illustrations/ForestScene";

export default function AuthIllustration() {
  const pathname = usePathname();
  const animal = pathname?.startsWith("/register") ? "rhino" : "tiger";

  return (
    <ForestScene animal={animal} className="absolute inset-0 h-full w-full" />
  );
}
