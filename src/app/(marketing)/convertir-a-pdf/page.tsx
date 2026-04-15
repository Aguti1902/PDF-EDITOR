import type { Metadata } from "next";
import { toolsByCategory } from "@/config/tools";
import { CategoryToolsPage } from "@/components/marketing/CategoryToolsPage";

export const metadata: Metadata = {
  title: "Convertir a PDF — Todas las herramientas | PDF Editor",
  description:
    "Convierte Word, Excel, PowerPoint, JPG, PNG y otros formatos a PDF. Gratis, rápido y sin instalar nada.",
  alternates: { canonical: "/convertir-a-pdf" },
};

export default function Page() {
  const categoryTools = toolsByCategory["convert-to"];

  return (
    <CategoryToolsPage
      title="Convertir a PDF"
      subtitle="Convierte cualquier formato a PDF: Word, Excel, PowerPoint, imágenes y más"
      description={`${categoryTools.length} herramientas disponibles · Conversión online gratuita · Sin instalar software`}
      accentColor="#EA580C"
      bgColor="#FFF7ED"
      icon="FileInput"
      categoryTools={categoryTools}
    />
  );
}
