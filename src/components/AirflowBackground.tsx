export function AirflowBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Core deep institutional blue to petrol vertical canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #092F72 0%, #06447C 28%, #0A2457 52%, #0A1B44 76%, #07122B 100%)',
        }}
      />

      {/* Technological blue atmospheric glow behind upper-mid transition */}
      <div
        className="animate-ambient-glow absolute -top-8 left-1/2 h-[340px] w-[420px] -translate-x-1/2 rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(7, 142, 187, 0.34) 0%, rgba(7, 104, 141, 0.16) 52%, rgba(25, 37, 91, 0) 78%)',
        }}
      />

      {/* Mid-lower petrol light bloom behind primary CTA */}
      <div
        className="absolute top-[46%] -right-24 h-[280px] w-[280px] rounded-full blur-[88px]"
        style={{
          background:
            'radial-gradient(circle, rgba(7, 142, 187, 0.24) 0%, rgba(6, 68, 124, 0.1) 55%, transparent 78%)',
        }}
      />

      {/* Subtle deep-blue depth bloom on lower left */}
      <div
        className="absolute bottom-[14%] -left-24 h-[260px] w-[260px] rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(7, 104, 141, 0.22) 0%, rgba(25, 37, 91, 0.08) 60%, transparent 80%)',
        }}
      />

      {/* Fine precision engineering coordinate grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="precision-grid"
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 36 0 L 0 0 0 36"
              fill="none"
              stroke="#F2F9FC"
              strokeWidth="0.6"
            />
          </pattern>
          <linearGradient id="grid-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="32%" stopColor="white" stopOpacity="0.65" />
            <stop offset="78%" stopColor="white" stopOpacity="0.4" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="grid-mask">
            <rect width="100%" height="100%" fill="url(#grid-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#precision-grid)"
          mask="url(#grid-mask)"
        />
      </svg>

      {/* Fluid laminar airflow streamlines representing precision climatization */}
      <svg
        viewBox="0 0 430 920"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="air-static" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#078EBB" stopOpacity="0" />
            <stop offset="45%" stopColor="#7AD8F5" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#078EBB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="air-glint" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#078EBB" stopOpacity="0" />
            <stop offset="50%" stopColor="#F2F9FC" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#078EBB" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Static subtle airflow paths */}
        <path
          d="M -30 330 C 80 292, 165 380, 290 342 C 350 324, 400 302, 460 315"
          stroke="url(#air-static)"
          strokeWidth="1"
        />
        <path
          d="M -30 356 C 95 318, 178 408, 305 366 C 362 348, 405 330, 460 340"
          stroke="url(#air-static)"
          strokeWidth="0.85"
        />
        <path
          d="M -30 568 C 72 602, 174 522, 294 558 C 358 578, 404 592, 460 572"
          stroke="url(#air-static)"
          strokeWidth="0.9"
        />
        <path
          d="M -30 742 C 88 708, 198 776, 326 734 C 378 717, 412 710, 460 722"
          stroke="url(#air-static)"
          strokeWidth="0.85"
        />

        {/* Animated laminar air-current highlights */}
        <path
          d="M -30 330 C 80 292, 165 380, 290 342 C 350 324, 400 302, 460 315"
          stroke="url(#air-glint)"
          strokeWidth="1.35"
          strokeLinecap="round"
          className="airflow-stream"
        />
        <path
          d="M -30 568 C 72 602, 174 522, 294 558 C 358 578, 404 592, 460 572"
          stroke="url(#air-glint)"
          strokeWidth="1.15"
          strokeLinecap="round"
          className="airflow-stream-slow"
        />
        <path
          d="M -30 742 C 88 708, 198 776, 326 734 C 378 717, 412 710, 460 722"
          stroke="url(#air-glint)"
          strokeWidth="1.1"
          strokeLinecap="round"
          className="airflow-stream-mid"
        />

        {/* Geometric technical corner accents */}
        <path
          d="M 22 396 L 22 384 L 34 384"
          stroke="#078EBB"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
        <path
          d="M 408 396 L 408 384 L 396 384"
          stroke="#078EBB"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
