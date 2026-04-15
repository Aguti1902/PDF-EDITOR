import type { Metadata } from "next";
import { toolsByCategory } from "@/config/tools";
import { CategoryToolsPage } from "@/components/marketing/CategoryToolsPage";

export const metadata: Metadata = {
  title: "Convertir de PDF — Todas las herramientas | PDF Editor",
  description:
    "Convierte tus archivos PDF a Word, Excel, PowerPoint, JPG, PNG y más formatos. Gratis, rápido y sin instalar nada.",
  alternates: { canonical: "/convertir-de-pdf" },
};

export default function Page() {
  const categoryTools = toolsByCategory["convert-from"];

  return (
    <CategoryToolsPage
      title="Convertir de PDF"
      subtitle="Transforma tus PDFs al formato que necesites: Word, Excel, PowerPoint, imágenes y más"
      description={`${categoryTools.length} herramientas disponibles · Conversión online gratuita · Sin instalar software`}
      accentColor="#16A34A"
      bgColor="#F0FDF4"
      icon="FileOutput"
      categoryTools={categoryTools}
    />
  );
}
