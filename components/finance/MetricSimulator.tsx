"use client";

import { useState } from "react";
import { comparison, models, euros, resultText } from "@/lib/metric-model";
import type { Metric } from "@/lib/content/metric-routes";
import type { Locale } from "@/lib/i18n";

const copy = {
  fr: ["Tester vos hypothèses", "Rétablir l’exemple", "Exemple fictif. Montants arrondis à l’euro. Les calculs restent dans votre navigateur."],
  en: ["Try your own figures", "Reset example", "Illustrative figures, rounded to the nearest euro. Calculations stay in your browser."],
  es: ["Pruebe sus cifras", "Restablecer ejemplo", "Ejemplo ficticio con importes redondeados al euro. Los cálculos se realizan en su navegador."],
};

export default function MetricSimulator({ id, locale }: { id: Metric; locale: Locale }) {
  const model = models[id];
  const labels = model[locale];
  const [heading, reset, note] = copy[locale];
  const [values,setValues] = useState(model.defaults);
  const totals = comparison(id,values);
  const offset = values.length;
  const min = Math.min(0,totals[0],totals[1]);
  const scale = Math.max(1, Math.max(0,totals[0],totals[1])-min);
  const signed = ["standard","dso","dpo","contribution","variance","flex","yearend","targetwc","leverage","rolling","cutoff","allocation"].includes(id);
  const money = euros(locale);
  const display = (i: number) => model.inputs[i]==="n" ? String(values[i])
    : model.inputs[i]==="%" ? values[i]+(locale==="en" ? "%" : " %") : money.format(values[i]);

  return <section id="simulation" className="my-8 rounded-2xl bg-muted/50 border border-border p-4 sm:p-7 scroll-mt-24">
    <h2 className="font-heading font-bold text-2xl">{heading}</h2>
    <p className="text-sm text-muted-foreground mt-2">{id==="cycle" ? ({
      fr:"Exemple fictif en jours. Les calculs restent dans votre navigateur.",
      en:"Illustrative example in days. Calculations stay in your browser.",
      es:"Ejemplo ficticio en días. Los cálculos se realizan en su navegador.",
    })[locale] : ["closing","safe","dilution","payback","cohort","sod","trail","absorption","vesting","unit","fte","marginal","arpu","cap-table","convert","day"].includes(id) ? ({
      fr:"Exemple fictif. Les calculs restent dans votre navigateur.",
      en:"Illustrative figures. Calculations stay in your browser.",
      es:"Ejemplo ficticio. Los cálculos se realizan en su navegador.",
    })[locale] : note}</p>
    <div className="grid gap-6 md:grid-cols-2 mt-6 items-start">
      <div>
        {values.map((value,i) => <div key={i}>
          <div className="flex items-baseline flex-wrap gap-x-3 justify-between">
            <label htmlFor={"input-"+i} className="text-sm font-medium">{labels[i]}</label>
            <span className="tabular-nums font-semibold">{display(i)}</span>
          </div>
          <input type="range" id={"input-"+i} min={model.limits[i][0]} max={model.limits[i][1]}
            step={model.limits[i][2]} value={value} aria-valuetext={display(i)}
            className="w-full h-11 accent-iter-violet cursor-pointer"
            onChange={event => setValues(values.map((v,j)=> j===i ? event.target.valueAsNumber : v))}/>
        </div>)}
        <button type="button" className="text-iter-violet underline underline-offset-4 min-h-11" onClick={()=>setValues(model.defaults)}>{reset}</button>
      </div>
      <table className="w-full text-sm tabular-nums">
        <caption className="text-left font-semibold mb-3">{labels[offset+3]}</caption>
        <tbody>{totals.map((v,i)=><tr key={i} className="border-t border-border">
          <th scope="row" className="text-left py-3 font-medium pr-2">{labels[i+offset]}
            {i<2 && <div aria-hidden="true" className="relative w-full bg-background rounded mt-2 h-3 overflow-hidden">
              {min<0 && <span className="absolute inset-y-0 border-l border-foreground" style={{left:-min/scale*100+"%"}}/>}
              <div className={i===0?"bg-foreground/60 h-full":"bg-iter-violet h-full"} style={{marginLeft:100*(Math.min(0,v)-min)/scale+"%", width:100*Math.abs(v)/scale+"%"}}/>
            </div>}
          </th>
          <td className="text-right font-bold whitespace-nowrap" aria-live={i===2?"polite":undefined}>{i===2&&signed&&v>0?"+":""}{resultText(id,locale,v,i)}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </section>;
}
