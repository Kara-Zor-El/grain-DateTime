---
title: LeapTable
---

GENERATED FILE - do not edit by hand.
Produced by scripts/LeapCodegen.gr from
libs/tzdata/leap-seconds.list, tz release 2026f.

## Values

Functions and constants included in the LeapTable module.

### LeapTable.**initialTaiMinusUtc**

```grain
initialTaiMinusUtc: Number
```

The initial TAI-UTC offset.

### LeapTable.**rows**

```grain
rows: List<(Number, Number, Number, Number)>
```

The list of leap seconds.
Format: `(year, month, day, delta)`
The date is the UTC day that ends in the leap seconds
`delta` is `+1` when that day ends in `23:59:60` and `-1` when `23:59:59` is skipped (though a negative leap second has never happened)
TODO: Remove the delta section if by May 20th, 2027 (ending of leap second) there is no negative leap second added

