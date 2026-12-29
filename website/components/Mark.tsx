export default function Mark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="12 8 80 62" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 38A28 28 0 0 1 70 38Z" />
      <path d="M56 45h34M52 52h42M58 59h30M64 66h18" stroke="currentColor" strokeWidth="4" fill="none" />
    </svg>
  );
}
