export function EmptyState({ message, hint }: { message: string; hint?: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 py-32 px-8"
      style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
    >
      <svg
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: 0.3 }}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
      <p
        className="text-base tracking-wide"
        style={{ fontFamily: 'var(--font-heading)', opacity: 0.6 }}
      >
        {message}
      </p>
      {hint && (
        <p className="text-sm max-w-sm text-center leading-relaxed" style={{ opacity: 0.45 }}>
          {hint}
        </p>
      )}
    </div>
  );
}
