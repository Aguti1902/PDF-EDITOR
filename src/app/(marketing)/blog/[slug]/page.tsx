import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock } from "lucide-react";

/* ── Static post data (mirrors blog/page.tsx) ──────────────────────── */
const posts = [
  {
    slug: "how-to-sign-pdf-online",
    title: "How to Sign a PDF Online in 3 Steps (No Software Needed)",
    excerpt: "Learn the fastest way to add a legally-binding digital signature to any PDF document directly from your browser.",
    tag: "Tutorial",
    date: "Mar 28, 2026",
    readTime: "4 min read",
    content: `
Digital signatures are now legally binding in most countries — and you don't need to print, scan or install anything to add one to a PDF.

## Step 1: Upload your PDF
Go to PDF Editor's **Sign PDF** tool and drag-and-drop your document, or click "Select File" to browse.

## Step 2: Create your signature
Click **Sign** in the toolbar. You can:
- **Draw** your signature with your mouse or touchscreen
- **Type** your name and choose a font
- **Upload** an image of your handwritten signature

Resize and position the signature anywhere on the page.

## Step 3: Download
Click **Download** to save your signed PDF. The file is processed entirely in your browser — nothing is stored on our servers.

## Is it legally valid?
A typed or drawn signature on a PDF is considered a valid electronic signature (e-signature) under the ESIGN Act (US), eIDAS (EU) and similar laws worldwide. For contracts requiring a certified digital signature (with cryptographic key), you'll need a qualified trust service provider.

## Tips
- Use a **stylus** on a tablet for the most natural-looking signature
- If you need the signature to appear on multiple pages, duplicate it for each one
- Always save a copy of the original unsigned document
    `,
  },
  {
    slug: "compress-pdf-without-losing-quality",
    title: "How to Compress a PDF Without Losing Quality",
    excerpt: "File too large to send by email? Here's how to reduce PDF size while keeping your content sharp and readable.",
    tag: "Guide",
    date: "Mar 22, 2026",
    readTime: "5 min read",
    content: `
Large PDFs are a headache — email services typically cap attachments at 10–25 MB, and sharing a 50 MB presentation is just impractical. Here's how to shrink PDFs without sacrificing readability.

## Why PDFs get so large
- **Embedded images** at print-resolution (300+ DPI) when screen-resolution (72–96 DPI) is enough for digital viewing
- **Embedded fonts** — especially CJK character sets
- **Metadata and annotations** that accumulate over edits
- **Uncompressed page streams**

## How PDF Editor compresses your file
PDF Editor's Compress PDF tool re-encodes embedded images to web-optimised quality and removes redundant metadata — typically reducing file size by 40–70% with no visible quality loss for screen viewing.

## Step-by-step
1. Open the **Compress PDF** tool
2. Upload your file
3. Click **Compress & Download** — the tool processes everything locally in your browser

## When quality does degrade
If a PDF contains many high-resolution photographs (e.g. a product catalogue for print), aggressive compression can soften fine details. In these cases, keep the original for print and use the compressed version for digital sharing only.

## Alternative approaches
- **Split the PDF** — if only a few pages are needed, send just those
- **Convert images to lower DPI** before embedding them in the first place
- **Remove unnecessary pages** using the Delete Pages tool
    `,
  },
  {
    slug: "pdf-to-word-conversion-tips",
    title: "PDF to Word: Why Formatting Gets Lost (And How to Fix It)",
    excerpt: "Understanding why PDF-to-Word conversions sometimes lose formatting — and best practices for clean results every time.",
    tag: "Tips",
    date: "Mar 15, 2026",
    readTime: "6 min read",
    content: `
Converting a PDF to Word should be simple — and usually is. But sometimes the output looks nothing like the original. Here's why, and how to get clean results.

## Why formatting gets lost
PDFs are designed for **presentation**, not editing. Unlike Word documents, a PDF doesn't store "this is a heading" or "this is a bullet list" — it stores "draw this text at these coordinates with this font". Converting that back to an editable document requires inference, which isn't always perfect.

Common issues:
- **Multi-column layouts** get linearised into a single column
- **Tables** may become plain text with inconsistent spacing
- **Custom fonts** get substituted with the closest available font
- **Headers and footers** may repeat throughout the body

## What makes a good conversion
- **Text-based PDFs** (created from Word, InDesign, etc.) convert almost perfectly
- **Scanned PDFs** (images of paper documents) require OCR and are much more error-prone
- **Simple layouts** (single column, no tables) convert cleanly
- **Complex layouts** (magazine-style, multi-column) require more post-conversion cleanup

## Tips for better results
1. **Check if your PDF is text-based**: Open it in a PDF viewer and try to select/copy text. If you can, the conversion will be accurate.
2. **Use PDF Editor's PDF to Word tool** — it preserves paragraphs, bold/italic and basic tables
3. **Post-process in Word**: Accept that complex layouts may need manual fixing. Use Word's "Find & Replace" to clean up spacing issues quickly.
4. **Convert page-by-page** for heavily formatted documents — split the PDF first, convert each section, then reassemble in Word.
    `,
  },
  {
    slug: "merge-pdf-files-guide",
    title: "The Complete Guide to Merging PDF Files Online",
    excerpt: "From combining two files to organizing multi-document reports — everything you need to know about merging PDFs.",
    tag: "Guide",
    date: "Mar 8, 2026",
    readTime: "5 min read",
    content: `
Whether you're combining chapters of a report, assembling invoices for accounting, or packaging supporting documents for a legal filing, merging PDFs is one of the most common document tasks. Here's everything you need to know.

## The basics
Merging PDFs means combining two or more PDF files into a single document. The pages appear in the order you specify, and all content (text, images, forms, signatures) is preserved.

## How to merge with PDF Editor
1. Open the **Merge PDF** tool
2. Upload your files — drag and drop, or click to browse
3. **Reorder** the files by dragging them into the right sequence
4. Click **Merge & Download**

The merged file is ready in seconds, processed entirely in your browser.

## Ordering pages intelligently
- Drag files in the file list to change order before merging
- Use the **Reorder Pages** tool after merging if individual page order needs adjusting

## Handling different page sizes
If your PDFs have different page sizes (e.g. A4 and Letter), PDF Editor preserves the original size of each page. If you need a consistent page size throughout, resize pages after merging using a PDF editor.

## Common use cases
- **Invoices** — combine monthly invoices into a single annual file
- **Reports** — merge executive summary, body, and appendices
- **Contracts** — combine agreement, schedules, and exhibits
- **Portfolios** — package multiple documents for submission

## File size considerations
The merged PDF's size will roughly equal the sum of the input files. If the result is too large, run it through the **Compress PDF** tool afterwards.
    `,
  },
  {
    slug: "annotate-pdf-for-collaboration",
    title: "How to Annotate PDFs for Better Team Collaboration",
    excerpt: "Sticky notes, highlights, stamps and comments — how annotation tools can replace back-and-forth email reviews.",
    tag: "Productivity",
    date: "Mar 1, 2026",
    readTime: "4 min read",
    content: `
Reviewing documents by email — "see my comments in red on page 3" — wastes time and creates confusion. Annotations directly in the PDF keep feedback precise and contextual.

## Types of annotations
- **Highlights** — mark important passages
- **Freehand drawings** — circle, underline, or draw attention to specific areas
- **Text boxes** — add comments or suggested replacements directly on the page
- **Shapes** — draw rectangles to frame areas that need attention

## Using PDF Editor's annotation tools
Open any PDF in the **PDF Editor** and you'll find the full annotation toolkit in the left sidebar:
- **Highlight** tool for colour-coded emphasis
- **Draw** tool for freehand markup
- **Add Text** to insert comments
- **Rectangle/Shape** for bracketing sections

All annotations are embedded in the PDF when you download, so they're visible in any PDF reader.

## Collaboration workflow
1. **Reviewer A** opens the original PDF, adds annotations, downloads
2. **Reviewer B** opens Reviewer A's annotated PDF, adds their own, downloads
3. The author opens the final version with all annotations and revises accordingly

## Best practices
- Use **colour coding**: red for critical changes, yellow for suggestions, green for approvals
- Keep text box comments concise and actionable
- Reference page and section numbers in longer documents
- Save annotations incrementally — don't wait until the end of a review session
    `,
  },
  {
    slug: "pdf-security-best-practices",
    title: "PDF Security: What You Need to Know Before Uploading",
    excerpt: "Is it safe to upload sensitive PDFs to online tools? Here's exactly what PDF Editor does (and doesn't) store.",
    tag: "Security",
    date: "Feb 22, 2026",
    readTime: "7 min read",
    content: `
Before uploading any document to an online tool, it's reasonable to ask: where does my file go? Who can see it? How long is it kept?

## How PDF Editor handles your files

**Client-side processing first**: The majority of PDF Editor tools process your PDF directly in your browser using JavaScript. The file never leaves your device. This applies to: editing, annotating, signing, compressing, merging, splitting, rotating, and converting images.

**Server-side tools**: A small number of operations (complex format conversions) may use server processing. In these cases, files are:
- Transmitted over an encrypted HTTPS connection
- Processed in an isolated environment
- Automatically deleted within 2 hours
- Never accessed by human employees for processing purposes

## What we store (and don't)
| Data | Stored? |
|------|---------|
| Your PDF file content (client-side tools) | Never — stays in your browser |
| Your PDF file content (server-side tools) | Temporarily, deleted after 2 hours |
| Your name and email | Yes, if you create an account |
| Saved documents (dashboard feature) | Yes, encrypted in our database |
| Payment information | No — handled by Stripe, never touches our servers |

## Tips for handling highly sensitive documents
- **Use client-side tools only** (editing, signing, annotating, merging, compressing) — these never upload your file
- **Avoid uploading** documents containing social security numbers, passwords, or financial account details to any online service if you're unsure of their privacy practices
- **Check the URL bar**: Always ensure you're on `pdfcraft.io` (look for the padlock icon)
- **Don't share download links** — anyone with the link can access the processed file during its 2-hour window

## Our security infrastructure
- All data transmitted over TLS 1.2+
- Servers hosted in EU data centres (GDPR-compliant)
- Regular security audits and dependency updates
- Passwords hashed with bcrypt (we never store plain-text passwords)
    `,
  },
];

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} – PDF Editor Blog`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const lines = post.content.trim().split("\n");

  return (
    <div className="py-16">
      <div className="container mx-auto max-w-3xl px-4">
        {/* Back link */}
        <Link href="/blog" className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        {/* Header */}
        <div className="mb-8">
          <Badge className="mb-4">{post.tag}</Badge>
          <h1 className="mb-4 text-3xl font-extrabold leading-tight">{post.title}</h1>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{post.readTime}</span>
            <span>·</span>
            <span>{post.date}</span>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-neutral max-w-none">
          {lines.map((line, i) => {
            if (line.startsWith("## ")) {
              return <h2 key={i} className="mt-8 mb-3 text-xl font-bold">{line.slice(3)}</h2>;
            }
            if (line.startsWith("- ")) {
              return <li key={i} className="ml-5 list-disc text-muted-foreground">{line.slice(2)}</li>;
            }
            if (line.startsWith("| ")) {
              return null;
            }
            if (line.trim() === "") {
              return <br key={i} />;
            }
            return (
              <p key={i} className="mb-3 leading-relaxed text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }}
              />
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-2xl border bg-primary/5 p-8 text-center">
          <h3 className="mb-2 text-xl font-bold">Try it yourself</h3>
          <p className="mb-5 text-sm text-muted-foreground">
            PDF Editor gives you 30+ professional PDF tools — all in your browser.
          </p>
          <Link href="/">
            <Button size="lg">Start for free</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
