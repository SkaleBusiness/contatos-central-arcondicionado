import { ChevronRight, MapPin } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/556441414409?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20falar%20com%20o%20atendimento%20da%20Central%20Ar.';
const LOCATION_URL = 'https://share.google/ySNgSByhAYqorMDV0';
const GOOGLE_REVIEW_URL =
  'https://search.google.com/local/writereview?placeid=ChIJS2xhaijdYZMRwnySP_ujZvI';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-6 w-6 text-white"
    >
      <path d="M12.031 2c-5.516 0-9.999 4.484-9.999 10 0 1.766.461 3.49 1.337 5.008L2 22l5.125-1.344a9.953 9.953 0 0 0 4.906 1.291h.004c5.514 0 9.997-4.484 9.997-10 0-2.671-1.04-5.183-2.929-7.071A9.934 9.934 0 0 0 12.031 2Zm5.825 14.168c-.246.692-1.43 1.324-1.99 1.404-.51.074-1.156.106-1.864-.118-.43-.136-.982-.32-1.69-.626-2.976-1.284-4.918-4.298-5.066-4.496-.148-.198-1.209-1.608-1.209-3.068 0-1.46.766-2.177 1.037-2.473.272-.296.593-.37.79-.37.198 0 .396.002.568.01.182.01.427-.07.668.51.246.594.84 2.053.914 2.202.074.148.124.321.025.519-.099.198-.148.321-.296.494-.148.173-.312.386-.445.519-.148.148-.303.309-.13.606.173.296.769 1.269 1.651 2.056 1.135 1.012 2.092 1.326 2.388 1.474.296.148.469.124.642-.074.173-.198.742-.865.94-1.161.198-.296.395-.247.667-.148.272.099 1.729.816 2.025.964.296.148.494.222.568.346.074.123.074.716-.172 1.408Z" />
    </svg>
  );
}

function GoogleGIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09A6.97 6.97 0 0 1 5.48 12c0-.72.13-1.43.36-2.09V7.07H2.18A10.99 10.99 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
      />
    </svg>
  );
}

function ReviewStars() {
  return (
    <span
      aria-label="Avaliação 5 estrelas no Google"
      className="inline-flex items-center gap-[2px]"
    >
      {[0, 1, 2, 3, 4].map((index) => (
        <svg
          key={index}
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
          className="h-3 w-3 text-[#FBBF24]"
        >
          <path d="M8 1.25l1.92 3.89 4.29.62-3.1 3.03.73 4.27L8 11.04l-3.84 2.02.73-4.27-3.1-3.03 4.29-.62L8 1.25z" />
        </svg>
      ))}
    </span>
  );
}

export function ActionLinks() {
  return (
    <nav aria-label="Canais de atendimento e acesso rápido" className="flex w-full flex-col gap-3.5">
      {/* Primary CTA: Solicite seu orçamento (WhatsApp) */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="animate-rise delay-3 group relative flex min-h-[78px] w-full touch-manipulation items-center gap-4 overflow-hidden rounded-2xl border border-[#5AD0F5]/45 px-4 py-4 text-left shadow-[0_14px_34px_-10px_rgba(7,142,187,0.58)] transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-[#8CE1FA]/70 hover:shadow-[0_18px_40px_-10px_rgba(7,142,187,0.72)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AD8F5] active:scale-[0.982]"
        style={{
          background:
            'linear-gradient(135deg, #0AA0D4 0%, #078EBB 48%, #065D93 100%)',
        }}
      >
        {/* Top specular highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.78) 50%, transparent 100%)',
          }}
        />

        {/* Subtle periodic sheen sweep */}
        <span
          aria-hidden="true"
          className="cta-sheen pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />

        {/* WhatsApp Icon Container */}
        <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 shadow-inner backdrop-blur-sm transition-transform duration-200 group-hover:scale-[1.04]">
          <WhatsAppIcon />
        </span>

        {/* Label & Subtitle */}
        <span className="relative z-10 min-w-0 flex-1">
          <span className="block text-[16.5px] font-bold leading-tight tracking-[-0.01em] text-white">
            Solicite seu orçamento
          </span>
          <span className="mt-1 block text-[13px] font-medium leading-snug text-[#E8F8FE]">
            Fale com nossa equipe pelo WhatsApp.
          </span>
        </span>

        {/* Right Chevron Affordance */}
        <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-transform duration-200 group-hover:translate-x-0.5">
          <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
        </span>
      </a>

      {/* Secondary CTA 1: Nossa localização */}
      <a
        href={LOCATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="animate-rise delay-4 group relative flex min-h-[72px] w-full touch-manipulation items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.14] bg-white/[0.06] px-4 py-3.5 text-left backdrop-blur-md transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out hover:border-[#078EBB]/55 hover:bg-white/[0.095] hover:shadow-[0_12px_28px_-12px_rgba(7,142,187,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AD8F5] active:scale-[0.985]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(122,216,245,0.42) 50%, transparent 100%)',
          }}
        />

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#078EBB]/35 bg-[#078EBB]/15 text-[#7DD8F5] transition-colors duration-200 group-hover:border-[#078EBB]/60 group-hover:bg-[#078EBB]/25 group-hover:text-white">
          <MapPin className="h-5 w-5" strokeWidth={2} />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-[15.5px] font-semibold leading-tight tracking-[-0.01em] text-white">
            Nossa localização
          </span>
          <span className="mt-0.5 block text-[12.5px] leading-snug text-[#C4DFEE]">
            Saiba como chegar até nós.
          </span>
        </span>

        <ChevronRight
          className="h-5 w-5 shrink-0 text-[#8EC9E2]/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
          strokeWidth={2}
        />
      </a>

      {/* Secondary CTA 2: Avalie-nos no Google */}
      <a
        href={GOOGLE_REVIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="animate-rise delay-5 group relative flex min-h-[72px] w-full touch-manipulation items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.14] bg-white/[0.06] px-4 py-3.5 text-left backdrop-blur-md transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out hover:border-[#078EBB]/55 hover:bg-white/[0.095] hover:shadow-[0_12px_28px_-12px_rgba(7,142,187,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AD8F5] active:scale-[0.985]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(122,216,245,0.42) 50%, transparent 100%)',
          }}
        />

        {/* Official Google G icon on high-contrast frosted ice container */}
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-[#F2F9FC] shadow-sm transition-transform duration-200 group-hover:scale-[1.04]">
          <GoogleGIcon />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-[15.5px] font-semibold leading-tight tracking-[-0.01em] text-white">
              Avalie-nos no Google
            </span>
            <ReviewStars />
          </span>
          <span className="mt-0.5 block text-[12.5px] leading-snug text-[#C4DFEE]">
            Compartilhe sua experiência com a Central Ar.
          </span>
        </span>

        <ChevronRight
          className="h-5 w-5 shrink-0 text-[#8EC9E2]/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
          strokeWidth={2}
        />
      </a>
    </nav>
  );
}
