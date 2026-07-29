export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-950/70 text-sky-300">
      <div className="animate-spin rounded-full border-4 border-slate-200 border-t-sky-400 h-16 w-16" />
    </div>
  );
}
