import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FaGithub,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaWhatsapp,
  FaArrowRight,
  FaStar,
  FaGlobe,
} from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Links — QuillaBlocks",
  description:
    "Próximos eventos, comunidad y redes de QuillaBlocks, la comunidad Web3 de Barranquilla.",
  alternates: { canonical: "/links" },
  openGraph: {
    title: "Links — QuillaBlocks",
    description: "Próximos eventos, comunidad y redes de QuillaBlocks.",
    url: "https://quillablocks.org/links",
  },
};

const featured = {
  label: "Próximo evento",
  title: "Bloque Solidario: Hackathon Express con Propósito",
  detail: "Sábado 19 de diciembre, 9:00 a.m. a 2:00 p.m. en IDITEK, Barranquilla.",
  action: "Inscríbete gratis",
  href: "https://luma.com/ceymcrwc",
  image: "/events/bloque-solidario.jpg",
};

const links = [
  {
    title: "Únete a la comunidad en WhatsApp",
    href: "https://chat.whatsapp.com/EzY1yMk8SoS3qgRSKDuPON",
    icon: FaWhatsapp,
  },
  { title: "Tu primer paso en Stellar", href: "/stellar", icon: FaStar },
  { title: "Nuestra web", href: "/", icon: FaGlobe },
];

const socials = [
  { href: "https://instagram.com/quillablocks", label: "Instagram", icon: FaInstagram },
  { href: "https://x.com/QuillaBlocks", label: "X", icon: FaXTwitter },
  { href: "https://linkedin.com/company/quillablocks", label: "LinkedIn", icon: FaLinkedinIn },
  { href: "https://github.com/QuillaBlocks", label: "GitHub", icon: FaGithub },
];

export default function LinksPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 px-6 pt-12 pb-10 max-w-md w-full mx-auto">
        <div className="animate-in delay-1 flex flex-col items-center text-center mb-10">
          <Link href="/" aria-label="QuillaBlocks, inicio">
            <Image src="/quillablocks-logo.png" alt="" width={72} height={72} priority />
          </Link>
          <h1 className="text-2xl font-extrabold mt-4" style={{ color: "var(--qb-white)" }}>
            QuillaBlocks
          </h1>
          <p className="text-base mt-1">Comunidad Web3 en Barranquilla</p>
        </div>

        <a
          href={featured.href}
          target="_blank"
          rel="noopener noreferrer"
          className="animate-in delay-2 step-block group block rounded-[24px] rounded-bl-none p-2 pb-5 mb-4"
          style={{ background: "#fed400", color: "var(--qb-navy)" }}
        >
          <Image
            src={featured.image}
            alt={featured.title}
            width={1080}
            height={1080}
            priority
            className="w-full h-auto rounded-[18px] rounded-bl-none mb-4"
          />
          <span className="block px-3 text-xs font-bold uppercase tracking-wider opacity-70">
            {featured.label}
          </span>
          <span className="block px-3 text-xl font-extrabold leading-tight mt-2">{featured.title}</span>
          <span className="block px-3 text-sm leading-snug opacity-80 mt-2">{featured.detail}</span>
          <span className="inline-flex items-center gap-2 px-3 text-sm font-bold mt-4">
            {featured.action}
            <FaArrowRight
              size={12}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        </a>

        <ul className="animate-in delay-3 space-y-3 mb-10">
          {links.map(({ title, href, icon: Icon }) => {
            const external = href.startsWith("http");
            return (
              <li key={href}>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="step-block flex items-center gap-4 rounded-[20px] rounded-bl-none px-5 py-4 font-semibold"
                  style={{
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid var(--qb-border)",
                    color: "var(--qb-white)",
                  }}
                >
                  <Icon size={20} aria-hidden className="shrink-0" />
                  <span className="flex-1">{title}</span>
                  <FaArrowRight size={12} aria-hidden style={{ color: "var(--qb-muted)" }} />
                </a>
              </li>
            );
          })}
        </ul>

        <nav aria-label="Redes sociales" className="animate-in delay-4 flex justify-center gap-6">
          {socials.map(({ href, label, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="transition-colors hover:text-[var(--qb-white)]"
            >
              <Icon size={22} />
            </a>
          ))}
        </nav>
      </main>
    </div>
  );
}
