---
title: TzIana
---

Render the nested IANA enum, the value tree, and
the name tables from a list of canonical zone names.

 1. Split the component on `_` and `-`.
 2. Uppercase the first character of each piece and keep the rest.
 3. In `Etc`, `GMT+N` is `GmtPlusN` and `GMT-N` is `GmtMinusN`.
 4. A leading digit gets a `Z` prefix.
 5. Two names that land on the same identifier are a codegen failure.

## Values

Functions and constants included in the TzIana module.

### TzIana.**spell**

```grain
spell: (component: String, inEtc: Bool) => String
```

Grain identifier for one path component. `inEtc` turns on the `GMT±N` rule.

### TzIana.**valueName**

```grain
valueName: (ident: String) => String
```

Lowercase leaf for the value tree.

An all-caps identifier is lowercased (ex. `UTC` is `utc`).
Otherwise only the first letter is (`NewYork` is`newYork`).

### TzIana.**render**

```grain
render: (zoneNames: List<String>) => String
```

