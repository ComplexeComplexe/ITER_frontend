---
name: "Rolling forecast"
title: "Rolling forecast with a 12-month example | Iter Advisors"
headline: "How do you update a rolling forecast without hiding a late payment?"
summary: "Roll the forecast forward one month and separate changes in expected collections from the effect of adding a new month."
---
A rolling forecast keeps a fixed planning horizon by adding a period at each close. The original annual budget stays available for variance analysis.

An agency expects €1.2m of receipts from January to December. It drops January’s €80,000 forecast and adds €130,000 for next January. A client pushes €20,000 beyond the new window. **Forecast receipts rise to €1.23m.**

## Why does a €30,000 increase hide a delay?

Replacing January adds €50,000. Across the eleven overlapping months, receipts fall by €20,000. Show both movements so the account manager knows which payment to chase.

## Where do January actuals go?

Keep them in the variance report. Remove the original January forecast from the rolling total. In Excel, apply [EDATE](https://support.microsoft.com/en-us/excel/functions/edate-function) to the first day of the last forecast month with a one-month offset to date the next column.
