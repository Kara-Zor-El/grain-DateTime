---
title: TzParse
---

Parse IANA tz source (Zone / Rule / Link lines).

## Types

Type declarations included in the TzParse module.

### TzParse.**Until**

```grain
record Until {
  year: Number,
  month: Number,
  onKind: Number,
  onDow: Number,
  onDay: Number,
  atSeconds: Number,
  atKind: Number,
}
```

### TzParse.**ZoneLine**

```grain
record ZoneLine {
  name: String,
  stdOffsetSeconds: Number,
  rules: String,
  format: String,
  until: Option<Until>,
}
```

### TzParse.**LinkLine**

```grain
record LinkLine {
  target: String,
  linkName: String,
}
```

### TzParse.**TzItem**

```grain
enum TzItem {
  Rule(TzRules.Rule),
  Zone(ZoneLine),
  ZoneCont(ZoneLine),
  Link(LinkLine),
}
```

## Values

Functions and constants included in the TzParse module.

### TzParse.**parseOffsetSeconds**

```grain
parseOffsetSeconds: (raw: String) => Result<Number, String>
```

`5`, `-4`, `5:30`, `-4:56:02` as seconds east of UTC.
Empty and `0` are zero. A fractional second is truncated.

### TzParse.**parseLine**

```grain
parseLine: (line: String) => Option<TzItem>
```

### TzParse.**parseFile**

```grain
parseFile: (contents: String) => List<TzItem>
```

