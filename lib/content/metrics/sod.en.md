---
name: "Segregation of duties"
title: "Segregation of duties in supplier payments | Iter Advisors"
headline: "How do you test segregation of duties in supplier payments?"
summary: "Match supplier creation and payment approval rights by person. Identify overlapping access across accounts and decide what to review."
---
Segregation of duties splits sensitive steps between different people. This check looks for anyone who can set up a supplier and authorise payment to that supplier alone.

Nine people can only create suppliers, four can only approve payments and two can do both. The exports therefore show 11 creators and 6 approvers. **Two people hold both permissions** out of 15 distinct people.

## Why are role lists insufficient?

One employee may have a personal account and a temporary delegation. [Merge the exports in Power Query](https://learn.microsoft.com/en-us/power-query/merge-queries-overview) using a stable employee ID and check effective dates. Review service accounts separately with their owners.

## How should you handle the overlaps?

Check a transaction to see whether the system enforces a second approval. Remove unused access and document exceptions. Overlapping permissions warrant review but tell you little about whether anyone used them.
