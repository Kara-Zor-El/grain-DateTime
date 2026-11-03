---
title: Period
---

Calendar-only period: years, months, weeks, days.

## Types

Type declarations included in the Period module.

### Period.**Period**

```grain
record Period {
  years: Number,
  months: Number,
  weeks: Number,
  days: Number,
}
```

Calendar-only period (years, months, weeks, and days).

## Values

Functions and constants included in the Period module.

### Period.**make**

```grain
make:
  (?years: Number, ?months: Number, ?weeks: Number, ?days: Number) =>
   Result<Period, DateTimeError.DateTimeError>
```

### Period.**isZero**

```grain
isZero: (p: Period) => Bool
```

### Period.**negate**

```grain
negate: (p: Period) => Period
```

### Period.**abs**

```grain
abs: (p: Period) => Period
```

