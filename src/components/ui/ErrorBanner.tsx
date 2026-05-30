export function ErrorBanner({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-hairline bg-canvas p-base text-[14px] leading-[1.5] text-semantic-down">
      {message}
    </div>
  );
}
