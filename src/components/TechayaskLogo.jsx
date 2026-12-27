export default function TechayaskLogo({ dark = true, showTagline = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const textSize = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M23 4H32L24 20H37L34 26H21L15 39H26L23 46H6L14 26H6L9 20H17L23 4Z"
          fill="#63F218"
        />
        <path d="M36 16L45 16L58 46H48L40 27L31 46H22L36 16Z" fill="#63F218" />
        <path d="M38 35H45L42 28L38 35Z" fill={dark ? '#0A0A0A' : '#FFFFFF'} />
      </svg>

      <div className="flex flex-col leading-none">
        <span className={`${textSize} font-extrabold tracking-tight font-display`}>
          <span className={dark ? 'text-white' : 'text-[#0A0A0A]'}>tech</span>
          <span className="text-[#5CE614]">Ayask</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.18em] ${
              dark ? 'text-zinc-300' : 'text-zinc-600'
            }`}
          >
            Build • Innovate • Grow
          </span>
        )}
      </div>
    </div>
  );
}
