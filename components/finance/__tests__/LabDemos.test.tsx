import { afterEach, describe, expect, it } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { demoCopy, demoIds } from '@/lib/content/lab-demos';
import LabDemos from '../LabDemos';

afterEach(() => {
  cleanup();
  history.replaceState(null, '', '/');
});

describe.each(['fr','en','es'] as const)('Finance lab %s', locale => {
  const t = demoCopy[locale];
  const links = demoIds.map(id => '#' + id);
  it('distinguishes delegated spend, sign-off and insufficient funds', () => {
    render(<LabDemos locale={locale} t={t} links={links}/>);
    for (const [amount, index] of [[9000,0],[7000,1],[5000,2],[0,3]]) {
      fireEvent.change(screen.getByRole('slider'), {target:{value:String(amount)}});
      expect(screen.getByText(t.budget[index][0])).toBeTruthy();
      expect(document.querySelector('[data-lab-result]')?.getAttribute('data-lab-result')).toBe(String(7000 - amount));
    }
  });
  it('opens a linked exercise, reconciles receivables, checks duplicates and resolves ambiguous payments', () => {
    history.replaceState(null, '', '#migration-erp');
    render(<LabDemos locale={locale} t={t} links={links}/>);
    const tabs = screen.getAllByRole('button', {pressed: false});
    const result = () => document.querySelector('[data-lab-result]')?.getAttribute('data-lab-result');
    expect(result()).toBe('2000');
    fireEvent.click(screen.getByRole('checkbox'));
    expect(result()).toBe('0');
    fireEvent.click(tabs[1]);
    expect(result()).toBe('165000');
    fireEvent.click(screen.getByRole('checkbox'));
    expect(result()).toBe('155000');
    fireEvent.click(tabs[2]);
    for (const [value, expected] of [['A12','1'],['A13','1'],['A99','0'],['','2']]) {
      fireEvent.change(screen.getByRole('combobox'), {target:{value}});
      expect(result()).toBe(expected);
    }
    expect(location.hash).toBe('#lettrage');
  });
});
