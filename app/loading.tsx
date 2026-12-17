export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Memuat halaman">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-brand" />
      <span className="sr-only">Memuat...</span>
    </div>
  );
}