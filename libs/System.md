---
title: System
---

System clock access. 

NOTE: Please note that this is system dependant and relies on the WASI API.

## Values

Functions and constants included in the System module.

### System.**nowInstant**

```grain
nowInstant: () => Result<Instant.Instant, DateTimeError.DateTimeError>
```

The current monent in time.

Returns:

| type                                                   | description                                                                   |
| ------------------------------------------------------ | ----------------------------------------------------------------------------- |
| `Result<Instant.Instant, DateTimeError.DateTimeError>` | : The current moment in time or an error if the system clock is not available |

### System.**monotonicNow**

```grain
monotonicNow: () => Result<Duration.Duration, DateTimeError.DateTimeError>
```

Monotonic clock sample as a time-only duration (nanoseconds).

Returns:

| type                                                     | description                                                                   |
| -------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `Result<Duration.Duration, DateTimeError.DateTimeError>` | : The monotonic clock sample or an error if the system clock is not available |

