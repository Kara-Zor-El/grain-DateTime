---
title: DateTimeError
---

Errors from datetime operations.
TODO: Figure how to get rid of without causing cycles or making errors weaker

## Types

Type declarations included in the DateTimeError module.

### DateTimeError.**DateTimeError**

```grain
enum DateTimeError {
  InvalidDate(String),
  InvalidTime(String),
  InvalidPeriod(String),
  InvalidDuration(String),
  InvalidSpan(String),
  InvalidOffset(String),
  InvalidUnit(String),
  Parse(String),
  OutOfRange(String),
  UnsupportedZone(String),
  Ambiguous(String),
  Skipped(String),
  ZoneRequired(String),
  Incompatible(String),
  System(String),
}
```

