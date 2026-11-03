---
title: LeapSeconds
---

The table of civil UTC leap seconds.

Civil UTC inserts or deletes a second so that UTC stays within 0.9 seconds
of UT1. Instant stays a continuous POSIX timeline, and every day in that
count is 86400 seconds. 

The table is generated from `leap-seconds.list` for the same tz version as the
timezone table. While it is unlikely that any leap seconds will be announced
prior to May 20th, 2027 (the official end to being able to add leap seconds),
it is still possible.

## Types

Type declarations included in the LeapSeconds module.

### LeapSeconds.**Leap**

```grain
record Leap {
  date: Date.Date,
  delta: Number,
}
```

One leap second. Date is the UTC day that ends in it. Delta is `+1`
when that day ends in `23:59:60`, and `-1` when `23:59:59` is skipped.

## Values

Functions and constants included in the LeapSeconds module.

### LeapSeconds.**table**

```grain
table: List<Leap>
```

Every leap second since 1972, oldest first. The starting offset of 10
seconds at 1972-01-01 is not a row.

### LeapSeconds.**taiMinusUtc**

```grain
taiMinusUtc:
  (instant: Instant.Instant) => Result<Number, DateTimeError.DateTimeError>
```

TAI−UTC in seconds at an instant on or after 1972-01-01T00:00:00Z.
Before that the offset is not a whole number of seconds, so the result is
OutOfRange. A leap second's new offset applies from the following UTC
midnight, so at 23:59:59 the offset is still the one from before the leap.

Parameters:

| param     | type              | description |
| --------- | ----------------- | ----------- |
| `instant` | `Instant.Instant` | The instant |

Returns:

| type                                          | description                                   |
| --------------------------------------------- | --------------------------------------------- |
| `Result<Number, DateTimeError.DateTimeError>` | : The TAI−UTC offset in seconds or an error |

### LeapSeconds.**hasInsertion**

```grain
hasInsertion: (date: Date.Date) => Bool
```

Whether this UTC date ends in an inserted 23:59:60.

Parameters:

| param  | type        | description  |
| ------ | ----------- | ------------ |
| `date` | `Date.Date` | The UTC date |

Returns:

| type   | description                                                      |
| ------ | ---------------------------------------------------------------- |
| `Bool` | : True if the date ends in an inserted 23:59:60, false otherwise |

### LeapSeconds.**hasDeletion**

```grain
hasDeletion: (date: Date.Date) => Bool
```

Whether this UTC date skips 23:59:59.

Parameters:

| param  | type        | description  |
| ------ | ----------- | ------------ |
| `date` | `Date.Date` | The UTC date |

Returns:

| type   | description                                        |
| ------ | -------------------------------------------------- |
| `Bool` | : True if the date skips 23:59:59, false otherwise |

### LeapSeconds.**deltaBetween**

```grain
deltaBetween: (start: Instant.Instant, end: Instant.Instant) => Number
```

Number of leap seconds in the span from `start` to `end`.

Parameters:

| param   | type              | description                                              |
| ------- | ----------------- | -------------------------------------------------------- |
| `start` | `Instant.Instant` | The instant the trip starts from                         |
| `end`   | `Instant.Instant` | The instant the trip lands on before the leap adjustment |

Returns:

| type     | description                          |
| -------- | ------------------------------------ |
| `Number` | : Number of leap seconds in the span |

