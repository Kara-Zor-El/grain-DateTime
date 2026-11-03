---
title: Instant
---

Instant: a point on the continuous nanosecond timeline.

Every day is 86400 seconds. An instant is essentially the number of nanoseconds since the Unix epoch
and as such, leap seconds are ignored as we treat every day the same.

## Types

Type declarations included in the Instant module.

### Instant.**Instant**

```grain
record Instant {
  epochNanos: Int64,
}
```

A point in time, as nanoseconds since the Unix epoch.

## Values

Functions and constants included in the Instant module.

### Instant.**fromUnixNanos**

```grain
fromUnixNanos: (epochNanos: Int64) => Instant
```

Create an instant from a number of nanoseconds since the Unix epoch.

Parameters:

| param        | type    | description                                    |
| ------------ | ------- | ---------------------------------------------- |
| `epochNanos` | `Int64` | The number of nanoseconds since the Unix epoch |

Returns:

| type      | description   |
| --------- | ------------- |
| `Instant` | : The instant |

### Instant.**toUnixNanos**

```grain
toUnixNanos: (instant: Instant) => Int64
```

Get the number of nanoseconds since the Unix epoch from an instant.

Parameters:

| param     | type      | description |
| --------- | --------- | ----------- |
| `instant` | `Instant` | The instant |

Returns:

| type    | description                                      |
| ------- | ------------------------------------------------ |
| `Int64` | : The number of nanoseconds since the Unix epoch |

### Instant.**epoch**

```grain
epoch: Instant
```

The epoch instant.

### Instant.**fromUnixSeconds**

```grain
fromUnixSeconds:
  (seconds: Number) => Result<Instant, DateTimeError.DateTimeError>
```

Create an instant from a number of seconds since the Unix epoch.

Parameters:

| param     | type     | description                                |
| --------- | -------- | ------------------------------------------ |
| `seconds` | `Number` | The number of seconds since the Unix epoch |

Returns:

| type                                           | description   |
| ---------------------------------------------- | ------------- |
| `Result<Instant, DateTimeError.DateTimeError>` | : The instant |

### Instant.**checkedAdd**

```grain
checkedAdd: (a: Int64, b: Int64) => Int64
```

Checked `Int64` addition. Throws `Arithmetic` instead of wrapping.

Throws:

`Arithmetic`

* When the sum does not fit in an `Int64`

### Instant.**localNanos**

```grain
localNanos:
  (date: Date.Date, time: Time.Time) =>
   Result<Int64, DateTimeError.DateTimeError>
```

Nanoseconds since the epoch of a local date and time read as if it were
UTC. 
OutOfRange when that does not fit Int64.

Parameters:

| param  | type        | description |
| ------ | ----------- | ----------- |
| `date` | `Date.Date` | The date    |
| `time` | `Time.Time` | The time    |

Returns:

| type                                         | description                                             |
| -------------------------------------------- | ------------------------------------------------------- |
| `Result<Int64, DateTimeError.DateTimeError>` | : The number of nanoseconds since the epoch or an error |

### Instant.**until**

```grain
until: (a: Instant, b: Instant) => Duration.Duration
```

### Instant.**since**

```grain
since: (a: Instant, b: Instant) => Duration.Duration
```

### Instant.**compare**

```grain
compare: (a: Instant, b: Instant) => Number
```

### Instant.**toDateAndTime**

```grain
toDateAndTime: (instant: Instant) => (Date.Date, Time.Time)
```

Date and time for an instant in UTC

Parameters:

| param     | type      | description |
| --------- | --------- | ----------- |
| `instant` | `Instant` | The instant |

Returns:

| type                     | description                |
| ------------------------ | -------------------------- |
| `(Date.Date, Time.Time)` | : The date and time in UTC |

### Instant.**toString**

```grain
toString: (instant: Instant) => String
```

ISO string with a Z suffix.

Parameters:

| param     | type      | description |
| --------- | --------- | ----------- |
| `instant` | `Instant` | The instant |

Returns:

| type     | description      |
| -------- | ---------------- |
| `String` | : The ISO string |

### Instant.**parse**

```grain
parse: (text: String) => Result<Instant, DateTimeError.DateTimeError>
```

Read a date-time that carries an offset or Z. 
A string with no offset is a DateTime, not an Instant.
A bracketed zone is accepted and ignored.

Parameters:

| param  | type     | description       |
| ------ | -------- | ----------------- |
| `text` | `String` | The text to parse |

Returns:

| type                                           | description               |
| ---------------------------------------------- | ------------------------- |
| `Result<Instant, DateTimeError.DateTimeError>` | : The instant or an error |

### Instant.**(+)**

```grain
(+): (instant: Instant, duration: Duration.Duration) => Instant
```

Add a duration to an instant.

Parameters:

| param      | type                | description  |
| ---------- | ------------------- | ------------ |
| `instant`  | `Instant`           | The instant  |
| `duration` | `Duration.Duration` | The duration |

Returns:

| type      | description             |
| --------- | ----------------------- |
| `Instant` | : The resulting instant |

Throws:

`Arithmetic`

* When the duration is not time-only, or the sum overflows

### Instant.**(-)**

```grain
(-): (instant: Instant, duration: Duration.Duration) => Instant
```

Subtract a duration from an instant.

Parameters:

| param      | type                | description  |
| ---------- | ------------------- | ------------ |
| `instant`  | `Instant`           | The instant  |
| `duration` | `Duration.Duration` | The duration |

Returns:

| type      | description             |
| --------- | ----------------------- |
| `Instant` | : The resulting instant |

Throws:

`Arithmetic`

* When the duration is not time-only, or the sum overflows

### Instant.**(==)**

```grain
(==): (a: Instant, b: Instant) => Bool
```

Check if two instants are equal.

Parameters:

| param | type      | description        |
| ----- | --------- | ------------------ |
| `a`   | `Instant` | The first instant  |
| `b`   | `Instant` | The second instant |

Returns:

| type   | description                                       |
| ------ | ------------------------------------------------- |
| `Bool` | : True if the instants are equal, false otherwise |

### Instant.**(<)**

```grain
(<): (a: Instant, b: Instant) => Bool
```

Check if one instant is less than another.

Parameters:

| param | type      | description        |
| ----- | --------- | ------------------ |
| `a`   | `Instant` | The first instant  |
| `b`   | `Instant` | The second instant |

Returns:

| type   | description                                                          |
| ------ | -------------------------------------------------------------------- |
| `Bool` | : True if the first instant is less than the second, false otherwise |

### Instant.**(<=)**

```grain
(<=): (a: Instant, b: Instant) => Bool
```

Check if one instant is less than or equal to another.

Parameters:

| param | type      | description        |
| ----- | --------- | ------------------ |
| `a`   | `Instant` | The first instant  |
| `b`   | `Instant` | The second instant |

Returns:

| type   | description                                                                      |
| ------ | -------------------------------------------------------------------------------- |
| `Bool` | : True if the first instant is less than or equal to the second, false otherwise |

### Instant.**(>)**

```grain
(>): (a: Instant, b: Instant) => Bool
```

Check if one instant is greater than another.

Parameters:

| param | type      | description        |
| ----- | --------- | ------------------ |
| `a`   | `Instant` | The first instant  |
| `b`   | `Instant` | The second instant |

Returns:

| type   | description                                                             |
| ------ | ----------------------------------------------------------------------- |
| `Bool` | : True if the first instant is greater than the second, false otherwise |

### Instant.**(>=)**

```grain
(>=): (a: Instant, b: Instant) => Bool
```

Check if one instant is greater than or equal to another.

Parameters:

| param | type      | description        |
| ----- | --------- | ------------------ |
| `a`   | `Instant` | The first instant  |
| `b`   | `Instant` | The second instant |

Returns:

| type   | description                                                                         |
| ------ | ----------------------------------------------------------------------------------- |
| `Bool` | : True if the first instant is greater than or equal to the second, false otherwise |

