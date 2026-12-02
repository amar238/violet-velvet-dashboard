export function LeafMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12 20V9" />
      <path d="M12 14c-3 0-6-2-7-6 3 0 6 2 7 6Z" />
      <path d="M12 14c3 0 6-2 7-6-3 0-6 2-7 6Z" />
      <path d="M12 11c-1.5-2-1.5-4.5 0-7 1.5 2.5 1.5 5 0 7Z" />
    </svg>
  );
}
