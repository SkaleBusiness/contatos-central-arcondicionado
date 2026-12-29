import { useState } from 'react';
import { Snowflake } from 'lucide-react';

const FACADE_SRC = '/assets/aistudio/cental_ar_fachada_4d9b6191.png';

export function FacadeHero() {
  const [imgError, setImgError] = useState(false);

  return (
    <header className="relative w-full overflow-hidden">
      {/* Official Central Ar facade smoothly dissolved into the deep-blue backdrop via CSS mask-image */}
      <div className="relative h-[306px] w-full sm:h-[332px]">
        {!imgError ? (
          <img
            src={FACADE_SRC}
            alt="Fachada oficial da Central Ar Condicionado com logomarca em relevo"
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            onError={() => setImgError(true)}
            className="facade-mask h-full w-full object-cover object-[50%_30%] brightness-[1.02] contrast-[1.04] saturate-[1.03]"
          />
        ) : (
          <div className="facade-mask flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#084594] via-[#06447C] to-transparent px-6 text-center">
            <Snowflake className="mb-3 h-14 w-14 text-white" strokeWidth={1.6} />
            <span className="text-2xl font-bold tracking-tight text-white">
              CENTRAL AR CONDICIONADO
            </span>
          </div>
        )}

        {/* Delicate top atmospheric vignette for clean integration with mobile status bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14"
          style={{
            background:
              'linear-gradient(to bottom, rgba(7, 20, 46, 0.56) 0%, rgba(7, 20, 46, 0) 100%)',
          }}
        />
      </div>
    </header>
  );
}
