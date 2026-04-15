"use client";

import { useState } from "react";
import Link from "next/link";
import { tools, toolsByCategory } from "@/config/tools";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

/* ─── Tarjeta individual ──────────────────────────────────────── */
function ToolCard({ tool }: { tool: (typeof tools)[0] }) {
  const IconComponent =
    (Icons as unknown as Record<string, Icons.LucideIcon>)[tool.icon] ?? Icons.FileText;

  return (
    <Link
      href={`/${tool.slug}`}
      className="group flex flex-col items-start gap-3 rounded-2xl border bg-white p-5 hover:border-primary/40 hover:shadow-md transition-all"
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl"
        style={{ backgroundColor: tool.bgColor }}
      >
        <IconComponent className="h-6 w-6" style={{ color: tool.color }} />
      </div>
      <div>
        <p className="font-bold text-sm leading-snug group-hover:text-primary transition-colors">
          {tool.name}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">{tool.description}</p>
      </div>
    </Link>
  );
}

/* ─── Configuración de tabs ───────────────────────────────────── */
const TABS = [
  {
    id:          "edit",
    labelKey:    "editSign",
    defaultLabel:"Editar PDF",
    icon:        "Pencil",
    color:       "#2563EB",
    verTodoHref: "/editar-pdf",
    getTools:    () => [...toolsByCategory["edit"], ...toolsByCategory["organize"]],
  },
  {
    id:          "convert-from",
    labelKey:    "pdfTo",
    defaultLabel:"Convertir de PDF",
    icon:        "FileOutput",
    color:       "#16A34A",
    verTodoHref: "/convertir-de-pdf",
    getTools:    () => toolsByCategory["convert-from"],
  },
  {
    id:          "convert-to",
    labelKey:    "toPdf",
    defaultLabel:"Convertir a PDF",
    icon:        "FileInput",
    color:       "#EA580C",
    verTodoHref: "/convertir-a-pdf",
    getTools:    () => toolsByCategory["convert-to"],
  },
] as const;

/* ─── Componente principal ────────────────────────────────────── */
export function ToolsGrid() {
  const { t, messages } = useLanguage();
  const tg = messages ? t("toolsGrid") : null;

  const [activeTab, setActiveTab] = useState<string>("edit");

  const activeConfig = TABS.find((tb) => tb.id === activeTab)!;
  const activeTools  = activeConfig.getTools();
  /* Mostramos máximo 8 en la home; el resto en la página "Ver todo" */
  const previewTools = activeTools.slice(0, 8);

  return (
    <section id="tools" className="py-20 border-t bg-[#f8f9fb]">
      <div className="container mx-auto max-w-7xl px-4">

        {/* Encabezado */}
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight lg:text-4xl">
            {tg?.title ?? "Todo lo que necesitas para tus PDFs"}
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            {tg?.subtitle ?? "30 herramientas PDF profesionales en un solo lugar. Sin instalar nada."}
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {TABS.map((tab) => {
            const IconComp =
              (Icons as unknown as Record<string, Icons.LucideIcon>)[tab.icon] ?? Icons.FileText;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all",
                  isActive
                    ? "text-white shadow-md"
                    : "bg-white text-muted-foreground hover:border-gray-300 hover:text-foreground"
                )}
                style={isActive ? { backgroundColor: tab.color, borderColor: tab.color } : {}}
              >
                <IconComp className="h-4 w-4" />
                {tg?.[tab.labelKey as keyof typeof tg] ?? tab.defaultLabel}
              </button>
            );
          })}
        </div>

        {/* Grid de herramientas */}
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {previewTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

        {/* Ver todo */}
        {activeConfig.verTodoHref && (
          <div className="mt-8 flex justify-center">
            <Link
              href={activeConfig.verTodoHref}
              className="inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold transition-all hover:shadow-md"
              style={{ color: activeConfig.color, borderColor: activeConfig.color + "50" }}
            >
              Ver todas ({activeTools.length} herramientas)
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}
