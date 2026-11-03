---
title: DateTime
---

A representation of a date and time.

TODO: More docs and examples

## Types

Type declarations included in the DateTime module.

### DateTime.**Disambiguation**

```grain
enum Disambiguation {
  Compatible,
  Earlier,
  Later,
  Reject,
}
```

Disambiguation for DST overlaps and gaps during conversions

### DateTime.**DateTime**

```grain
record DateTime {
  date: Date.Date,
  time: Time.Time,
  zone: Option<TimeZone.TimeZone>,
  instant: Option<Instant.Instant>,
}
```

A date and time, and optionally a timezone

`zone` and `instant` are both `None` or both `Some`. With a zone, the
fields are the wall time of `instant` in that timezone. Build values with
`make`, `of`, `parse`, `fromInstant` or `now`.

## Values

Functions and constants included in the DateTime module.

### DateTime.**fromInstant**

```grain
fromInstant:
  (instant: Instant.Instant, zone: TimeZone.TimeZone) =>
   Result<DateTime, DateTimeError.DateTimeError>
```

The local wall time of an instant in a zone. `UnsupportedZone` when the
zone's transition table does not cover the instant.

Parameters:

| param     | type                | description                        |
| --------- | ------------------- | ---------------------------------- |
| `instant` | `Instant.Instant`   | The instant to resolve             |
| `zone`    | `TimeZone.TimeZone` | The zone to resolve the instant in |

Returns:

| type                                            | description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error |

### DateTime.**make**

```grain
make:
  (date: Date.Date, time: Time.Time, ?zone: Option<TimeZone.TimeZone>,
   ?disambiguation: Disambiguation) =>
   Result<DateTime, DateTimeError.DateTimeError>
```

Build a date-time from a date, a time, and an optional zone. With no zone
the value is unzoned, has no instant, and `disambiguation` is ignored. With
a zone the wall time is resolved to one instant by `disambiguation`.

Parameters:

| param             | type                        | description                                       |
| ----------------- | --------------------------- | ------------------------------------------------- |
| `date`            | `Date.Date`                 | The date to build the date-time from              |
| `time`            | `Time.Time`                 | The time to build the date-time from              |
| `?zone`           | `Option<TimeZone.TimeZone>` | The optional zone to build the date-time in       |
| `?disambiguation` | `Disambiguation`            | The disambiguation to use when resolving the zone |

Returns:

| type                                            | description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error |

### DateTime.**of**

```grain
of:
  (year: Number, month: Number, day: Number, hour: Number, minute: Number,
   ?second: Number, ?nanosecond: Number, ?zone: Option<TimeZone.TimeZone>,
   ?overflow: Date.Overflow, ?disambiguation: Disambiguation) =>
   Result<DateTime, DateTimeError.DateTimeError>
```

`make` from raw fields. `overflow` applies to the date and time fields
`disambiguation` to the zone.

Parameters:

| param             | type                        | description                                       |
| ----------------- | --------------------------- | ------------------------------------------------- |
| `year`            | `Number`                    | The year to build the date-time from              |
| `month`           | `Number`                    | The month to build the date-time from             |
| `day`             | `Number`                    | The day to build the date-time from               |
| `hour`            | `Number`                    | The hour to build the date-time from              |
| `minute`          | `Number`                    | The minute to build the date-time from            |
| `?second`         | `Number`                    | The second to build the date-time from            |
| `?nanosecond`     | `Number`                    | The nanosecond to build the date-time from        |
| `?zone`           | `Option<TimeZone.TimeZone>` | The optional zone to build the date-time in       |
| `?overflow`       | `Date.Overflow`             | The overflow to use when building the date        |
| `?disambiguation` | `Disambiguation`            | The disambiguation to use when resolving the zone |

Returns:

| type                                            | description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error |

### DateTime.**now**

```grain
now:
  (zone: TimeZone.TimeZone) => Result<DateTime, DateTimeError.DateTimeError>
```

The current date and time in a zone, read from the WASI realtime clock.

Parameters:

| param  | type                | description                                  |
| ------ | ------------------- | -------------------------------------------- |
| `zone` | `TimeZone.TimeZone` | The zone to get the current date and time in |

Returns:

| type                                            | description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error |

### DateTime.**toDate**

```grain
toDate: (dt: DateTime) => Date.Date
```

Get the date of a date-time.

Parameters:

| param | type       | description                      |
| ----- | ---------- | -------------------------------- |
| `dt`  | `DateTime` | The date-time to get the date of |

Returns:

| type        | description |
| ----------- | ----------- |
| `Date.Date` | The date    |

### DateTime.**toTime**

```grain
toTime: (dt: DateTime) => Time.Time
```

Get the time of a date-time.

Parameters:

| param | type       | description                      |
| ----- | ---------- | -------------------------------- |
| `dt`  | `DateTime` | The date-time to get the time of |

Returns:

| type        | description |
| ----------- | ----------- |
| `Time.Time` | The time    |

### DateTime.**toInstant**

```grain
toInstant:
  (dt: DateTime) => Result<Instant.Instant, DateTimeError.DateTimeError>
```

The instant of a zoned value.

Parameters:

| param | type       | description                         |
| ----- | ---------- | ----------------------------------- |
| `dt`  | `DateTime` | The date-time to get the instant of |

Returns:

| type                                                   | description                                     |
| ------------------------------------------------------ | ----------------------------------------------- |
| `Result<Instant.Instant, DateTimeError.DateTimeError>` | `Ok(instant)` on success or `Err(err)` on error |

### DateTime.**offsetMinutes**

```grain
offsetMinutes: (dt: DateTime) => Option<Number>
```

Minutes east of UTC at the value's instant.

Parameters:

| param | type       | description                                |
| ----- | ---------- | ------------------------------------------ |
| `dt`  | `DateTime` | The date-time to get the offset minutes of |

Returns:

| type             | description                                                            |
| ---------------- | ---------------------------------------------------------------------- |
| `Option<Number>` | A Option<Number> of the offset minutes or `None` when there is no zone |

### DateTime.**abbreviation**

```grain
abbreviation: (dt: DateTime) => Option<String>
```

Display label from the tz data (`EST`, `EDT`).

Parameters:

| param | type       | description                              |
| ----- | ---------- | ---------------------------------------- |
| `dt`  | `DateTime` | The date-time to get the abbreviation of |

Returns:

| type             | description                                                          |
| ---------------- | -------------------------------------------------------------------- |
| `Option<String>` | A Option<String> of the abbreviation or `None` when there is no zone |

### DateTime.**withZoneSameInstant**

```grain
withZoneSameInstant:
  (dt: DateTime, zone: TimeZone.TimeZone) =>
   Result<DateTime, DateTimeError.DateTimeError>
```

Keep the instant and show it in another zone.

Parameters:

| param  | type                | description                          |
| ------ | ------------------- | ------------------------------------ |
| `dt`   | `DateTime`          | The date-time to keep the instant of |
| `zone` | `TimeZone.TimeZone` | The zone to show the instant in      |

Returns:

| type                                            | description                                                       |
| ----------------------------------------------- | ----------------------------------------------------------------- |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error<br/>has no zone. |

### DateTime.**withZone**

```grain
withZone:
  (dt: DateTime, zone: TimeZone.TimeZone, ?disambiguation: Disambiguation) =>
   Result<DateTime, DateTimeError.DateTimeError>
```

Keep the local fields and read them in a new zone, regardles of if the value
already had a zone.

Parameters:

| param             | type                | description                                       |
| ----------------- | ------------------- | ------------------------------------------------- |
| `dt`              | `DateTime`          | The date-time to keep the local fields of         |
| `zone`            | `TimeZone.TimeZone` | The zone to read the local fields in              |
| `?disambiguation` | `Disambiguation`    | The disambiguation to use when resolving the zone |

Returns:

| type                                            | description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error |

### DateTime.**withoutZone**

```grain
withoutZone: (dt: DateTime) => DateTime
```

Drop the zone and the instant, keeping the local fields.

Parameters:

| param | type       | description                                       |
| ----- | ---------- | ------------------------------------------------- |
| `dt`  | `DateTime` | The date-time to drop the zone and the instant of |

Returns:

| type       | description           |
| ---------- | --------------------- |
| `DateTime` | The unzoned date-time |

### DateTime.**addDuration**

```grain
addDuration:
  (dt: DateTime, duration: Duration.Duration) =>
   Result<DateTime, DateTimeError.DateTimeError>
```

Add a duration.
A zoned value with a time-only duration. Leap seconds are applied to the instant.

Parameters:

| param      | type                | description                          |
| ---------- | ------------------- | ------------------------------------ |
| `dt`       | `DateTime`          | The date-time to add the duration to |
| `duration` | `Duration.Duration` | The duration to add to the date-time |

Returns:

| type                                            | description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error |

### DateTime.**addPeriod**

```grain
addPeriod:
  (dt: DateTime, period: Period.Period, ?overflow: Date.Overflow,
   ?disambiguation: Disambiguation) =>
   Result<DateTime, DateTimeError.DateTimeError>
```

Add a calendar period

Parameters:

| param             | type             | description                                       |
| ----------------- | ---------------- | ------------------------------------------------- |
| `dt`              | `DateTime`       | The date-time to add the period to                |
| `period`          | `Period.Period`  | The period to add to the date-time                |
| `?overflow`       | `Date.Overflow`  | The overflow to use when adding the period        |
| `?disambiguation` | `Disambiguation` | The disambiguation to use when resolving the zone |

Returns:

| type                                            | description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error |

### DateTime.**startOfDay**

```grain
startOfDay:
  (dt: DateTime, ?disambiguation: Disambiguation) =>
   Result<DateTime, DateTimeError.DateTimeError>
```

Local midnight on the value's date. A zoned midnight is resolved with
`disambiguation`.

Parameters:

| param             | type             | description                                       |
| ----------------- | ---------------- | ------------------------------------------------- |
| `dt`              | `DateTime`       | The date-time to get the start of the day of      |
| `?disambiguation` | `Disambiguation` | The disambiguation to use when resolving the zone |

Returns:

| type                                            | description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error |

### DateTime.**compare**

```grain
compare: (a: DateTime, b: DateTime) => Number
```

A comparison of two date-times. Two unzoned values order by date then time. Two zoned values
order by instant, then by zone. An unzoned value orders before any zoned value.

Parameters:

| param | type       | description                     |
| ----- | ---------- | ------------------------------- |
| `a`   | `DateTime` | The first date-time to compare  |
| `b`   | `DateTime` | The second date-time to compare |

Returns:

| type     | description                                                                         |
| -------- | ----------------------------------------------------------------------------------- |
| `Number` | `-1` if `a` is before `b`, `0` if `a` is equal to `b`, and `1` if `a` is after `b`. |

### DateTime.**toString**

```grain
toString: (dt: DateTime) => String
```

ISO string

Parameters:

| param | type       | description                          |
| ----- | ---------- | ------------------------------------ |
| `dt`  | `DateTime` | The date-time to convert to a string |

Returns:

| type     | description    |
| -------- | -------------- |
| `String` | The ISO string |

### DateTime.**format**

```grain
format:
  (dt: DateTime, pattern: String) =>
   Result<String, DateTimeError.DateTimeError>
```

Pattern formatting for display date-times.

This is the pattern language for formatting dates and times.
language:
- For year: `YYYY` will print out the full year, `YY` will print out the last two digits.
- For month: `MM` will print out the month number
- For day: `DD` will print out the day number
- For hour: `HH` will print out the hour number
- For minute: `mm` will print out the minute number
- For second: `ss` will print out the second number
- For fractional second, it can be printed up to 9 digits after the decimal point
  by using the corresponding number of `S` characters for the digits
- For text in single quotes, it will be printed out literally
- If you use `''` inside quotes, it will print out the single quote character

NOTE: This is just a preliminary version. We should refer to other languages
to see how they do parsing and at minimum add support for named month and days.
NOTE: Take a look at https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table for how it should probably be done.

Parameters:

| param     | type       | description                           |
| --------- | ---------- | ------------------------------------- |
| `dt`      | `DateTime` | The date-time to format               |
| `pattern` | `String`   | The pattern to format the fields into |

Returns:

| type                                          | description                                    |
| --------------------------------------------- | ---------------------------------------------- |
| `Result<String, DateTimeError.DateTimeError>` | `Ok(string)` on success or `Err(err)` on error |

Examples:

```grain
Pattern.format({ date: { year: 2026, month: 12, day: 8 }, time: { hour: 12, minute: 0, second: 0, nanosecond: 0}}, "YYYY-MM-DD HH:mm:ss") == "2026-12-08 12:00:00"
```

```grain
Pattern.format({ date: { year: 2026, month: 12, day: 8 }, time: { hour: 12, minute: 0, second: 0, nanosecond: 0}}, "YYYY-MM-DD HH:mm:ss.SSS") == "2026-12-08 12:00:00.000"
```

```grain
Pattern.format({ date: { year: 2026, month: 12, day: 8 }, time: { hour: 12, minute: 0, second: 0, nanosecond: 0}}, "YYYY-MM-DD HH:mm:ss.SSSSSSSSS") == "2026-12-08 12:00:00.000000000"
```

### DateTime.**parse**

```grain
parse: (text: String) => Result<DateTime, DateTimeError.DateTimeError>
```

Read a date-time, and optionally a zone from the string.

Examples:
| Input | `zone` |
| --- | --- |
| `2024-06-15T09:30:00` | `None` |
| `2024-06-15T09:30:00Z` | `Some(Utc)` |
| `2024-06-15T09:30:00-04:00` | `Some(FixedOffset(-240))` |
| `2024-06-15T09:30:00-04:00[America/Toronto]` | that IANA zone |
| `2024-06-15T13:30:00Z[America/Toronto]` | that zone, projected from UTC |

Parameters:

| param  | type     | description         |
| ------ | -------- | ------------------- |
| `text` | `String` | The string to parse |

Returns:

| type                                            | description                                      |
| ----------------------------------------------- | ------------------------------------------------ |
| `Result<DateTime, DateTimeError.DateTimeError>` | `Ok(dateTime)` on success or `Err(err)` on error |

### DateTime.**(==)**

```grain
(==): (a: DateTime, b: DateTime) => Bool
```

### DateTime.**(<)**

```grain
(<): (a: DateTime, b: DateTime) => Bool
```

### DateTime.**(<=)**

```grain
(<=): (a: DateTime, b: DateTime) => Bool
```

### DateTime.**(>)**

```grain
(>): (a: DateTime, b: DateTime) => Bool
```

### DateTime.**(>=)**

```grain
(>=): (a: DateTime, b: DateTime) => Bool
```

