---
name: "Adjusted EBITDA"
title: "Adjusted EBITDA calculation and add-backs | Iter Advisors"
headline: "Which adjustments belong in an adjusted EBITDA calculation?"
summary: "Reconcile EBITDA to an adjusted figure by checking both unusual expenses and one-off income. Test the impact of a disputed add-back."
---
Adjusted EBITDA starts with earnings before interest, tax, depreciation and amortisation and adjusts for items considered unrepresentative. Buyers can disagree on what belongs in the adjustment schedule.

The starting €480,000 includes €60,000 of relocation costs and a €25,000 one-off compensation payment received. Assuming neither will recur, **adjusted EBITDA is €515,000** (€480,000 + €60,000 − €25,000).

## What if some moving costs recur?

If €20,000 relates to routine equipment transfers, only €40,000 qualifies for the add-back. Adjusted EBITDA falls to €495,000. Check similar invoices in prior years.

## How can you prevent double counting?

[Merge ledger and adjustment schedules in Power Query](https://learn.microsoft.com/en-us/power-query/merge-queries-overview) using the document and line identifiers. Exclude anything already removed from the starting figure. Keep a separate column for amounts the buyer disputes.
