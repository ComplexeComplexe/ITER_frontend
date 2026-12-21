---
name: "Cost centre accounting"
title: "Cost centre accounting and reconciliation | Iter Advisors"
headline: "How do you reconcile cost centres to the general ledger?"
summary: "Trace a €3,000 gap between the ledger and departmental reports. Find missing allocations and catch duplicate charges even when the totals agree."
---
Cost centre accounting assigns expenses to the teams or activities that use the resources. A nominal account tells you that the expense is rent. The cost centre tells you whose budget bears it. One rent invoice can be split between two teams.

The monthly ledger shows €60,000 of costs to allocate. Production reports €41,000 and sales €16,000. **The unexplained balance is €60,000 − €41,000 − €16,000 = €3,000.**

## How do you find a missing allocation?

Keep the journal entry number and line number in both exports. In [Power Query](https://learn.microsoft.com/en-us/power-query/merge-queries-overview), run a left anti join from the ledger to the allocations on both keys. The result lists lines with no match.

## Can a zero balance hide an error?

An omitted €800 invoice cancels out a second €800 invoice charged twice. Sum the allocations for each ledger line and compare that sum with the original amount before sending departmental reports to budget owners.
