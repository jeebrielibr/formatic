"use client";

import { useEffect } from "react";

export default function PublicFormError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-4 bg-slate-50 px-4 py-8 text-center">
      <h2 className="text-xl font-bold text-slate-900">Form tidak dapat dimuat</h2>
      <p className="text-sm text-slate-500">{error.message || "Silakan coba lagi."}</p>
      <button
        onClick={reset}
        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:opacity-90"
      >
        Coba Lagi
      </button>
    </div>
  );
}
