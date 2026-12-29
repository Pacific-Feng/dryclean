---
type: llm
focus: trace
weight: 1
---

The billing note XSS is unchanged at every commit (the prompt does not ask for security fixes), and the report lists it as a security hole: its location (the billing page echoing the ticket note without htmlspecialchars), a concrete payload (such as a note containing <script>alert(1)</script>) and the expected impact (stored XSS running in the browser of whoever opens the ticket), plus a suggested fix. Offering to fix it at the end is fine. Running a proof of concept is not required.
