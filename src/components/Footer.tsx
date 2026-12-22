import { NAV_LINKS, WHATSAPP_NUMBER } from '../data/agencyData';
import { buildWhatsAppUrl } from '../utils/agency';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070709]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-[-0.025em] text-white"
            >
              Zentrova Digital
            </a>
            <p className="mt-2 text-sm text-zinc-400">
              Serving Dubai, Abu Dhabi &amp; Global Brands
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-zinc-400"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="transition-colors hover:text-white whitespace-nowrap"
            >
              Contact
            </a>
            <a
              href={buildWhatsAppUrl(WHATSAPP_NUMBER)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E6C96A] transition-colors hover:text-white whitespace-nowrap"
            >
              WhatsApp
            </a>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 Zentrova Digital. All rights reserved.</p>
          <p>Remote Digital Growth Agency · Dubai, United Arab Emirates</p>
        </div>
      </div>
    </footer>
  );
}
