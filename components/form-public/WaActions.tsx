"use client";

import { useState } from "react";
import { Copy, Check, MessageCircle } from "lucide-react";
import { generateWaLink } from "@/lib/wa-template";

export function WaActions({
  phone,
  message,
}: {
  phone: string;
  message: string;
}) {
  const [copied, setCopied] = useState(false);

  const waLink = generateWaLink(phone, message);

  async function handleCopy() {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-4">
      {/* WhatsApp-style message preview */}
      <div className="rounded-xl bg-[#E5DDD5] p-4 shadow-sm">
        <div className="ml-auto max-w-sm rounded-lg bg-[#DCF8C6] p-3 shadow-sm">
          <p className="whitespace-pre-wrap text-sm text-slate-800">{message}</p>
          <p className="mt-1 text-right text-[10px] text-slate-400">12:00</p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        {phone && (
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex-1">
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-base font-semibold text-white shadow-[0_4px_14px_0_rgba(37,211,102,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_0_rgba(37,211,102,0.4)]">
              <MessageCircle className="h-4 w-4" />
              Kirim via WhatsApp
            </button>
          </a>
        )}
        <button
          onClick={handleCopy}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-sm"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-green-600" />
              <span className="text-green-600">Tersalin!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Salin Pesan
            </>
          )}
        </button>
      </div>
    </div>
  );
}
