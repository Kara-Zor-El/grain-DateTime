---
title: Iso
---

ISO-8601 scanning and printing primitives.

This module reads digits, dates, times, offsets, and bracket annotations
out of a string to plain numbers to allow parsing and formatting of
dates, times, and datetimes.

## Types

Type declarations included in the Iso module.

### Iso.**ZoneAnn**

```grain
enum ZoneAnn {
  NoZone,
  FixedZone(Number),
  NamedZone(String),
}
```

The zone a string names, before it is looked up. `NamedZone` holds the
name as written.

### Iso.**ParsedOffset**

```grain
record ParsedOffset {
  isZ: Bool,
  minutes: Number,
  subminute: Bool,
  hasSeconds: Bool,
  nanos: Int64,
  at: Number,
}
```

## Values

Functions and constants included in the Iso module.

### Iso.**nanosPerSecond**

```grain
nanosPerSecond: Int64
```

### Iso.**nanosPerMinute**

```grain
nanosPerMinute: Int64
```

### Iso.**nanosPerHour**

```grain
nanosPerHour: Int64
```

### Iso.**nanosPerDay**

```grain
nanosPerDay: Int64
```

### Iso.**toNanos**

```grain
toNanos:
  (hour: Number, minute: Number, second: Number, nanosecond: Number) => Int64
```

### Iso.**padUnsigned**

```grain
padUnsigned: (n: Number, width: Number) => String
```

### Iso.**pad2**

```grain
pad2: (n: Number) => String
```

### Iso.**pad4**

```grain
pad4: (n: Number) => String
```

### Iso.**padNano**

```grain
padNano: (nanos: Number) => String
```

### Iso.**fractionDigits**

```grain
fractionDigits: (nanos: Number, digits: Number) => String
```

### Iso.**numericOffsetString**

```grain
numericOffsetString: (offsetMinutes: Number) => String
```

`±HH:MM`, including `+00:00`.

Parameters:

| param           | type     | description           |
| --------------- | -------- | --------------------- |
| `offsetMinutes` | `Number` | The offset in minutes |

Returns:

| type     | description               |
| -------- | ------------------------- |
| `String` | The numeric offset string |

### Iso.**offsetString**

```grain
offsetString: (offsetMinutes: Number) => String
```

`Z` for zero, otherwise `±HH:MM`.

Parameters:

| param           | type     | description           |
| --------------- | -------- | --------------------- |
| `offsetMinutes` | `Number` | The offset in minutes |

Returns:

| type     | description       |
| -------- | ----------------- |
| `String` | The offset string |

### Iso.**readDigits**

```grain
readDigits:
  (raw: String, i: Number, n: Number) =>
   Result<(Number, Number), DateTimeError.DateTimeError>
```

### Iso.**readDate**

```grain
readDate:
  (raw: String, chars: Array<Char>, len: Number, i: Number) =>
   Result<(Number, Number, Number, Number), DateTimeError.DateTimeError>
```

Read `YYYY-MM-DD` or `YYYYMMDD`, with an optional signed six-digit year.
Returns `(year, month, day, next)` without checking that the day exists.

### Iso.**isOffsetStart**

```grain
isOffsetStart: (chars: Array<Char>, len: Number, i: Number) => Bool
```

### Iso.**readTime**

```grain
readTime:
  (raw: String, chars: Array<Char>, len: Number, i: Number, basicOk: Bool) =>
   Result<(Number, Number, Number, Number, Number),
          DateTimeError.DateTimeError>
```

Read a time of day

Parameters:

| param     | type          | description                                 |
| --------- | ------------- | ------------------------------------------- |
| `raw`     | `String`      | The raw string to read from                 |
| `chars`   | `Array<Char>` | The characters to read from                 |
| `len`     | `Number`      | The length of the characters                |
| `i`       | `Number`      | The index to start reading from             |
| `basicOk` | `Bool`        | Whether to allow basic time format (HHMMSS) |

Returns:

| type                                                                            | description                                                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `Result<(Number, Number, Number, Number, Number), DateTimeError.DateTimeError>` | `Ok(hour, minute, second, nanosecond, next)` on success or `Err(err)` on error |

### Iso.**readOffset**

```grain
readOffset:
  (raw: String, chars: Array<Char>, len: Number, i: Number) =>
   Result<ParsedOffset, DateTimeError.DateTimeError>
```

Read `Z`, `z`, `±HH`, `±HHMM`, `±HH:MM`, `±HHMMSS`, or `±HH:MM:SS`.

Parameters:

| param   | type          | description                     |
| ------- | ------------- | ------------------------------- |
| `raw`   | `String`      | The raw string to read from     |
| `chars` | `Array<Char>` | The characters to read from     |
| `len`   | `Number`      | The length of the characters    |
| `i`     | `Number`      | The index to start reading from |

Returns:

| type                                                | description                                          |
| --------------------------------------------------- | ---------------------------------------------------- |
| `Result<ParsedOffset, DateTimeError.DateTimeError>` | `Ok(ParsedOffset)` on success or `Err(err)` on error |

### Iso.**isIsoCalendar**

```grain
isIsoCalendar: (inner: String) => Bool
```

### Iso.**readZoneAnnotation**

```grain
readZoneAnnotation:
  (raw: String, chars: Array<Char>, len: Number, at: Number) =>
   Result<(ZoneAnn, Number), DateTimeError.DateTimeError>
```

Read an optional zone annotation at `at`, then an optional ISO calendar
annotation.

Parameters:

| param   | type          | description                     |
| ------- | ------------- | ------------------------------- |
| `raw`   | `String`      | The raw string to read from     |
| `chars` | `Array<Char>` | The characters to read from     |
| `len`   | `Number`      | The length of the characters    |
| `at`    | `Number`      | The index to start reading from |

Returns:

| type                                                     | description                                                                                         |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `Result<(ZoneAnn, Number), DateTimeError.DateTimeError>` | `Ok(zone, next)` on success or `Err(err)` on error<br/>Returns `NoZone` when `at` is not a bracket. |

### Iso.**requireEnd**

```grain
requireEnd: (end: a, len: a) => Result<Void, DateTimeError.DateTimeError>
```

Require that the end index is the length of the string.

Parameters:

| param | type | description              |
| ----- | ---- | ------------------------ |
| `end` | `a`  | The end index            |
| `len` | `a`  | The length of the string |

Returns:

| type                                        | description                                  |
| ------------------------------------------- | -------------------------------------------- |
| `Result<Void, DateTimeError.DateTimeError>` | `Ok(void)` on success or `Err(err)` on error |

### Iso.**isDateTimeSeparator**

```grain
isDateTimeSeparator: (chars: Array<Char>, len: Number, i: Number) => Bool
```

### Iso.**readDateTime**

```grain
readDateTime:
  (raw: String, chars: Array<Char>, len: Number, separatorError: String) =>
   Result<(Number, Number, Number, Number, Number, Number, Number, Number),
          DateTimeError.DateTimeError>
```

Read a date, a datetime separator, and a time, from the start of `raw`.
The separator makes the basic time form unambiguous, so it is allowed.

Parameters:

| param            | type          | description                                               |
| ---------------- | ------------- | --------------------------------------------------------- |
| `raw`            | `String`      | The raw string to read from                               |
| `chars`          | `Array<Char>` | The characters to read from                               |
| `len`            | `Number`      | The length of the characters                              |
| `separatorError` | `String`      | The error message to return if the separator is not found |

Returns:

| type                                                                                                           | description                                                                                      |
| -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `Result<(Number, Number, Number, Number, Number, Number, Number, Number),
       DateTimeError.DateTimeError>` | `Ok(year, month, day, hour, minute, second, nanosecond, next)` on success or `Err(err)` on error |

