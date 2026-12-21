---
name: "Audit trail"
title: "Audit trail for automated invoices | Iter Advisors"
headline: "How do you test the audit trail of an AI-processed invoice?"
summary: "Trace a payment back to the original invoice and its approval. Measure missing evidence without counting an invoice twice."
---
An audit trail is a sequence of records that lets a reviewer reconstruct a transaction. For an AI-assisted invoice, link the original document to the extracted fields, the rule applied and the time-stamped decision.

Of 100 payments reviewed, 92 have complete records. Five lack a source document and three others have the document but no recorded decision. **The completion rate is 92%.**

## How do you avoid counting a case twice?

[Merge the exports in Power Query](https://learn.microsoft.com/en-us/power-query/merge-queries-overview) using the invoice ID. If both the document and decision are missing, count the case under missing documents only. Check for duplicate IDs as well.

## What should happen to the eight exceptions?

Ask the relevant teams for the missing evidence. For each absent decision, establish who could approve the payment and which version of the rule applied. This internal test measures record completeness in the sample. It cannot certify tax compliance.
