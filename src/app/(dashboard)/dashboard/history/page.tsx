"use client";

import { useState, useEffect } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FileText, Search, Clock, Info, Loader2 } from "lucide-react";
import type { Metadata } from "next";

interface UserInfo {
  name: string | null;
  email: string;
  subscriptionStatus?: string;
}

interface DocumentEntry {
  id: string;
  title: string;
  fileSize: number;
  pageCount: number;
  createdAt: string;
  updatedAt: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function HistoryPage() {
  const [user,    setUser]    = useState<UserInfo | null>(null);
  const [docs,    setDocs]    = useState<DocumentEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search,  setSearch]  = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [meRes, docsRes] = await Promise.all([
          fetch("/api/auth/me"),
          fetch("/api/documents"),
        ]);
        if (meRes.ok) {
          const { user: u } = await meRes.json();
          if (u) setUser({ name: u.name ?? null, email: u.email, subscriptionStatus: u.subscription?.status });
        }
        if (docsRes.ok) {
          const { documents } = await docsRes.json();
          setDocs(documents ?? []);
        }
      } catch {
        // offline / unauthenticated
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = docs.filter(d =>
    d.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardShell user={user ?? { name: null, email: "" }}>
      <div className="space-y-6 p-6">
        <div>
          <h1 className="text-2xl font-bold">File History</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your saved documents. Open the PDF Editor and use <strong>Save</strong> to store your work here.
          </p>
        </div>

        {/* Privacy notice */}
        <div className="flex items-start gap-2 rounded-lg border bg-blue-50 p-3 text-xs text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
          <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
          <p>
            Documents saved here are stored securely in your account. Original processed files are auto-deleted
            from our servers after 2 hours if not explicitly saved.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search files..."
            className="pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base">
              {loading ? "Loading…" : `All Files (${filtered.length})`}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-16 text-center text-sm text-muted-foreground">
                <FileText className="h-10 w-10 opacity-30" />
                <p className="font-medium">No saved documents yet</p>
                <p className="text-xs">
                  Open a PDF in the editor and click <strong>Save</strong> to see it here.
                </p>
              </div>
            ) : (
              <div className="divide-y">
                {filtered.map((file) => (
                  <div key={file.id} className="flex items-center gap-4 px-6 py-3 hover:bg-muted/20">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-medium">{file.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {file.pageCount} {file.pageCount === 1 ? "page" : "pages"} · {formatBytes(file.fileSize)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatDate(file.updatedAt)}
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs dark:bg-green-900/20 dark:text-green-300">
                        saved
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 text-xs"
                        onClick={() => window.location.href = `/editor?docId=${file.id}`}
                      >
                        Open
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
