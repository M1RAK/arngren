export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <path
          fill="#ea6a1a"
          fillRule="evenodd"
          d="M16 3 3 29h7l2.2-5h7.6l2.2 5h7L16 3Zm0 11.5 2.6 5.8h-5.2L16 14.5Z"
        />
      </svg>
      <span className="font-display text-xl font-extrabold tracking-wide text-ink sm:text-2xl">ARNGREN</span>
    </span>
  );
}
