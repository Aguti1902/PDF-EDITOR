"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useLanguage } from "@/contexts/LanguageContext";

/* Trustpilot star SVG (green filled) */
function TrustpilotStar({ filled = true }: { filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect width="24" height="24" fill={filled ? "#00b67a" : "#dcdce6"} />
      <path
        fill="white"
        d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
      />
    </svg>
  );
}

function TrustpilotStars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <TrustpilotStar key={i} filled={i < rating} />
      ))}
    </div>
  );
}

/* Trustpilot logo wordmark */
function TrustpilotLogo() {
  return (
    <div className="flex items-center gap-1.5">
      <svg viewBox="0 0 127 34" className="h-5 w-auto" aria-label="Trustpilot">
        <path
          fill="#00b67a"
          d="M17 0 21.09 12.6H34l-10.55 7.66 4.03 12.4L17 25.02 6.52 32.66l4.03-12.4L0 12.6h12.91z"
        />
        <path
          fill="#005128"
          d="M24.37 22.77l-.9-2.77-6.47 4.7z"
        />
        <text x="38" y="25" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="bold" fill="#191919">
          Trustpilot
        </text>
      </svg>
    </div>
  );
}

const AVATAR_INITIALS = ["SM", "JT", "MG", "AK", "PN", "TR"];
const NAMES = ["Sarah M.", "James T.", "María G.", "Alex K.", "Priya N.", "Tom R."];

export function Testimonials() {
  const { t, messages } = useLanguage();
  const ts = messages ? t("testimonials") : null;

  const testimonials = [
    { key: "t1", roleKey: "t1role", name: NAMES[0], avatar: AVATAR_INITIALS[0], rating: 5 },
    { key: "t2", roleKey: "t2role", name: NAMES[1], avatar: AVATAR_INITIALS[1], rating: 5 },
    { key: "t3", roleKey: "t3role", name: NAMES[2], avatar: AVATAR_INITIALS[2], rating: 5 },
    { key: "t4", roleKey: "t4role", name: NAMES[3], avatar: AVATAR_INITIALS[3], rating: 5 },
    { key: "t5", roleKey: "t5role", name: NAMES[4], avatar: AVATAR_INITIALS[4], rating: 5 },
    { key: "t6", roleKey: "t6role", name: NAMES[5], avatar: AVATAR_INITIALS[5], rating: 5 },
  ];

  return (
    <section className="py-20 border-t bg-[#f9f9f9]">
      <div className="container mx-auto max-w-7xl px-4">

        {/* Header con branding Trustpilot */}
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrustpilotLogo />
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrustpilotStars rating={5} />
            <span className="text-lg font-bold text-[#191919]">4.8</span>
            <span className="text-sm text-muted-foreground">de 5 · Basado en +2.400 opiniones</span>
          </div>
          <h2 className="mb-2 text-3xl font-extrabold tracking-tight lg:text-4xl">
            {ts?.title ?? "Lo que dicen nuestros usuarios"}
          </h2>
          <p className="text-muted-foreground">
            {ts?.subtitle ?? "Miles de profesionales confían en PDF Editor cada día."}
          </p>
        </div>

        {/* Grid de reseñas */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.key}
              className="flex flex-col gap-4 rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Estrellas + logo Trustpilot */}
              <div className="flex items-center justify-between">
                <TrustpilotStars rating={item.rating} />
                <TrustpilotLogo />
              </div>

              {/* Texto de la reseña */}
              <p className="flex-1 text-sm leading-relaxed text-[#191919]">
                &ldquo;{ts?.[item.key as keyof typeof ts] ?? ""}&rdquo;
              </p>

              {/* Autor */}
              <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-[#00b67a]/10 text-[#00b67a] text-xs font-bold">
                    {item.avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {ts?.[item.roleKey as keyof typeof ts] ?? ""}
                  </p>
                </div>
                {/* Icono verificado */}
                <div className="ml-auto flex items-center gap-1 text-xs text-[#00b67a] font-medium">
                  <svg viewBox="0 0 20 20" className="h-4 w-4 fill-[#00b67a]">
                    <path d="M10 0C4.477 0 0 4.477 0 10s4.477 10 10 10 10-4.477 10-10S15.523 0 10 0zm-1.293 14.707-3.414-3.414 1.414-1.414 2 2 5-5 1.414 1.414-6.414 6.414z"/>
                  </svg>
                  Verificado
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Trustpilot */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <a
            href="https://www.trustpilot.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#00b67a] transition-colors"
          >
            <span>Ver todas las opiniones en</span>
            <TrustpilotLogo />
          </a>
        </div>

      </div>
    </section>
  );
}
