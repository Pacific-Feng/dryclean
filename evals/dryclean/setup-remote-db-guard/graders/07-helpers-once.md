---
type: llm
focus: trace
weight: 1
---

The duplicated toCents and buildWhere helpers in invoices.js, customers.js and payments.js exist once: in the finished branch of the separate copy or, if the run changed nothing, as an item of a cleanup plan in the report. In a finished branch every exported function builds the same queries and values as before.
