/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AirflowBackground } from './components/AirflowBackground';
import { FacadeHero } from './components/FacadeHero';
import { ActionLinks } from './components/ActionLinks';
import { SkaleSignatureCard } from './components/SkaleSignatureCard';

const SERVICES = ['Projetos', 'VRF e VRV', 'Instalação', 'Manutenção'];

export default function App() {
  return (
    <div
      className="relative flex min-h-[100dvh] w-full items-stretch justify-center overflow-x-hidden bg-[#040B1B] sm:items-center sm:px-4 sm:py-6"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 18%, rgba(7, 142, 187, 0.16) 0%, rgba(6, 68, 124, 0.08) 38%, rgba(4, 11, 27, 1) 75%)',
      }}
    >
      {/* Mobile-first composition (390x844 reference), cleanly centered on desktop viewports */}
      <div className="relative flex min-h-[100dvh] w-full max-w-[430px] flex-col overflow-hidden bg-[#07142E] sm:min-h-[844px] sm:rounded-[32px] sm:border sm:border-white/[0.12] sm:shadow-[0_32px_90px_-18px_rgba(0,0,0,0.88)]">
        <AirflowBackground />

        {/* Official Central Ar facade seamlessly integrated into background */}
        <div className="relative z-10">
          <FacadeHero />
        </div>

        {/* Main vertical content */}
        <main className="relative z-10 -mt-5 flex flex-1 flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          {/* Institutional Presentation */}
          <section
            aria-label="Apresentação institucional"
            className="animate-rise delay-1 text-center"
          >
            <h1 className="text-[24px] font-bold leading-tight tracking-[-0.02em] text-white [text-wrap:balance]">
              Central Ar Condicionado
            </h1>

            <p className="mt-1.5 text-[14.5px] font-medium leading-[1.42] text-[#E4F3FA] [text-wrap:balance]">
              Soluções em climatização residencial e comercial.
            </p>

            {/* Unboxed precision technical service strip */}
            <div className="animate-rise delay-2 mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-y border-white/[0.1] py-2.5 text-[12px] font-medium tracking-[0.01em] text-[#CBE7F5]">
              {SERVICES.map((service, index) => (
                <span key={service} className="inline-flex items-center gap-2">
                  <span>{service}</span>
                  {index < SERVICES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-[#078EBB]"
                    >
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>

            <p className="animate-rise delay-2 mt-2.5 text-[12.5px] font-medium tracking-[0.02em] text-[#8CD3EE]">
              Rio Verde e região.
            </p>
          </section>

          {/* Primary & Secondary Touch CTAs */}
          <section className="mt-5">
            <ActionLinks />
          </section>

          {/* Skale Marketing Institutional Signature Card */}
          <div className="mt-auto">
            <SkaleSignatureCard />
          </div>
        </main>
      </div>
    </div>
  );
}
