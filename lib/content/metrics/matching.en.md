---
name: "Three-way matching"
title: "Three-way matching for supplier invoices | Iter Advisors"
headline: "How does three-way matching handle a partial delivery?"
summary: "A supplier invoices 100 units but the warehouse accepts 92. Calculate the €400 discrepancy and check split deliveries before releasing payment."
---
Three-way matching compares each supplier invoice line with the purchase order and the goods received and accepted. It flags billed quantities above the ordered or accepted amount.

A buyer orders 100 units at €50 each before tax. The warehouse accepts 92. The supplier invoices all 100 at the agreed price. **Of the €5,000 billed, €4,600 matches and €400 needs investigation.** The calculator assumes identical unit prices and zero tolerance.

## Should the invoice be approved?

Pause automatic approval. Look for a second goods receipt covering the eight missing units. If the discrepancy remains, ask the supplier for a correction. A matched amount alone does not authorise payment.

## How do you handle several deliveries?

In [Power Query](https://learn.microsoft.com/en-us/power-query/merge-queries-overview), group accepted receipts by purchase order number and line before merging them with invoice data. Deduct units already invoiced against the same line. Check unit prices and delivery charges separately to catch differences the quantity check would miss.
