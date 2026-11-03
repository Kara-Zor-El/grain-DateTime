---
title: LeapCodegen
---

Read libs/tzdata/leap-seconds.list and write libs/generated/LeapTable.gr.

`leap-seconds.list` is the IERS/NIST file the tz project ships at each
release tag. A data row is `<NTP seconds> <TAI-UTC> # <date>`. The NTP
seconds are the instant the new TAI-UTC value takes effect, which is
00:00:00 UTC on the day after the leap second. The first row (10 seconds at
1 January 1972) is the starting offset, not an event. Each later row
becomes `(year, month, day, delta)` where the date is the UTC day that ends
in the leap second and `delta` is the change in TAI-UTC: `+1` for an
inserted `23:59:60`, `-1` for a skipped `23:59:59`.

