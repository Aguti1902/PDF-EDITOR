import type { Metadata } from "next";
import { toolsByCategory } from "@/config/tools";
import { CategoryToolsPage } from "@/components/marketing/CategoryToolsPage";

export const metadata: Metadata = {
  title: "Editar & Firmar PDF — Todas las herramientas | PDF Editor",
  description:
    "Edita, firma, anota, organiza y protege tus PDFs online. Todas las herramientas de edición PDF en un solo lugar. Gratis y sin instalar nada.",
  alternates: { canonical: "/editar-pdf" },
};

export default function Page() {
  const categoryTools = [
    ...toolsByCategory["edit"],
    ...toolsByCategory["organize"],
  ];

  return (
    <CategoryToolsPage
      title="Editar & Firmar PDF"
      subtitle="Edita, anota, firma, organiza y protege tus documentos PDF directamente en el navegador"
      description={`${categoryTools.length} herramientas disponibles · 100% online y gratuito · Sin instalar software`}
      accentColor="#2563EB"
      bgColor="#EFF6FF"
      icon="Pencil"
      categoryTools={categoryTools}
    />
  );
}
