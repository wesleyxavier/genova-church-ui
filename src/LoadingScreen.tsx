export function LoadingScreen() {
  return (
    <div role="status" className="flex min-h-64 flex-col items-center justify-center gap-3 text-muted">
      <span aria-hidden="true" className="size-8 animate-spin rounded-full border-4 border-line border-t-green" />
      <span className="text-sm">Carregando</span>
    </div>
  );
}
