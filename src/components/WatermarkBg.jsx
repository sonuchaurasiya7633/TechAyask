export function WhiteWatermarkLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      <svg
        className="absolute -left-4 top-8 h-[420px] w-[220px] text-black/[0.055]"
        viewBox="0 0 220 420"
        fill="none"
      >
        <path d="M0 40H45L78 73V150L110 182V260" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="110" cy="264" r="5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M0 110H28L55 137V230L82 257V350" stroke="currentColor" strokeWidth="2" />
        <circle cx="82" cy="355" r="4.5" stroke="currentColor" strokeWidth="2" />
        <path d="M0 200H20L40 220V310L62 332" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="66" cy="336" r="4" stroke="currentColor" strokeWidth="1.8" />
      </svg>

      <svg
        className="absolute -right-10 top-1/2 -translate-y-1/2 h-[340px] w-[380px] text-black/[0.045]"
        viewBox="0 0 64 52"
        fill="none"
      >
        <path
          d="M23 4H32L24 20H37L34 26H21L15 39H26L23 46H6L14 26H6L9 20H17L23 4Z"
          fill="currentColor"
        />
        <path d="M36 16L45 16L58 46H48L40 27L31 46H22L36 16Z" fill="currentColor" />
      </svg>

      <div className="absolute bottom-0 right-0 h-1 w-24 bg-[#5CE614]/70" />
    </div>
  );
}

export function DarkCircuitLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      <svg
        className="absolute right-0 top-0 h-[340px] w-[320px] text-[#5CE614]/35 animate-circuit-pulse"
        viewBox="0 0 320 340"
        fill="none"
      >
        <path d="M320 30H250L215 65V145L185 175" stroke="currentColor" strokeWidth="2" />
        <circle cx="181" cy="179" r="5" stroke="currentColor" strokeWidth="2" />
        <path d="M320 85H275L245 115V210L210 245" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="206" cy="249" r="4.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M295 0V45L265 75V130" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="265" cy="134" r="4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M320 175H285L265 195V275L240 300" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="236" cy="304" r="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <svg
        className="absolute left-0 bottom-0 h-[240px] w-[240px] text-[#5CE614]/20"
        viewBox="0 0 240 240"
        fill="none"
      >
        <path d="M0 190H55L90 155V85" stroke="currentColor" strokeWidth="2" />
        <circle cx="90" cy="80" r="4.5" stroke="currentColor" strokeWidth="2" />
        <path d="M0 130H35L60 105V45" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="60" cy="40" r="4" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </div>
  );
}
