---
title: TzCodegen
---

Reads libs/tzdata/*, expands the data, and writes libs/generated/TzTable.gr and
the generated IANA enum block inside libs/TimeZone.gr

The table is one bytes literal.

Layout (little-endian), decoded by libs/TzDatabase.gr:
  u32 zoneCount
  u32 linkCount
  u32[zoneCount] zoneOffset
  u32[linkCount] linkOffset
  zone records, then link records
zone:
  u16 nameLen, name utf-8,
  u16 transitionCount,
  transition: i64 epochSeconds, i32 offsetSeconds, u8 isDst, u8 abbrevLen, abbrev
  u8 tailRuleCount
  if tailRuleCount > 0:
    i32 lastYear, i32 saveAtEndSeconds, i32 stdOffsetSeconds,
    u8 formatLen, format,
    rule: i32 fromYear, i32 toYear, u8 month, u8 onKind, u8 onDow, u8 onDay,
          i32 atSeconds, u8 atKind, i32 saveSeconds, u8 isDst,
          u8 letterLen, letter
link:
  u16 srcLen, src, u16 destLen, dest

Every zone and link in the pinned database is written to the table.

