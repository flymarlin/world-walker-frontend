export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex min-h-[180px] flex-col items-center justify-center gap-sm text-muted">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-hairline border-t-primary" aria-hidden="true" />
      <p className="caption">{label}</p>
    </div>
  );
}
