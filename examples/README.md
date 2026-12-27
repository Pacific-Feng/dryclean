# Examples

Two runs from the [v2.1.0 benchmark](../benchmarks/v2.1.0.md), with the original code, the change, and the same request before and after. Both were picked because they show something; each says how the other runs went.

- [A behavior change nobody asked for](unasked-behavior-change.md): the plain agent closes a security hole although the prompt said not to change behavior. dryclean reports the hole and leaves it.
- [Where dryclean got it wrong](where-dryclean-got-it-wrong.md): a rewritten condition empties a page, and the report does not notice.
