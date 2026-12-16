"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

const copy = {
  fr: ["Copier le tableau pour Excel", "Tableau copié. Collez-le en A1 dans Excel.", "Copiez ces lignes et collez-les en A1 dans Excel."],
  en: ["Copy table for Excel", "Table copied. Paste into cell A1 in Excel.", "Copy these rows and paste into cell A1 in Excel."],
  es: ["Copiar la tabla para Excel", "Tabla copiada. Péguela en A1 en Excel.", "Copie estas filas y péguelas en A1 en Excel."],
};

export default function CopyBudget({ locale, rows }: { locale: Locale; rows: string }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready");
  const [label, success, fallback] = copy[locale];
  async function copyRows() {
    try {
      await navigator.clipboard.writeText(rows);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <div>
      <button type="button" onClick={copyRows} className="min-h-11 font-medium text-iter-violet underline underline-offset-4">{label}</button>
      <div role="status" className="text-sm text-muted-foreground">
        {status === "copied" && success}
        {status === "manual" && <label>{fallback}
          <textarea className="block w-full rounded-lg border p-2" rows={3} readOnly value={rows} onFocus={e => e.currentTarget.select()} />
        </label>}
      </div>
    </div>
  );
}
