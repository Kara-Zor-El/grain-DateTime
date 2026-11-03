---
title: Duration
---

A duration consists of a calandar period (years, months, weeks, days) 
and time span (hours, minutes, seconds, milliseconds, microseconds, nanoseconds).

## Types

Type declarations included in the Duration module.

### Duration.**Sign**

```grain
enum Sign {
  Positive,
  Negative,
  Zero,
}
```

Sign of a duration. Zero means every field is zero.
A mixed-sign duration is invalid.

### Duration.**Unit**

```grain
enum Unit {
  Year,
  Month,
  Week,
  Day,
  Hour,
  Minute,
  Second,
  Millisecond,
  Microsecond,
  Nanosecond,
}
```

Unit for rounding and totals.

### Duration.**Duration**

```grain
record Duration {
  period: Period.Period,
  span: Span.Span,
  sign: Sign,
}
```

A duration spanning calendar and time units.

## Values

Functions and constants included in the Duration module.

### Duration.**make**

```grain
make:
  (?years: Number, ?months: Number, ?weeks: Number, ?days: Number,
   ?hours: Number, ?minutes: Number, ?seconds: Number, ?milliseconds: 
   Number, ?microseconds: Number, ?nanoseconds: Number) =>
   Result<Duration, DateTimeError.DateTimeError>
```

Creates a duration.

Parameters:

| param           | type     | description                |
| --------------- | -------- | -------------------------- |
| `?years`        | `Number` | The number of years        |
| `?months`       | `Number` | The number of months       |
| `?weeks`        | `Number` | The number of weeks        |
| `?days`         | `Number` | The number of days         |
| `?hours`        | `Number` | The number of hours        |
| `?minutes`      | `Number` | The number of minutes      |
| `?seconds`      | `Number` | The number of seconds      |
| `?milliseconds` | `Number` | The number of milliseconds |
| `?microseconds` | `Number` | The number of microseconds |
| `?nanoseconds`  | `Number` | The number of nanoseconds  |

Returns:

| type                                            | description                                                                                |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `Result<Duration, DateTimeError.DateTimeError>` | : The duration or an error if the fields are not integers or if the duration is mixed-sign |

Examples:

```grain
Duration.make(years=1, months=2, weeks=3, days=4, hours=5, minutes=6, seconds=7, milliseconds=8, microseconds=9, nanoseconds=10) == Ok({ period: { years: 1, months: 2, weeks: 3, days: 4 }, span: { hours: 5, minutes: 6, seconds: 7, milliseconds: 8, microseconds: 9, nanoseconds: 10 }, sign: Duration.Positive })
```

```grain
Duration.make(years=-1, months=-2, weeks=-3, days=-4, hours=-5, minutes=-6, seconds=-7, milliseconds=-8, microseconds=-9, nanoseconds=-10) == Ok({ period: { years: -1, months: -2, weeks: -3, days: -4 }, span: { hours: -5, minutes: -6, seconds: -7, milliseconds: -8, microseconds: -9, nanoseconds: -10 }, sign: Duration.Negative })
```

### Duration.**fromParts**

```grain
fromParts:
  (period: Period.Period, span: Span.Span) =>
   Result<Duration, DateTimeError.DateTimeError>
```

Build a duration from a calendar period and a time span.

Parameters:

| param    | type            | description         |
| -------- | --------------- | ------------------- |
| `period` | `Period.Period` | The calendar period |
| `span`   | `Span.Span`     | The time span       |

Returns:

| type                                            | description                                              |
| ----------------------------------------------- | -------------------------------------------------------- |
| `Result<Duration, DateTimeError.DateTimeError>` | : The duration or an error if the duration is mixed-sign |

Examples:

```grain
Duration.fromParts(period={ years: 1, months: 2, weeks: 3, days: 4 }, span={ hours: 5, minutes: 6, seconds: 7, milliseconds: 8, microseconds: 9, nanoseconds: 10 }) == Ok({ period: { years: 1, months: 2, weeks: 3, days: 4 }, span: { hours: 5, minutes: 6, seconds: 7, milliseconds: 8, microseconds: 9, nanoseconds: 10 }, sign: Duration.Positive })
```

### Duration.**fromPeriod**

```grain
fromPeriod:
  (period: Period.Period) => Result<Duration, DateTimeError.DateTimeError>
```

Build a duration from a calendar period.

Parameters:

| param    | type            | description         |
| -------- | --------------- | ------------------- |
| `period` | `Period.Period` | The calendar period |

Returns:

| type                                            | description                                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------------ |
| `Result<Duration, DateTimeError.DateTimeError>` | : The duration with a zero time span or an error if the duration is mixed-sign |

### Duration.**toPeriod**

```grain
toPeriod: (d: Duration) => Result<Period.Period, DateTimeError.DateTimeError>
```

Converts a duration to a calendar period.

Parameters:

| param | type       | description  |
| ----- | ---------- | ------------ |
| `d`   | `Duration` | The duration |

Returns:

| type                                                 | description                                                                |
| ---------------------------------------------------- | -------------------------------------------------------------------------- |
| `Result<Period.Period, DateTimeError.DateTimeError>` | : The calendar period or an error if the duration has a non-zero time span |

### Duration.**isTimeOnly**

```grain
isTimeOnly: (d: Duration) => Bool
```

Checks if the duration is time-only (has no calendar period).

Parameters:

| param | type       | description  |
| ----- | ---------- | ------------ |
| `d`   | `Duration` | The duration |

Returns:

| type   | description                                              |
| ------ | -------------------------------------------------------- |
| `Bool` | : `true` if the duration is time-only, `false` otherwise |

### Duration.**negate**

```grain
negate: (d: Duration) => Duration
```

Negates a duration.

Parameters:

| param | type       | description  |
| ----- | ---------- | ------------ |
| `d`   | `Duration` | The duration |

Returns:

| type       | description            |
| ---------- | ---------------------- |
| `Duration` | : The negated duration |

### Duration.**abs**

```grain
abs: (d: Duration) => Duration
```

Takes the absolute value of a duration.

Parameters:

| param | type       | description  |
| ----- | ---------- | ------------ |
| `d`   | `Duration` | The duration |

Returns:

| type       | description                          |
| ---------- | ------------------------------------ |
| `Duration` | : The absolute value of the duration |

### Duration.**toTimeNanos**

```grain
toTimeNanos: (d: Duration) => Result<Int64, DateTimeError.DateTimeError>
```

Convert time-only duration fields to nanoseconds (Int64).

Parameters:

| param | type       | description  |
| ----- | ---------- | ------------ |
| `d`   | `Duration` | The duration |

Returns:

| type                                         | description                                                    |
| -------------------------------------------- | -------------------------------------------------------------- |
| `Result<Int64, DateTimeError.DateTimeError>` | : The nanoseconds or an error if the duration is not time-only |

Examples:

```grain
match (Duration.make(hours=1, minutes=2, seconds=3)) {
 Ok(datetime) => {
   print(Duration.toTimeNanos(datetime)) // Ok(3723000000000L)
 },
 Err(err) => print(err),
}
```

### Duration.**fromTimeNanos**

```grain
fromTimeNanos: (nanos: Int64) => Duration
```

Build a duration from nanoseconds.

Parameters:

| param   | type    | description     |
| ------- | ------- | --------------- |
| `nanos` | `Int64` | The nanoseconds |

Returns:

| type       | description    |
| ---------- | -------------- |
| `Duration` | : The duration |

Examples:

```grain
Duration.fromTimeNanos(3723000000000L) == { period: { years: 0, months: 0, weeks: 0, days: 0 }, span: { hours: 1, minutes: 2, seconds: 3, milliseconds: 0, microseconds: 0, nanoseconds: 0 }, sign: Duration.Positive }
```

### Duration.**parse**

```grain
parse: (raw: String) => Result<Duration, DateTimeError.DateTimeError>
```

Parse an ISO-8601 duration. A fraction is allowed on the smallest unit of time used.
Designators are case-insensitive. `+` is accepted. `.` and `,` are both decimal separators.

Parameters:

| param | type     | description                  |
| ----- | -------- | ---------------------------- |
| `raw` | `String` | The ISO-8601 duration string |

Returns:

| type                                            | description                                                               |
| ----------------------------------------------- | ------------------------------------------------------------------------- |
| `Result<Duration, DateTimeError.DateTimeError>` | : The duration or an error if the string is not a valid ISO-8601 duration |

Examples:

```grain
Duration.parse("P1Y2M3W4D") == Ok({ period: { years: 1, months: 2, weeks: 3, days: 4 }, span: { hours: 0, minutes: 0, seconds: 0, milliseconds: 0, microseconds: 0, nanoseconds: 0 }, sign: Duration.Positive })
```

```grain
Duration.parse("PT1H2M3S") == Ok({ period: { years: 0, months: 0, weeks: 0, days: 0 }, span: { hours: 1, minutes: 2, seconds: 3, milliseconds: 0, microseconds: 0, nanoseconds: 0 }, sign: Duration.Positive })
```

```grain
Duration.parse("P1Y2M3W4DT1H2M3S") == Ok({ period: { years: 1, months: 2, weeks: 3, days: 4 }, span:  { hours: 1, minutes: 2, seconds: 3, milliseconds: 0, microseconds: 0, nanoseconds: 0 }, sign: Duration.Positive })
```

```grain
Duration.parse("-P1Y2M3W4DT1H2M3S") == Ok({ period: { years: -1, months: -2, weeks: -3, days: -4 }, span:  { hours: -1, minutes: -2, seconds: -3, milliseconds: 0, microseconds: 0, nanoseconds: 0 }, sign: Duration.Negative })
```

### Duration.**toISOString**

```grain
toISOString: (d: Duration) => String
```

Convert a duration to an ISO-8601 duration string.

Parameters:

| param | type       | description  |
| ----- | ---------- | ------------ |
| `d`   | `Duration` | The duration |

Returns:

| type     | description                    |
| -------- | ------------------------------ |
| `String` | : The ISO-8601 duration string |

