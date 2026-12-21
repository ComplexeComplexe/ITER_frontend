'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { demoIds, type demoCopy } from '@/lib/content/lab-demos';

type Row = [string, string | number];

function download(rows: Row[], name: string) {
  const csv = rows.map(row => row.map(value => '"' + String(value).replaceAll('"', '""') + '"').join(';')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

type Props = { locale: Locale; t: typeof demoCopy.fr; links: string[]; nextSteps?: {href:string; label:string}[] };

export default function LabDemos(props: Props) {
  const [mode, setMode] = useState(0);
  const { t } = props;
  useEffect(() => {
    function sync() {
      const i = demoIds.findIndex(id => location.hash === '#' + id);
      if (i >= 0) setMode(i);
      else if (!location.hash) setMode(0);
    }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  return <div id="commencer" data-block-key="simulations" className="relative scroll-mt-24">
    {demoIds.map(id => <span key={id} id={id} className="absolute top-0 scroll-mt-24" />)}
    <div role="group" aria-label={t.choose} className="mb-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
      {demoIds.map((id, i) => <button key={id} type="button" aria-pressed={i === mode}
        onClick={() => {
          if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
          setMode(i);
        }}
        className={'cursor-pointer rounded-xl border p-3 text-left text-sm font-bold leading-tight sm:p-4 sm:text-base ' + (mode === i ? 'border-iter-violet bg-iter-violet text-white' : 'border-border bg-iter-light hover:border-iter-violet')}>
        <span className={'mb-1 block text-sm font-medium ' + (mode === i ? 'text-iter-chartreuse' : 'text-muted-foreground')}>0{i + 1} / {t.tabs[i]}</span>
        {t.tasks[i]}
      </button>)}
    </div>
    <Exercise key={mode} {...props} mode={mode} />
  </div>;
}

function Exercise({ locale, mode, t, links, nextSteps }: Props & { mode: number }) {
  const next = nextSteps?.[mode];
  const [quote, setQuote] = useState(9000);
  const [fixed, setFixed] = useState(false);
  const [duplicate, setDuplicate] = useState(true);
  const [ref, setRef] = useState('');
  const formatter = new Intl.NumberFormat({fr:'fr-FR',en:'en-GB',es:'es-ES'}[locale], {
    style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
  });
  const eur = (n: number) => formatter.format(n);
  const available = 50000 - 31000 - 12000 - quote;
  const balance = fixed ? 124000 : 122000;
  const count = duplicate ? 2 : 1;
  const matches = !ref ? 2 : ['A12', 'A13'].includes(ref) ? 1 : 0;
  const values = [
    [50000, 31000, 12000, quote, 5000], [124000, balance, fixed ? 0 : 2000],
    [150000, 110000, 35000, 10000, count], [2400, 2400, 2400, ref || t.prompts[3]],
  ][mode];
  const result = [available, Math.abs(124000 - balance), 110000 + 35000 + 10000 * count, matches][mode];
  const [decision, comment] = [
    t.budget[available < 0 ? 0 : quote > 5000 ? 1 : quote ? 2 : 3],
    t.erp[Number(fixed)], t.report[Number(!duplicate)], t.payment[[2, 1, 0][matches]],
  ][mode].map(s => s.replace('{gap}', eur(-available)).replace('{ref}', ref));
  const rows: Row[] = t.labels[mode].map((label, i) => [label, values[i]]);
  function exportCheck() {
    download([
      ['Iter Advisors · ' + (locale === 'en' ? 'AI LAB' : 'LAB IA'), t.disclaimer],
      [t.tabs[mode], t.questions[mode]], ...rows,
      [t.metrics[mode], result], [t.decision, decision], [t.comment, comment], [t.reviewer, t.review[mode]],
    ], 'Iter-Lab-' + demoIds[mode] + '-' + locale + '.csv');
  }
  return <>
    <div className="grid overflow-hidden rounded-2xl border border-border md:grid-cols-[1.1fr_1fr]">
      <div className="min-w-0 p-5 sm:p-8">
        <h2 className="mb-5 text-balance">{t.questions[mode]}</h2>
        <dl>{rows.slice(0, [3,2,4,3][mode]).map(([label, amount]) =>
          <div className="flex flex-wrap justify-between gap-x-3 border-b border-border py-2" key={label}>
            <dt>{label}</dt><dd className="font-bold tabular-nums">{eur(Number(amount))}</dd>
          </div>)}</dl>
        {mode === 0 && <div className="mt-4">
          <div className="flex flex-wrap justify-between gap-2 font-bold">
            <label htmlFor="quote">{t.labels[0][3]}</label><span>{eur(quote)}</span>
          </div>
          <input type="range" id="quote" className="h-10 w-full cursor-pointer accent-iter-violet" min={0} max={15000} step={500}
            aria-valuetext={eur(quote)} aria-describedby="quote-help" value={quote} onChange={e => setQuote(e.target.valueAsNumber)} />
          <p id="quote-help" className="text-sm text-muted-foreground">{t.prompts[0]}</p>
        </div>}
        {(mode === 1 || mode === 2) && <label className="mt-4 flex min-h-12 cursor-pointer items-center gap-3 font-semibold">
          <input className="size-5 shrink-0 accent-iter-violet" type="checkbox" checked={mode === 1 ? fixed : duplicate}
            onChange={e => (mode === 1 ? setFixed : setDuplicate)(e.target.checked)} />{t.prompts[mode]}
        </label>}
        {mode === 2 && <a className="mt-3 block text-iter-violet underline" href={locale === 'fr' ? '/downloads/kit-reporting-pme.zip' : '/downloads/reporting-kit-' + locale + '.zip'}>{t.kit}</a>}
        {mode === 3 && <label className="mt-5 block font-semibold">{t.labels[3][3]}
          <select className="mt-2 block w-full rounded-lg border border-border bg-background p-3" value={ref} onChange={e => setRef(e.target.value)}>
            <option value="">{t.prompts[3]}</option>{['A12','A13','A99'].map(n => <option key={n}>{n}</option>)}
          </select>
        </label>}
      </div>
      <div className="min-w-0 bg-iter-dark p-5 text-white sm:p-8">
        <div aria-live="polite" aria-atomic="true">
          <p className="font-medium">{t.metrics[mode]}</p>
          <p className="mt-1 mb-4 font-heading text-4xl font-bold tracking-tight text-iter-chartreuse tabular-nums sm:text-5xl" data-lab-result={result}>{mode === 3 ? result : eur(result)}</p>
          {mode === 0 && <div className="mb-5 flex h-2 gap-px overflow-hidden rounded-full bg-white/15" aria-hidden>
            <span className="w-[62%] bg-white/75"/><span className="w-[24%] bg-white/40"/><span className="bg-iter-chartreuse" style={{width: Math.min(14, quote / 500) + '%'}}/>
          </div>}
          <h3 className="mb-3">{decision}</h3>
          <p><strong>{t.comment}</strong><br/>{comment}</p>
        </div>
        <p className="my-4 text-white/85">{t.review[mode]}</p>
        <Link className="font-semibold text-iter-chartreuse underline underline-offset-4" href={links[mode]}>{t.read[mode]}</Link>
        {next && <Link className="mt-3 block text-white underline underline-offset-4" href={next.href}>{next.label}</Link>}
      </div>
    </div>
    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 text-sm">
      <p className="max-w-xl text-muted-foreground">{t.disclaimer}</p>
      <div className="flex flex-wrap gap-x-5 font-semibold text-iter-violet underline-offset-4">
        <button type="button" className="min-h-11 cursor-pointer underline" onClick={exportCheck}>{t.csv}</button>
        <button type="button" className="min-h-11 cursor-pointer underline" onClick={() => {setQuote(9000); setRef(''); setFixed(false); setDuplicate(true);}}>{t.reset}</button>
      </div>
    </div>
  </>;
}
