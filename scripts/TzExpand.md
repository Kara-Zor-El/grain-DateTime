---
title: TzExpand
---

Expand parsed tz items into per-zone transition lists.

## Types

Type declarations included in the TzExpand module.

### TzExpand.**Transition**

```grain
record Transition {
  epochSeconds: Number,
  offsetSeconds: Number,
  isDst: Bool,
  abbrev: String,
}
```

### TzExpand.**Tail**

```grain
record Tail {
  lastYear: Number,
  saveAtEnd: Number,
  stdOffsetSeconds: Number,
  format: String,
  rules: Array<TzRules.Rule>,
}
```

### TzExpand.**ZoneData**

```grain
record ZoneData {
  name: String,
  transitions: List<Transition>,
  tail: Option<Tail>,
}
```

## Values

Functions and constants included in the TzExpand module.

### TzExpand.**expand**

```grain
expand:
  (items: List<TzParse.TzItem>) => (List<ZoneData>, List<(String, String)>)
```

