"use client";

import Link from "next/link";
import { tools } from "@/config/tools";
import * as Icons from "lucide-react";
import { ArrowLeft } from "lucide-react";

function ToolCard({ tool }: { tool: (typeof tools)[0] }) {
  const IconComponent =
    (Icons as unknown as Record<string, Icons.LucideIcon>)[tool.icon] ?? Icons.FileText;

  return (
    <Link
      href={`/${tool.slug}`}
      className="group flex items-center gap-4 rounded-2xl border bg-white p-5 hover:border-primary/40 hover:shadow-lg transition-all"
    >
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl shadow-sm"
        style={{ backgroundColor: tool.bgColor }}
      >
        <IconComponent className="h-7 w-7" style={{ color: tool.color }} />
      </div>
      <div className="min-w-0">
        <p className="font-bold text-base leading-snug group-hover:text-primary transition-colors">
          {tool.name}
        </p>
        <p className="mt-0.5 text-sm text-muted-foreground line-clamp-2">{tool.description}</p>
      </div>
      <Icons.ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-1 transition-all ml-auto" />
    </Link>
  );
}

interface Props {
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  bgColor: string;
  icon: string;
  categoryTools: (typeof tools)[0][];
}

export function CategoryToolsPage({
  title,
  subtitle,
  description,
  accentColor,
  bgColor,
  icon,
  categoryTools,
}: Props) {
  const IconComp =
    (Icons as unknown as Record<string, Icons.LucideIcon>)[icon] ?? Icons.FileText;

  return (
    <main className="min-h-screen bg-[#f8f9fb]">

      {/* Hero */}
      <div className="border-b bg-white">
        <div className="container mx-auto max-w-5xl px-4 py-14 text-center">
          <Link
            href="/#tools"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
          <div
            className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl shadow-md"
            style={{ backgroundColor: bgColor }}
          >
            <IconComp className="h-10 w-10" style={{ color: accentColor }} />
          </div>
          <h1 className="mb-3 text-4xl font-extrabold tracking-tight lg:text-5xl">
            {title}
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Grid de herramientas */}
      <div className="container mx-auto max-w-5xl px-4 py-14">
        <p className="mb-8 text-sm text-muted-foreground">{description}</p>

        <div className="grid gap-4 sm:grid-cols-2">
          {categoryTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>

    </main>
  );
}
