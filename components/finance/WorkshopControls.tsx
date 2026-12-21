"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { calculations, maximum, formatValue, isCalculation, type WorkshopId } from "@/lib/glossary-workshop";

type Props = {
  id: WorkshopId;
  locale: Locale;
  labels: string[];
  reset: string;
  choice: string;
  result: string;
};

export default function WorkshopControls({ id, locale, labels, reset, choice, result }: Props) {
  const [selected, select] = useState(0);
  const [values, setValues] = useState<number[]>(() => isCalculation(id)
    ? calculations[id].fields.map(field => field[0]) : []);

  if (!isCalculation(id)) {
    return <fieldset className="min-w-0">
      <legend className="font-semibold">{choice}</legend>
      {labels.map((label, index) => index % 2 === 0 && (
        <label key={index} className="flex items-center gap-3 min-h-11 cursor-pointer">
          <input type="radio" name={id} className="size-5 shrink-0 accent-iter-violet"
            checked={index === selected} onChange={() => select(index)} />
          {label}
        </label>
      ))}
      <p className="mt-3 p-4 bg-background rounded-xl leading-relaxed" aria-live="polite">
        {labels[selected + 1]}
      </p>
    </fieldset>;
  }

  const model = calculations[id];
  const outputs = model.solve(values);
  const bars = outputs.slice(0, 2).map(n => n ?? 0);
  const low = Math.min(0, ...bars);
  const span = Math.max(1, Math.max(0, ...bars) - low);
  return <div className="grid gap-5 md:grid-cols-2 items-start">
    <div>{model.fields.map(([, min, , step, unit], i) => {
      const shown = formatValue(locale, unit, values[i]);
      return <div key={i}>
        <div className="flex flex-wrap gap-x-3 items-baseline justify-between">
          <label htmlFor={"workshop-" + i} className="text-sm font-medium">{labels[i]}</label>
          <span className="font-semibold tabular-nums">{shown}</span>
        </div>
        <input id={"workshop-" + i} className="w-full h-11 accent-iter-violet cursor-pointer"
          type="range" min={min} max={maximum(id, i, values)} step={step} value={values[i]}
          aria-valuetext={shown} onChange={event => {
            const next = [...values];
            next[i] = event.currentTarget.valueAsNumber;
            setValues(next.map((v, j) => Math.min(v, maximum(id, j, next))));
          }} />
      </div>;
    })}
    <button type="button" className="min-h-11 text-iter-violet underline underline-offset-4"
      onClick={() => setValues(model.fields.map(field => field[0]))}>{reset}</button>
    </div>
    <table className="w-full text-sm tabular-nums">
      <caption className="text-left font-semibold pb-2">{result}</caption>
      <tbody>{outputs.map((n, i) => <tr key={i} className="border-t border-border">
        <th scope="row" className="py-3 text-left font-medium pr-2">
          {labels[values.length + i]}
          {i < 2 && n !== null && <div aria-hidden="true" className="h-3 relative mt-2 bg-background rounded overflow-hidden">
            {low < 0 && <span className="absolute inset-y-0 border-l border-foreground" style={{left: -100 * low / span + "%"}} />}
            <div className={i ? "h-full bg-iter-violet" : "h-full bg-foreground/60"}
              style={{marginLeft: 100 * (Math.min(0, n) - low) / span + "%", width: 100 * Math.abs(n) / span + "%"}} />
          </div>}
        </th>
        <td className="text-right font-bold" aria-live={i === 2 ? "polite" : undefined}>
          {formatValue(locale, model.units[i], n)}
        </td>
      </tr>)}</tbody>
    </table>
  </div>;
}
