import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';
const SKALE_LOGO_SRC = '/assets/aistudio/logomarca_skale_ef9afbc7.png';

export function SkaleSignatureCard() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="animate-rise delay-6 mt-6 w-full">
      <a
        href={SKALE_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing — Acesse nosso Instagram"
        className="group relative flex w-full touch-manipulation items-center overflow-hidden rounded-2xl border border-white/[0.12] bg-[#060C1D]/90 px-4 py-4 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.68)] backdrop-blur-md transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-[#C20100]/55 hover:shadow-[0_16px_36px_-14px_rgba(194,1,0,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C20100] active:scale-[0.985]"
      >
        {/* Subtle institutional Skale red top hairline glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(194, 1, 0, 0.72) 50%, transparent 100%)',
          }}
        />

        {/* Localized soft red ambient glow behind Skale wordmark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-1/2 h-24 w-36 -translate-y-1/2 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(circle, rgba(194, 1, 0, 0.24) 0%, rgba(194, 1, 0, 0) 72%)',
            opacity: 0.75,
          }}
        />

        {/* Left column: Institutional copy */}
        <div className="relative z-10 min-w-0 flex-[1.15] pr-3">
          <p className="text-[11.5px] font-medium leading-[1.35] text-[#D8E7F2]">
            Gestão de Tráfego Pago e Marketing por
          </p>
          <p className="mt-1.5 text-[11px] font-semibold leading-[1.35] text-white transition-colors duration-200 group-hover:text-[#FFD6D6]">
            Clique aqui e acesse nosso Instagram
            <ArrowUpRight
              className="ml-1 inline-block h-3.5 w-3.5 align-[-2px] text-[#E53837] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.2}
            />
          </p>
        </div>

        {/* Center: Thin, elegant vertical divider */}
        <div
          aria-hidden="true"
          className="relative z-10 my-0.5 w-px shrink-0 self-stretch"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.22) 28%, rgba(194,1,0,0.68) 52%, rgba(255,255,255,0.22) 78%, transparent 100%)',
          }}
        />

        {/* Right column: Official Skale Marketing Logo (visually trimmed from 16:9 transparent margins) */}
        <div className="relative z-10 flex flex-[0.95] items-center justify-center pl-3.5">
          {!logoError ? (
            <div className="flex aspect-[3.15/1] w-full max-w-[144px] items-center justify-center overflow-hidden">
              <img
                src={SKALE_LOGO_SRC}
                alt="Skale Marketing"
                referrerPolicy="no-referrer"
                decoding="async"
                onError={() => setLogoError(true)}
                className="h-auto w-[124%] max-w-none -translate-y-[1%] object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <span className="text-base font-bold tracking-tight text-white">
              <span className="text-[#C20100]">S</span>KALE
            </span>
          )}
        </div>
      </a>
    </footer>
  );
}
