"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  ChevronDown,
  Menu,
  Zap,
  FileText,
  Pencil,
  PenLine,
  ClipboardList,
  MessageSquare,
  ALargeSmall,
  Highlighter,
  Paintbrush,
  ImagePlus,
  Layers,
  Scissors,
  Minimize2,
  RotateCw,
  Trash2,
  ArrowUpDown,
  FileCode,
  FileImage,
  Table,
  Monitor,
  LayoutDashboard,
  LogOut,
  User,
  Stamp,
  Crop,
  ScanText,
  Sheet as SheetIcon,
  Image as ImageIcon,
  LayoutTemplate,
  Presentation,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";

// ── Dropdown columns matching the reference design ───────────────────────────
const editToolsCol = {
  label: "Editar PDF",
  color: "#2563EB",
  items: [
    { label: "Edit PDF",            href: "/edit-pdf",         icon: Pencil },
    { label: "Sign PDF",            href: "/sign-pdf",         icon: PenLine },
    { label: "Add Watermark",       href: "/watermark-pdf",    icon: Stamp },
    { label: "Annotate PDF",        href: "/annotate-pdf",     icon: MessageSquare },
    { label: "Highlight PDF",       href: "/highlight-pdf",    icon: Highlighter },
    { label: "Draw on PDF",         href: "/draw-pdf",         icon: Paintbrush },
    { label: "Add Image to PDF",    href: "/add-image-pdf",    icon: ImagePlus },
    { label: "Add Text to PDF",     href: "/add-text-pdf",     icon: ALargeSmall },
    { label: "Fill PDF Forms",      href: "/fill-pdf",         icon: ClipboardList },
    { label: "OCR PDF",             href: "/ocr-pdf",          icon: ScanText },
    { label: "Create Template",     href: "/create-template",  icon: LayoutTemplate },
  ],
};

const organizeToolsCol = {
  label: "Organizar PDF",
  color: "#7C3AED",
  items: [
    { label: "Merge PDF",           href: "/merge-pdf",        icon: Layers },
    { label: "Split PDF",           href: "/split-pdf",        icon: Scissors },
    { label: "Compress PDF",        href: "/compress-pdf",     icon: Minimize2 },
    { label: "Rotate PDF",          href: "/rotate-pdf",       icon: RotateCw },
    { label: "Crop PDF",            href: "/crop-pdf",         icon: Crop },
    { label: "Delete Pages",        href: "/delete-pages",     icon: Trash2 },
    { label: "Reorder Pages",       href: "/reorder-pages",    icon: ArrowUpDown },
    { label: "Compress Image",      href: "/compress-image",   icon: ImageIcon },
  ],
};

const convertFromCol = {
  label: "Convertir de PDF",
  color: "#059669",
  items: [
    { label: "PDF to Word",         href: "/pdf-to-word",          icon: FileCode },
    { label: "PDF to Excel",        href: "/pdf-to-excel",         icon: SheetIcon },
    { label: "PDF to PowerPoint",   href: "/pdf-to-powerpoint",    icon: Monitor },
    { label: "PDF to JPG",          href: "/pdf-to-jpg",           icon: FileImage },
    { label: "PDF to PNG",          href: "/pdf-to-png",           icon: FileImage },
  ],
};

const convertToCol = {
  label: "Convertir a PDF",
  color: "#D97706",
  items: [
    { label: "Word to PDF",         href: "/word-to-pdf",          icon: FileCode },
    { label: "Excel to PDF",        href: "/excel-to-pdf",         icon: Table },
    { label: "PowerPoint to PDF",   href: "/powerpoint-to-pdf",    icon: Presentation },
    { label: "JPG to PDF",          href: "/jpg-to-pdf",           icon: FileImage },
    { label: "PNG to PDF",          href: "/png-to-pdf",           icon: FileImage },
  ],
};

interface UserInfo {
  email: string;
  name?: string;
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState<UserInfo | null>(null);
  const { t, messages } = useLanguage();
  const nav = messages ? t("nav") : null;
  const tools = messages ? t("tools") : null;

  useEffect(() => {
    fetch("/api/auth/me")
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data?.user) setUser(data.user); })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setUser(null);
    window.location.href = "/";
  };

  const userInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : user?.email?.charAt(0).toUpperCase() ?? "U";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <FileText className="h-4 w-4" />
          </div>
          <span className="gradient-text">PDF Editor</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1">
                {nav?.tools ?? "All Tools"}{" "}
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[860px] p-6" sideOffset={8}>
              <div className="grid grid-cols-4 gap-6">
                {/* Column 1: Edit */}
                <div>
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: editToolsCol.color }}>
                    {editToolsCol.label}
                  </p>
                  <div className="space-y-0.5">
                    {editToolsCol.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <DropdownMenuItem key={item.href} asChild>
                          <Link href={item.href} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                              <Icon className="h-3 w-3" />
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        </DropdownMenuItem>
                      );
                    })}
                  </div>
                </div>
                {/* Column 2: Organize */}
                <div>
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: organizeToolsCol.color }}>
                    {organizeToolsCol.label}
                  </p>
                  <div className="space-y-0.5">
                    {organizeToolsCol.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <DropdownMenuItem key={item.href} asChild>
                          <Link href={item.href} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-purple-100 text-purple-600">
                              <Icon className="h-3 w-3" />
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        </DropdownMenuItem>
                      );
                    })}
                  </div>
                </div>
                {/* Column 3: Convert from PDF */}
                <div>
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: convertFromCol.color }}>
                    {convertFromCol.label}
                  </p>
                  <div className="space-y-0.5">
                    {convertFromCol.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <DropdownMenuItem key={item.href} asChild>
                          <Link href={item.href} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-green-100 text-green-700">
                              <Icon className="h-3 w-3" />
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        </DropdownMenuItem>
                      );
                    })}
                    <DropdownMenuItem asChild>
                      <Link href="/#tools" className="flex items-center gap-1.5 px-2 py-1.5 text-xs text-primary font-medium hover:bg-accent rounded-md">
                        Ver todo <ArrowRight className="h-3 w-3" />
                      </Link>
                    </DropdownMenuItem>
                  </div>
                </div>
                {/* Column 4: Convert to PDF */}
                <div>
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider" style={{ color: convertToCol.color }}>
                    {convertToCol.label}
                  </p>
                  <div className="space-y-0.5">
                    {convertToCol.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <DropdownMenuItem key={item.href} asChild>
                          <Link href={item.href} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-amber-100 text-amber-700">
                              <Icon className="h-3 w-3" />
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        </DropdownMenuItem>
                      );
                    })}
                    <DropdownMenuItem asChild>
                      <Link href="/#tools" className="flex items-center gap-1.5 px-2 py-1.5 text-xs text-primary font-medium hover:bg-accent rounded-md">
                        Ver todo <ArrowRight className="h-3 w-3" />
                      </Link>
                    </DropdownMenuItem>
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="sm" asChild>
            <Link href="/pricing">{nav?.pricing ?? "Pricing"}</Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/blog">{nav?.blog ?? "Blog"}</Link>
          </Button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-1 md:flex">
          <LanguageSwitcher />

          {user ? (
            /* ── Logged-in user menu ── */
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {userInitial}
                  </span>
                  <span className="hidden max-w-[120px] truncate text-sm lg:inline">
                    {user.name ?? user.email}
                  </span>
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium truncate">{user.name ?? "User"}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" className="flex items-center gap-2 cursor-pointer">
                    <LayoutDashboard className="h-4 w-4" />
                    {nav?.dashboard ?? "Dashboard"}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile" className="flex items-center gap-2 cursor-pointer">
                    <User className="h-4 w-4" />
                    {nav?.profile ?? "Profile"}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="flex items-center gap-2 cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  {nav?.signOut ?? "Sign Out"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            /* ── Guest buttons ── */
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">{nav?.signIn ?? "Sign In"}</Link>
              </Button>
              <Button size="sm" className="gap-1.5" asChild>
                <Link href="/signup">
                  <Zap className="h-3.5 w-3.5" />
                  {nav?.getStarted ?? "Get Started"}
                </Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center gap-1 md:hidden">
          <LanguageSwitcher compact />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto">
              <div className="mt-6 space-y-6">

                {user && (
                  <div className="flex items-center gap-3 rounded-lg bg-muted/50 px-3 py-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {userInitial}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{user.name ?? "User"}</p>
                      <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <Button variant="ghost" className="justify-start" asChild>
                    <Link href="/pricing" onClick={() => setMobileOpen(false)}>
                      {nav?.pricing ?? "Pricing"}
                    </Link>
                  </Button>
                  <Button variant="ghost" className="justify-start" asChild>
                    <Link href="/blog" onClick={() => setMobileOpen(false)}>
                      {nav?.blog ?? "Blog"}
                    </Link>
                  </Button>
                </div>

                {[editToolsCol, organizeToolsCol, convertFromCol, convertToCol].map((group) => (
                  <div key={group.label}>
                    <p className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: group.color }}>
                      {group.label}
                    </p>
                    <div className="space-y-0.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Button
                            key={item.href}
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start gap-2"
                            asChild
                          >
                            <Link href={item.href} onClick={() => setMobileOpen(false)}>
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
                                <Icon className="h-3 w-3" />
                              </span>
                              {item.label}
                            </Link>
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="border-t pt-4 space-y-2">
                  {user ? (
                    <>
                      <Button variant="outline" className="w-full justify-start gap-2" asChild>
                        <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                          <LayoutDashboard className="h-4 w-4" />
                          {nav?.dashboard ?? "Dashboard"}
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        className="w-full justify-start gap-2 text-destructive hover:text-destructive"
                        onClick={() => { setMobileOpen(false); handleLogout(); }}
                      >
                        <LogOut className="h-4 w-4" />
                        {nav?.signOut ?? "Sign Out"}
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="outline" className="w-full" asChild>
                        <Link href="/login" onClick={() => setMobileOpen(false)}>
                          {nav?.signIn ?? "Sign In"}
                        </Link>
                      </Button>
                      <Button className="w-full" asChild>
                        <Link href="/signup" onClick={() => setMobileOpen(false)}>
                          {nav?.getStarted ?? "Get Started"}
                        </Link>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
