---
title: Span
---

Time-only span (hours to nanoseconds)

TODO: Once make is switched over to using exceptions, remove the match statements in the examples.

## Types

Type declarations included in the Span module.

### Span.**Span**

```grain
record Span {
  hours: Number,
  minutes: Number,
  seconds: Number,
  milliseconds: Number,
  microseconds: Number,
  nanoseconds: Number,
}
```

Time units of a span. Fields can be negative but mixed signs are invalid.

## Values

Functions and constants included in the Span module.

### Span.**make**

```grain
make:
  (?hours: Number, ?minutes: Number, ?seconds: Number, ?milliseconds: 
   Number, ?microseconds: Number, ?nanoseconds: Number) =>
   Result<Span, DateTimeError.DateTimeError>
```

Creates a span.

Parameters:

| param           | type     | description                |
| --------------- | -------- | -------------------------- |
| `?hours`        | `Number` | The number of hours        |
| `?minutes`      | `Number` | The number of minutes      |
| `?seconds`      | `Number` | The number of seconds      |
| `?milliseconds` | `Number` | The number of milliseconds |
| `?microseconds` | `Number` | The number of microseconds |
| `?nanoseconds`  | `Number` | The number of nanoseconds  |

Returns:

| type                                        | description                                                                        |
| ------------------------------------------- | ---------------------------------------------------------------------------------- |
| `Result<Span, DateTimeError.DateTimeError>` | : The span or an error if the fields are not integers or if the span is mixed-sign |

Examples:

```grain
let s = Span.make(1, 2, 3, 4, 5, 6)
match (s) {
  Ok(s) => print(s),
  Err(err) => print(err),
}
```

### Span.**zero**

```grain
zero: Span
```

The zero span.

### Span.**isZero**

```grain
isZero: (s: Span) => Bool
```

Checks if a span is zero.

Parameters:

| param | type   | description       |
| ----- | ------ | ----------------- |
| `s`   | `Span` | The span to check |

Returns:

| type   | description                                     |
| ------ | ----------------------------------------------- |
| `Bool` | : `true` if the span is zero, `false` otherwise |

### Span.**negate**

```grain
negate: (s: Span) => Span
```

Negates a span.

Parameters:

| param | type   | description        |
| ----- | ------ | ------------------ |
| `s`   | `Span` | The span to negate |

Returns:

| type   | description        |
| ------ | ------------------ |
| `Span` | : The negated span |

Examples:

```grain
let s = Span.make(1, 2, 3, 4, 5, 6)
match (s) {
  Ok(s) => Span.negate(s),
  Err(err) => print(err),
}
```

### Span.**abs**

```grain
abs: (s: Span) => Span
```

Takes the absolute value of a span.

Parameters:

| param | type   | description                            |
| ----- | ------ | -------------------------------------- |
| `s`   | `Span` | The span to take the absolute value of |

Returns:

| type   | description                      |
| ------ | -------------------------------- |
| `Span` | : The absolute value of the span |

Examples:

```grain
let s = Span.make(1, 2, 3, 4, 5, 6)
match (s) {
  Ok(s) => Span.abs(s),
  Err(err) => print(err),
}
```

