---
title: Time
---

Time: a time of day with one-nanosecond resolution, no date and no zone.

TODO: More docs and examples
TODO: Once make and parse throw exceptions rather than returning errors,
update examples to use Time.make and Time.parse

## Types

Type declarations included in the Time module.

### Time.**Time**

```grain
record Time {
  hour: Number,
  minute: Number,
  second: Number,
  nanosecond: Number,
}
```

A time of day. Build one with `make` or `parse`.

## Values

Functions and constants included in the Time module.

### Time.**nanosPerSecond**

```grain
nanosPerSecond: Int64
```

### Time.**nanosPerMinute**

```grain
nanosPerMinute: Int64
```

### Time.**nanosPerHour**

```grain
nanosPerHour: Int64
```

### Time.**nanosPerDay**

```grain
nanosPerDay: Int64
```

### Time.**make**

```grain
make:
  (hour: Number, minute: Number, ?second: Number, ?nanosecond: Number,
   ?overflow: Date.Overflow) => Result<Time, DateTimeError.DateTimeError>
```

Check fields and build a time. `Reject` refuses a field out of range.
`Constrain` clamps it. Second 60 is out of range.

Parameters:

| param         | type            | description           |
| ------------- | --------------- | --------------------- |
| `hour`        | `Number`        | The hour              |
| `minute`      | `Number`        | The minute            |
| `?second`     | `Number`        | The second            |
| `?nanosecond` | `Number`        | The nanosecond        |
| `?overflow`   | `Date.Overflow` | The overflow strategy |

Returns:

| type                                        | description            |
| ------------------------------------------- | ---------------------- |
| `Result<Time, DateTimeError.DateTimeError>` | : The time or an error |

Examples:

```grain
make(12, 30, 0, 0) == Ok({ hour: 12, minute: 30, second: 0, nanosecond: 0 }: Time)
```

### Time.**floorDivRem**

```grain
floorDivRem: (x: Int64, d: Int64) => (Int64, Int64)
```

Divide an integer by another integer and return the quotient and remainder.

TODO: Once Number.divMod is available, use that instead.

Parameters:

| param | type    | description  |
| ----- | ------- | ------------ |
| `x`   | `Int64` | The dividend |
| `d`   | `Int64` | The divisor  |

Returns:

| type             | description                                     |
| ---------------- | ----------------------------------------------- |
| `(Int64, Int64)` | : A tuple containing the quotient and remainder |

Examples:

```grain
floorDivRem(10L, 3L) == (3L, 1L)
```

### Time.**toNanoOfDay**

```grain
toNanoOfDay: (time: Time) => Int64
```

Nanoseconds since midnight.

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `time` | `Time` | The time    |

Returns:

| type    | description                      |
| ------- | -------------------------------- |
| `Int64` | : The nanoseconds since midnight |

Examples:

```grain
toNanoOfDay({ hour: 12, minute: 30, second: 0, nanosecond: 0 }) == 45000000000L
```

### Time.**fromNanoOfDayUnchecked**

```grain
fromNanoOfDayUnchecked: (nanos: Int64) => Time
```

Time for a nanosecond count with no range check. The caller has already
reduced it into one day.

Parameters:

| param   | type    | description                    |
| ------- | ------- | ------------------------------ |
| `nanos` | `Int64` | The nanoseconds since midnight |

Returns:

| type   | description |
| ------ | ----------- |
| `Time` | : The time  |

Examples:

```grain
fromNanoOfDayUnchecked(45000000000L) == { hour: 12, minute: 30, second: 0, nanosecond: 0 }: Time
```

### Time.**fromNanoOfDay**

```grain
fromNanoOfDay: (nanos: Int64) => Result<Time, DateTimeError.DateTimeError>
```

Time for a nanosecond count in `0` up to, not including, one day.

Parameters:

| param   | type    | description                    |
| ------- | ------- | ------------------------------ |
| `nanos` | `Int64` | The nanoseconds since midnight |

Returns:

| type                                        | description            |
| ------------------------------------------- | ---------------------- |
| `Result<Time, DateTimeError.DateTimeError>` | : The time or an error |

Examples:

```grain
fromNanoOfDay(45000000000L) == Ok({ hour: 12, minute: 30, second: 0, nanosecond: 0 }: Time)
```

### Time.**toString**

```grain
toString: (time: Time) => String
```

Convert a time to a string.

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `time` | `Time` | The time    |

Returns:

| type     | description                             |
| -------- | --------------------------------------- |
| `String` | : The string representation of the time |

Examples:

```grain
toString({ hour: 12, minute: 30, second: 0, nanosecond: 0 }) == "12:30:00"
```

### Time.**parse**

```grain
parse: (text: String) => Result<Time, DateTimeError.DateTimeError>
```

Read a time: `09:30`, `09:30:00`, `09:30:00.5`, with a comma or a dot as
the decimal mark. A leading `T` allows the basic form `T093000`.

Parameters:

| param  | type     | description       |
| ------ | -------- | ----------------- |
| `text` | `String` | The text to parse |

Returns:

| type                                        | description            |
| ------------------------------------------- | ---------------------- |
| `Result<Time, DateTimeError.DateTimeError>` | : The time or an error |

Examples:

```grain
parse("09:30") == Ok({ hour: 9, minute: 30, second: 0, nanosecond: 0 }: Time)
```

```grain
parse("09:30:00") == Ok({ hour: 9, minute: 30, second: 0, nanosecond: 0 }: Time)
```

### Time.**difference**

```grain
difference: (a: Time, b: Time) => Time
```

Calculate the difference between two times.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Time` | The first time  |
| `b`   | `Time` | The second time |

Returns:

| type   | description                            |
| ------ | -------------------------------------- |
| `Time` | : The difference between the two times |

Examples:

```grain
difference({ hour: 12, minute: 30, second: 0, nanosecond: 0 }, { hour: 12, minute: 30, second: 0, nanosecond: 0 }) == { hour: 0, minute: 0, second: 0, nanosecond: 0 }
```

### Time.**compare**

```grain
compare: (a: Time, b: Time) => Number
```

Order by nanosecond of day: `-1`, `0`, or `1`.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Time` | The first time  |
| `b`   | `Time` | The second time |

Returns:

| type     | description             |
| -------- | ----------------------- |
| `Number` | : The comparison result |

Examples:

```grain
compare({ hour: 12, minute: 30, second: 0, nanosecond: 0 }, { hour: 12, minute: 30, second: 0, nanosecond: 0 }) == 0
```

### Time.**(==)**

```grain
(==): (a: Time, b: Time) => Bool
```

Check if two times are equal.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Time` | The first time  |
| `b`   | `Time` | The second time |

Returns:

| type   | description                                    |
| ------ | ---------------------------------------------- |
| `Bool` | : True if the times are equal, false otherwise |

Examples:

```grain
{ hour: 12, minute: 30, second: 0, nanosecond: 0 } == { hour: 12, minute: 30, second: 0, nanosecond: 0 } == true
```

### Time.**(<)**

```grain
(<): (a: Time, b: Time) => Bool
```

Check if one time is less than another.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Time` | The first time  |
| `b`   | `Time` | The second time |

Returns:

| type   | description                                                            |
| ------ | ---------------------------------------------------------------------- |
| `Bool` | : True if the first time is less than the second time, false otherwise |

Examples:

```grain
{ hour: 12, minute: 45, second: 0, nanosecond: 0 } < { hour: 12, minute: 30, second: 0, nanosecond: 0 } == false
```

### Time.**(<=)**

```grain
(<=): (a: Time, b: Time) => Bool
```

Check if one time is less than or equal to another.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Time` | The first time  |
| `b`   | `Time` | The second time |

Returns:

| type   | description                                                                        |
| ------ | ---------------------------------------------------------------------------------- |
| `Bool` | : True if the first time is less than or equal to the second time, false otherwise |

Examples:

```grain
{ hour: 12, minute: 30, second: 0, nanosecond: 0 } <= { hour: 12, minute: 30, second: 0, nanosecond: 0 } == true
```

### Time.**(>)**

```grain
(>): (a: Time, b: Time) => Bool
```

Check if one time is greater than another.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Time` | The first time  |
| `b`   | `Time` | The second time |

Returns:

| type   | description                                                               |
| ------ | ------------------------------------------------------------------------- |
| `Bool` | : True if the first time is greater than the second time, false otherwise |

Examples:

```grain
{ hour: 12, minute: 45, second: 0, nanosecond: 0 } > { hour: 12, minute: 30, second: 0, nanosecond: 0 } == true
```

### Time.**(>=)**

```grain
(>=): (a: Time, b: Time) => Bool
```

Check if one time is greater than or equal to another.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Time` | The first time  |
| `b`   | `Time` | The second time |

Returns:

| type   | description                                                                           |
| ------ | ------------------------------------------------------------------------------------- |
| `Bool` | : True if the first time is greater than or equal to the second time, false otherwise |

Examples:

```grain
{ hour: 12, minute: 30, second: 0, nanosecond: 0 } >= { hour: 12, minute: 30, second: 0, nanosecond: 0 } == true
```

