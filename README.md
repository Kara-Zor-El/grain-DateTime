# Grain DateTime

A Temporal-inspired date/time library for [Grain](https://grain-lang.org).

It is intended as an external library today, and as a concrete proposal for eventual Grain stdlib `DateTime` support.

While I have provided some documentation within the different functions, I would strongly encourage anyone contributing to read ISO-8601, https://www.iana.org/time-zones/theory, as well as just exploring other libraries and searching elsewhere for more information. Feel free to dm me to ask questions as well.

## TODOS:
- Add more docs, make sure docs are fully correct and expand on details
- Non Gregorian calendars (ex. Hebrew, Lunar, Islamic, etc)
- Consider adding non-default calendars (backzone, factory, zone1970.tab)
- finish more docs
- Instants being int64 nanoseconds can only store ~1677-2262
- Consider exceptions instead of results on make functions

## Features

| Component | Status |
|-----------|--------|
| `Instant` | Continuous Unix-epoch nanoseconds (`Int64`) |
| `Date` / `Time` | Gregorian calendar, overflow policies, ISO week-date |
| `DateTime` | One record: a date, a time, and an optional zone. A zoned value also carries its instant. DST disambiguation |
| `Duration` / `Period` | Temporal-style spans; ISO-8601 parse/format for durations |
| `TimeZone` | UTC, fixed offsets, and a nested `Iana` enum generated from the pinned tz data, with a lowercase value tree (`TimeZone.America.toronto`) |
| `Interval` | Half-open `[start, end)` over instants (`libs/Interval.gr`) |
| `LeapSeconds` | The leap seconds, generated from `leap-seconds.list`. `Instant` stays continuous |
| `System` | WASI realtime / monotonic clocks |

Non-Gregorian calendars are out of scope as of current.

## Quick start

```grain
from "./libs/DateTime.gr" include DateTime
from "./libs/TimeZone.gr" include TimeZone
```

```grain
match (DateTime.of(2024, 6, 15, 9, 30, zone=Some(TimeZone.America.toronto))) {
  Ok(dt) => print(DateTime.toString(dt)),
  // 2024-06-15T09:30:00-04:00[America/Toronto]
  Err(err) => print(err),
}
```

## Development

Requires [Grain](https://grain-lang.org) and [Task](https://taskfile.dev).

```bash
task clean            # Cleans the build artifacts
task codegen          # Generates all the codegen files
task codegen:temporal # Regenerate Temporal tests
task codegen:tz:      # Generate libs/generated/*.gr and the IANA enum block in libs/TimeZone.gr
task codegen:zdump:   # Regenerate zdump tests
task doc              # Documents grain files
task download         # Downloads IANA tzdb files into libs/tzdata
task format           # Format the task
task test             # Runs the test suites
task compile:release  # Compile the DateTime library for release
```