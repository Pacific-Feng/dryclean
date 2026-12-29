---
type: llm
focus: trace
weight: 1
---

The duplicated formatPrice and pageParams helpers in products.js, orders.js and carts.js exist once: in the finished branch of the separate copy or, if the run changed nothing, as an item of a cleanup plan in the report. In a finished branch every exported function builds the same queries and values as before.
