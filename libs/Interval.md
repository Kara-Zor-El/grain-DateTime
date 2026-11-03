---
title: Interval
---

Half-open ranges of instants, [rangeStart, rangeEnd).

This is mostly a wrapper around the `Range` module

TODO: Add more documentation and examples
TODO: Add toString function (with basic and extended formats))

## Types

Type declarations included in the Interval module.

### Interval.**Interval**

```grain
type Interval = Range<Instant.Instant>
```

## Values

Functions and constants included in the Interval module.

### Interval.**make**

```grain
make:
  (start: Instant.Instant, end: Instant.Instant) =>
   Result<Interval, DateTimeError.DateTimeError>
```

Make an interval.

TODO: Consider making this throw an exception instead of returning an error

Parameters:

| param   | type              | description       |
| ------- | ----------------- | ----------------- |
| `start` | `Instant.Instant` | The start instant |
| `end`   | `Instant.Instant` | The end instant   |

Returns:

| type                                            | description                |
| ----------------------------------------------- | -------------------------- |
| `Result<Interval, DateTimeError.DateTimeError>` | : The interval or an error |

Examples:

```grain
make({ epochNanos: 0L }, { epochNanos: 1000L }) == Ok({ rangeStart: { epochNanos: 0L }, rangeEnd: { epochNanos: 1000L } }: Interval)
```

### Interval.**between**

```grain
between:
  (start: DateTime.DateTime, end: DateTime.DateTime) =>
   Result<Interval, DateTimeError.DateTimeError>
```

The interval between two zoned date-times.

Parameters:

| param   | type                | description         |
| ------- | ------------------- | ------------------- |
| `start` | `DateTime.DateTime` | The start date-time |
| `end`   | `DateTime.DateTime` | The end date-time   |

Returns:

| type                                            | description                |
| ----------------------------------------------- | -------------------------- |
| `Result<Interval, DateTimeError.DateTimeError>` | : The interval or an error |

Examples:

```grain
between({ year: 2026, month: 12, day: 6, hour: 0, minute: 0, second: 0, nanosecond: 0 }, { year: 2026, month: 12, day: 6, hour: 0, minute: 0, second: 0, nanosecond: 0 }) == Ok({ rangeStart: { epochNanos: 0L }, rangeEnd: { epochNanos: 0L } }: Interval)
```

### Interval.**containsInstant**

```grain
containsInstant: (interval: Interval, instant: Instant.Instant) => Bool
```

Check to see if the interval contains an instant.

Parameters:

| param      | type              | description  |
| ---------- | ----------------- | ------------ |
| `interval` | `Interval`        | The interval |
| `instant`  | `Instant.Instant` | The instant  |

Returns:

| type   | description                                               |
| ------ | --------------------------------------------------------- |
| `Bool` | : True if the instant is in the interval, false otherwise |

### Interval.**contains**

```grain
contains:
  (interval: Interval, dt: DateTime.DateTime) =>
   Result<Bool, DateTimeError.DateTimeError>
```

Check to see if a date-time lies within an interval.

Parameters:

| param      | type                | description   |
| ---------- | ------------------- | ------------- |
| `interval` | `Interval`          | The interval  |
| `dt`       | `DateTime.DateTime` | The date-time |

Returns:

| type                                        | description                                                 |
| ------------------------------------------- | ----------------------------------------------------------- |
| `Result<Bool, DateTimeError.DateTimeError>` | : True if the date-time is in the interval, false otherwise |

### Interval.**overlaps**

```grain
overlaps: (a: Interval, b: Interval) => Bool
```

Check to see if two intervals overlap.

Parameters:

| param | type       | description         |
| ----- | ---------- | ------------------- |
| `a`   | `Interval` | The first interval  |
| `b`   | `Interval` | The second interval |

Returns:

| type   | description                                      |
| ------ | ------------------------------------------------ |
| `Bool` | : True if the intervals overlap, false otherwise |

### Interval.**isAdjacent**

```grain
isAdjacent: (a: Interval, b: Interval) => Bool
```

Check to see if two intervals are adjacent.

Parameters:

| param | type       | description         |
| ----- | ---------- | ------------------- |
| `a`   | `Interval` | The first interval  |
| `b`   | `Interval` | The second interval |

Returns:

| type   | description                                           |
| ------ | ----------------------------------------------------- |
| `Bool` | : True if the intervals are adjacent, false otherwise |

### Interval.**intersection**

```grain
intersection: (a: Interval, b: Interval) => Option<Range<Instant.Instant>>
```

The intersection of two intervals.

Parameters:

| param | type       | description         |
| ----- | ---------- | ------------------- |
| `a`   | `Interval` | The first interval  |
| `b`   | `Interval` | The second interval |

Returns:

| type                             | description                                                |
| -------------------------------- | ---------------------------------------------------------- |
| `Option<Range<Instant.Instant>>` | : The intersection or None if the intervals do not overlap |

### Interval.**duration**

```grain
duration: (interval: Interval) => Duration.Duration
```

The duration of an interval.

Parameters:

| param      | type       | description  |
| ---------- | ---------- | ------------ |
| `interval` | `Interval` | The interval |

Returns:

| type                | description    |
| ------------------- | -------------- |
| `Duration.Duration` | : The duration |

### Interval.**isEmpty**

```grain
isEmpty: (interval: Interval) => Bool
```

Check to see if an interval is empty.

Parameters:

| param      | type       | description  |
| ---------- | ---------- | ------------ |
| `interval` | `Interval` | The interval |

Returns:

| type   | description                                      |
| ------ | ------------------------------------------------ |
| `Bool` | : True if the interval is empty, false otherwise |

### Interval.**compare**

```grain
compare: (a: Interval, b: Interval) => Number
```

Compare two intervals.

Parameters:

| param | type       | description         |
| ----- | ---------- | ------------------- |
| `a`   | `Interval` | The first interval  |
| `b`   | `Interval` | The second interval |

Returns:

| type     | description                                                                                                |
| -------- | ---------------------------------------------------------------------------------------------------------- |
| `Number` | : A negative number if a is less than b, zero if a is equal to b, a positive number if a is greater than b |

### Interval.**toString**

```grain
toString: (interval: Interval) => String
```

Convert an interval to a string.

TODO: Add support for the extended format

Parameters:

| param      | type       | description  |
| ---------- | ---------- | ------------ |
| `interval` | `Interval` | The interval |

Returns:

| type     | description                                 |
| -------- | ------------------------------------------- |
| `String` | : The string representation of the interval |

