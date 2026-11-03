#!/usr/bin/env node
/**
 * Generate test/Temporal.test.gr from Node's built-in Temporal.
 *
 * Requires Node 24+ (Temporal unflagged) or Node 22 with --experimental-temporal.
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

if (typeof Temporal === "undefined") {
  console.error(
    "Temporal is not available. Use Node 24+ or Node 22 with --experimental-temporal.",
  );
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(root, "test", "Temporal.test.gr");
const lines = [];
const counts = {};

const bump = (name) => {
  counts[name] = (counts[name] || 0) + 1;
};

const i64 = (value) => {
  const text = value.toString();
  return text.startsWith("-") ? `-${text.slice(1)}L` : `${text}L`;
};

const offsetMinutesOf = (zdt) => {
  const ns = zdt.offsetNanoseconds;
  if (typeof ns === "bigint") return Number(ns / 60_000_000_000n);
  return ns / 60_000_000_000;
};

const gstr = (value) =>
  `"${String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

const overflowToken = (overflow) =>
  overflow === "constrain" ? "Date.Constrain" : "Date.Reject";

const disambiguationToken = {
  compatible: "DateTime.Compatible",
  earlier: "DateTime.Earlier",
  later: "DateTime.Later",
  reject: "DateTime.Reject",
};

const emit = (name, args) => {
  bump(name);
  lines.push(`${name}(${args.join(", ")})`);
};

const tryDate = (year, month, day, overflow) => {
  try {
    const date = Temporal.PlainDate.from(
      { year, month, day },
      { overflow },
    );
    return {
      ok: true,
      year: date.year,
      month: date.month,
      day: date.day,
      iso: date.toString(),
    };
  } catch {
    return { ok: false, year: 0, month: 0, day: 0, iso: "" };
  }
};

const dateGrid = () => {
  const years = [0, 1, 4, 100, 400, 1900, 1970, 1999, 2000, 2023, 2024, 9999, -1, -400];
  const months = [1, 2, 4, 11, 12, 13];
  const days = [1, 28, 29, 30, 31, 32];
  for (const overflow of ["reject", "constrain"]) {
    for (const year of years) {
      for (const month of months) {
        for (const day of days) {
          const got = tryDate(year, month, day, overflow);
          emit("checkDate", [
            year,
            month,
            day,
            overflowToken(overflow),
            got.ok,
            got.year,
            got.month,
            got.day,
            gstr(got.iso),
          ]);
        }
      }
    }
  }
};

const calendarSamples = () => {
  const dates = [
    "1970-01-01",
    "1969-12-31",
    "2000-01-01",
    "2000-02-29",
    "1900-03-01",
    "2020-12-31",
    "2021-01-01",
    "2024-02-29",
    "2024-06-15",
    "2024-12-30",
    "2024-12-31",
    "2025-01-01",
    "2026-01-01",
    "2026-11-01",
    "0001-01-01",
    "0004-02-29",
    "0400-02-29",
    "9999-12-31",
    "1970-01-02",
  ];
  for (let year = 2015; year <= 2032; year += 1) {
    dates.push(`${year}-01-01`, `${year}-12-31`);
  }
  const seen = new Set();
  for (const iso of dates) {
    if (seen.has(iso)) continue;
    seen.add(iso);
    const date = Temporal.PlainDate.from(iso);
    const epoch = date.since(Temporal.PlainDate.from("1970-01-01"), {
      largestUnit: "day",
    }).days;
    emit("checkCalendar", [
      date.year,
      date.month,
      date.day,
      date.yearOfWeek,
      date.weekOfYear,
      date.dayOfWeek,
      date.dayOfYear,
      epoch,
    ]);
  }

  for (let year = 2015; year <= 2032; year += 1) {
    const dec28 = Temporal.PlainDate.from({ year, month: 12, day: 28 });
    const has53 = dec28.weekOfYear === 53;
    let got = null;
    if (has53) {
      const monday = dec28.subtract({ days: dec28.dayOfWeek - 1 });
      got = { ok: true, year: monday.year, month: monday.month, day: monday.day };
    }
    emit("checkIsoWeek", [
      year,
      53,
      1,
      has53,
      got ? got.year : 0,
      got ? got.month : 0,
      got ? got.day : 0,
    ]);
  }
  for (const [year, week, day] of [
    [2024, 0, 1],
    [2024, 54, 1],
    [2024, 1, 0],
    [2024, 1, 8],
  ]) {
    emit("checkIsoWeek", [year, week, day, "false", 0, 0, 0]);
  }
};

const dateParseSamples = () => {
  const samples = [
    "2020-01-02",
    "20200102",
    "+002020-01-02",
    "+0020200102",
    "-000001-01-01",
    "-0000010101",
    "0000-01-01",
    "+000000-01-01",
    "-000000-01-01",
    "+2020-01-02",
    "2020-1-02",
    "2020-01-2",
    "2024-W24-6",
    "2020-061",
    "2019-02-29",
    "2020-02-29",
    "+010000-01-01",
    "+000001-02-03",
  ];
  for (const raw of samples) {
    try {
      const date = Temporal.PlainDate.from(raw);
      emit("checkDateParse", [
        gstr(raw),
        "true",
        date.year,
        date.month,
        date.day,
      ]);
    } catch {
      emit("checkDateParse", [gstr(raw), "false", 0, 0, 0]);
    }
  }
};

const timeSamples = () => {
  const samples = [
    { hour: 0, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 },
    { hour: 23, minute: 59, second: 59, millisecond: 999, microsecond: 999, nanosecond: 999 },
    { hour: 12, minute: 30, second: 1, millisecond: 0, microsecond: 0, nanosecond: 1 },
    { hour: 24, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 },
    { hour: -1, minute: 0, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 },
    { hour: 12, minute: 60, second: 0, millisecond: 0, microsecond: 0, nanosecond: 0 },
    { hour: 12, minute: 0, second: 60, millisecond: 0, microsecond: 0, nanosecond: 0 },
    { hour: 12, minute: 0, second: 0, millisecond: 1000, microsecond: 0, nanosecond: 0 },
  ];
  for (const sample of samples) {
    const grainNanos =
      sample.millisecond * 1_000_000 + sample.microsecond * 1_000 + sample.nanosecond;
    try {
      const time = Temporal.PlainTime.from(sample, { overflow: "reject" });
      const nanos =
        time.millisecond * 1_000_000 +
        time.microsecond * 1_000 +
        time.nanosecond;
      emit("checkTime", [
        sample.hour,
        sample.minute,
        sample.second,
        grainNanos,
        "true",
        time.hour,
        time.minute,
        time.second,
        nanos,
      ]);
    } catch {
      emit("checkTime", [
        sample.hour,
        sample.minute,
        sample.second,
        grainNanos,
        "false",
        0,
        0,
        0,
        0,
      ]);
    }
  }

  // Basic HHMMSS is rejected for a bare time (ambiguous with MonthDay)
  // unless a T prefix is present. Out-of-range seconds are clamped.
  const strings = [
    "00:00",
    "00:00:00",
    "23:59:59",
    "12:30:01.1",
    "12:30:01.123456789",
    "01:02:03.5",
    "12:30:01,5",
    "00:00:00,000000001",
    "T12:30:00",
    "t03:04",
    "T030405",
    "T030405.5",
    "03",
    "03:04:60",
    "03:04:60.5",
    "03:04:61",
    "0304",
    "12:30.5",
    "24:00:00",
    "12:60:00",
    "12:00:00.1234567899",
    "1:02:03",
  ];
  for (const raw of strings) {
    try {
      const time = Temporal.PlainTime.from(raw);
      const nanos =
        time.millisecond * 1_000_000 +
        time.microsecond * 1_000 +
        time.nanosecond;
      emit("checkTimeParse", [
        gstr(raw),
        "true",
        time.hour,
        time.minute,
        time.second,
        nanos,
      ]);
    } catch {
      emit("checkTimeParse", [gstr(raw), "false", 0, 0, 0, 0]);
    }
  }
};

// Strings without an offset, Z, or annotation
const dateTimeStrings = () => {
  const samples = [
    "2020-01-02T03:04:05",
    "2020-01-02t03:04:05",
    "2020-01-02 03:04:05",
    "2020-01-02 03:04",
    "20200102T030405",
    "20200102t030405",
    "2020-01-02T030405",
    "20200102T03:04:05",
    "2020-01-02T03:04:05,5",
    "20200102T030405,5",
    "2020-01-02T03",
    "2020-01-02T03:04:60",
    "+002020-01-02T03:04",
    "+0020200102T030405",
    "-000001-12-31T23:00",
    "2020-02-29T00:00:00",
    "1970-01-01T00:00:00.000000001",
    "2024-06-15T23:59:59.5",
    "2019-02-29T00:00:00",
    "2020-13-01T00:00:00",
    "2020-01-02T24:00:00",
  ];
  for (const raw of samples) {
    try {
      const dt = Temporal.PlainDateTime.from(raw);
      const nanos =
        dt.millisecond * 1_000_000 + dt.microsecond * 1_000 + dt.nanosecond;
      emit("checkDateTimeParse", [
        gstr(raw),
        "true",
        dt.year,
        dt.month,
        dt.day,
        dt.hour,
        dt.minute,
        dt.second,
        nanos,
      ]);
    } catch {
      emit("checkDateTimeParse", [gstr(raw), "false", 0, 0, 0, 0, 0, 0, 0]);
    }
  }
};

const durationSamples = () => {
  const samples = [
    "PT0S",
    "P0D",
    "P0Y",
    "PT1H30M",
    "PT1.5S",
    "PT1.50S",
    "PT0.000000001S",
    "PT1.123456789S",
    "-PT1H",
    "-PT1.5S",
    "P1Y",
    "P1M",
    "P1W",
    "P1D",
    "P1Y2M3W4DT5H6M7.89S",
    "-P1Y2M",
    "P1DT2H",
    "PT1.5H",
    "PT1.5M",
    "PT1,5S",
    "+PT1H",
    "+pt1.5h",
    "P1WT1H",
    "p1wt1h",
    "pt1h",
    "PT1.25H",
    "PT0.5H",
    "-PT1.5H",
    "+P1D",
    "PT1H1.5M",
    "P1DT1.5H",
    "PT1.000H",
    "PT1.123456789H",
    "PT1,25H",
    "P1.5D",
    "P1.5Y",
    "P1.5W",
    "PT1.5H30M",
    "PT.5H",
    "",
    "P",
    "PT",
    "P1",
    "1Y",
    "PT1S2H",
    "P1S",
    "PT1.1234567899S",
  ];
  for (const raw of samples) {
    try {
      const dur = Temporal.Duration.from(raw);
      const sub =
        dur.seconds * 1_000_000_000 +
        dur.milliseconds * 1_000_000 +
        dur.microseconds * 1_000 +
        dur.nanoseconds;
      emit("checkDuration", [
        gstr(raw),
        "true",
        gstr(dur.toString()),
        dur.years,
        dur.months,
        dur.weeks,
        dur.days,
        dur.hours,
        dur.minutes,
        sub,
      ]);
    } catch {
      emit("checkDuration", [gstr(raw), "false", gstr(""), 0, 0, 0, 0, 0, 0, 0]);
    }
  }
};

const addSamples = () => {
  const dates = [
    [2024, 1, 31],
    [2024, 3, 31],
    [2023, 3, 31],
    [2024, 2, 29],
    [1900, 2, 28],
    [2020, 2, 29],
    [1970, 1, 1],
    [2024, 12, 31],
    [1, 1, 1],
    [2000, 1, 31],
    [2024, 1, 1],
  ];
  const durations = [
    [1, 0, 0, 0],
    [-1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, -1, 0, 0],
    [0, 12, 0, 0],
    [0, -13, 0, 0],
    [1, 1, 0, 0],
    [-1, -1, 0, 0],
    [0, 0, 1, 0],
    [0, 0, -1, 0],
    [0, 0, 0, 1],
    [0, 0, 0, -1],
    [0, 1, 1, 1],
    [0, -1, -1, -1],
    [0, 0, 0, 40],
    [0, 0, 0, -400],
  ];
  for (const overflow of ["constrain", "reject"]) {
    for (const [year, month, day] of dates) {
      for (const [years, months, weeks, days] of durations) {
        let got;
        try {
          const date = Temporal.PlainDate.from({ year, month, day });
          const next = date.add(
            { years, months, weeks, days },
            { overflow },
          );
          got = {
            ok: true,
            year: next.year,
            month: next.month,
            day: next.day,
          };
        } catch {
          if (overflow === "constrain") continue;
          got = { ok: false, year: 0, month: 0, day: 0 };
        }
        emit("checkDateAdd", [
          year,
          month,
          day,
          years,
          months,
          weeks,
          days,
          overflowToken(overflow),
          got.ok,
          got.year,
          got.month,
          got.day,
        ]);
      }
    }
  }

  const dateTimes = [
    {
      start: "2024-01-31T23:30:00",
      dur: { months: 1, hours: 2 },
    },
    {
      start: "2024-03-01T00:30:00",
      dur: { months: -1, hours: -2 },
    },
    {
      start: "2024-01-31T12:00:00",
      dur: { months: 1, hours: 12 },
    },
    {
      start: "2024-06-15T00:00:00",
      dur: { hours: 25 },
    },
    {
      start: "2024-06-15T01:00:00",
      dur: { hours: -2 },
    },
    {
      start: "2020-02-29T12:00:00",
      dur: { years: 1 },
    },
    {
      start: "2024-12-31T23:59:59",
      dur: { seconds: 1 },
    },
    {
      start: "1970-01-01T00:00:00.5",
      dur: { milliseconds: 500 },
    },
  ];
  for (const { start, dur } of dateTimes) {
    for (const overflow of ["constrain", "reject"]) {
      const dt = Temporal.PlainDateTime.from(start);
      let got;
      try {
        const next = dt.add(dur, { overflow });
        const nanos =
          next.millisecond * 1_000_000 +
          next.microsecond * 1_000 +
          next.nanosecond;
        got = {
          ok: true,
          year: next.year,
          month: next.month,
          day: next.day,
          hour: next.hour,
          minute: next.minute,
          second: next.second,
          nanos,
        };
      } catch {
        if (overflow === "constrain") continue;
        got = {
          ok: false,
          year: 0,
          month: 0,
          day: 0,
          hour: 0,
          minute: 0,
          second: 0,
          nanos: 0,
        };
      }
      const fields = {
        years: 0,
        months: 0,
        weeks: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        milliseconds: 0,
        nanoseconds: 0,
        ...dur,
      };
      emit("checkDateTimeAdd", [
        dt.year,
        dt.month,
        dt.day,
        dt.hour,
        dt.minute,
        dt.second,
        dt.millisecond * 1_000_000 + dt.microsecond * 1_000 + dt.nanosecond,
        fields.years,
        fields.months,
        fields.weeks,
        fields.days,
        fields.hours,
        fields.minutes,
        fields.seconds,
        fields.milliseconds * 1_000_000 + (fields.nanoseconds || 0),
        overflowToken(overflow),
        got.ok,
        got.year,
        got.month,
        got.day,
        got.hour,
        got.minute,
        got.second,
        got.nanos,
      ]);
    }
  }
};

const compareSamples = () => {
  const pairs = [
    ["2020-01-01", "2020-01-01"],
    ["2020-01-01", "2020-01-02"],
    ["2020-01-02", "2020-01-01"],
    ["2020-02-29", "2021-02-28"],
    ["1970-01-01", "1969-12-31"],
  ];
  for (const [a, b] of pairs) {
    emit("checkCompareDate", [
      ...a.split("-").map(Number),
      ...b.split("-").map(Number),
      Temporal.PlainDate.compare(a, b),
    ]);
  }
  const times = [
    ["01:00:00", "01:00:00"],
    ["01:00:00", "01:00:00.000000001"],
    ["23:00:00", "01:00:00"],
  ];
  for (const [a, b] of times) {
    const ta = Temporal.PlainTime.from(a);
    const tb = Temporal.PlainTime.from(b);
    const nanos = (time) =>
      time.millisecond * 1_000_000 + time.microsecond * 1_000 + time.nanosecond;
    emit("checkCompareTime", [
      ta.hour,
      ta.minute,
      ta.second,
      nanos(ta),
      tb.hour,
      tb.minute,
      tb.second,
      nanos(tb),
      Temporal.PlainTime.compare(a, b),
    ]);
  }
};

const instantSamples = () => {
  const strings = [
    "1970-01-01T00:00:00Z",
    "1970-01-01T00:00:00.1Z",
    "1970-01-01T00:00:00.123456789Z",
    "1969-12-31T23:59:59Z",
    "1969-12-31T12:00:00.5-05:00",
    "1970-01-01T00:00:00+05:30",
    "1970-01-01T00:00:00-05:00",
    "2024-06-01T12:00:00+00:00",
    "2024-06-01T12:00:00+05:45",
    "1970-01-01T00:00:00",
    "1970-01-01T00:00:00+5:00",
    "1970-01-01T00:00:00z",
    "1970-01-01t00:00:00Z",
    "1970-01-01 00:00:00Z",
    "1970-01-01T00:00:00+00",
    "1970-01-01T00:00:00+0000",
    "1970-01-01T00:00:00-05",
    "1970-01-01T00:00:00-0500",
    "1970-01-01T00:00:00-00:00",
    "19700101T000000Z",
    "1970-01-01T00:00:00+05:30:00",
    "1970-01-01T00:00:00+05:30:01",
    "1970-01-01T00:00:00+05:30:01.5",
    "1970-01-01T00:00:00+053001",
    "1970-01-01T00:00:00+24:00",
    "1970-01-01T00:00:00Z[NotAZone]",
    "2024-06-01T12:00:00-04:00[America/New_York]",
    "2024-06-01T12:00:00-05:00[America/New_York]",
    "2024-06-01T12:00:00[America/New_York]",
  ];
  for (const raw of strings) {
    try {
      const instant = Temporal.Instant.from(raw);
      emit("checkInstantParse", [gstr(raw), "true", i64(instant.epochNanoseconds)]);
    } catch {
      emit("checkInstantParse", [gstr(raw), "false", "0L"]);
    }
  }

  const zoned = [
    "2024-06-01T12:00:00+02:00",
    "2024-01-01T00:00:00-05:00",
    "1970-01-01T00:00:00Z",
    "1970-01-01T05:30:00+05:30",
    "2020-02-29T23:30:00-09:30",
  ];
  for (const raw of zoned) {
    const match = raw.match(/^(.+?)(Z|[+-]\d{2}:\d{2})$/);
    const instant = Temporal.Instant.from(raw);
    const offset = match[2] === "Z" ? "+00:00" : match[2];
    const zdt = instant.toZonedDateTimeISO(offset);
    const nanos =
      zdt.millisecond * 1_000_000 + zdt.microsecond * 1_000 + zdt.nanosecond;
    emit("checkZonedParse", [
      gstr(raw),
      i64(zdt.epochNanoseconds),
      zdt.year,
      zdt.month,
      zdt.day,
      zdt.hour,
      zdt.minute,
      zdt.second,
      nanos,
      offsetMinutesOf(zdt),
    ]);
  }

  const adds = [
    ["1970-01-01T00:00:00Z", "PT1H"],
    ["1970-01-01T00:00:00Z", "PT1.5S"],
    ["1970-01-01T00:00:00Z", "-PT1H"],
    ["1969-12-31T23:00:00Z", "PT2H"],
    ["2024-06-01T12:00:00Z", "PT36H"],
    ["1970-01-01T00:00:00Z", "P1D"],
  ];
  for (const [raw, dur] of adds) {
    const instant = Temporal.Instant.from(raw);
    const parsed = Temporal.Duration.from(dur);
    let ok = true;
    let expected = 0n;
    try {
      expected = instant.add(parsed).epochNanoseconds;
    } catch {
      ok = false;
    }
    emit("checkInstantAdd", [
      i64(instant.epochNanoseconds),
      parsed.days,
      parsed.hours,
      parsed.minutes,
      parsed.seconds,
      parsed.milliseconds * 1_000_000 + parsed.microseconds * 1_000 + parsed.nanoseconds,
      ok,
      ok ? i64(expected) : "0L",
    ]);
  }

  const untils = [
    ["1970-01-01T00:00:00Z", "1970-01-02T01:30:00.5Z"],
    ["1970-01-01T00:00:00Z", "1970-01-01T00:00:00Z"],
    ["1970-01-02T00:00:00Z", "1970-01-01T00:00:00Z"],
    ["2024-06-01T00:00:00Z", "2024-06-01T00:00:00.000000001Z"],
  ];
  for (const [a, b] of untils) {
    const ia = Temporal.Instant.from(a);
    const ib = Temporal.Instant.from(b);
    const dur = ia.until(ib, { largestUnit: "hour" });
    emit("checkInstantUntil", [
      i64(ia.epochNanoseconds),
      i64(ib.epochNanoseconds),
      gstr(dur.toString()),
    ]);
  }
};

const zoneSamples = () => {
  const zones = [
    ["America/New_York", 2023, 2027],
    ["Europe/London", 2023, 2027],
    ["Australia/Lord_Howe", 2023, 2027],
    ["America/St_Johns", 2024, 2026],
    ["Pacific/Chatham", 2024, 2026],
  ];
  const clock = [
    [0, 0],
    [1, 0],
    [1, 30],
    [2, 0],
    [2, 15],
    [2, 30],
    [3, 0],
    [12, 0],
  ];
  const modes = ["compatible", "earlier", "later", "reject"];

  const transitionsOf = (zone, startYear, endYear) => {
    const end = Temporal.ZonedDateTime.from(
      `${endYear}-01-01T00:00:00[${zone}]`,
    );
    let cursor = Temporal.ZonedDateTime.from(
      `${startYear}-01-01T00:00:00[${zone}]`,
    );
    const found = [];
    for (let i = 0; i < 80; i += 1) {
      let next;
      try {
        next = cursor.getTimeZoneTransition("next");
      } catch {
        break;
      }
      if (!next || Temporal.ZonedDateTime.compare(next, end) >= 0) break;
      found.push(next);
      cursor = next;
    }
    return found;
  };

  const seenLocal = new Set();
  for (const [zone, startYear, endYear] of zones) {
    for (const transition of transitionsOf(zone, startYear, endYear)) {
      emit("checkFromInstant", [
        gstr(zone),
        i64(transition.epochNanoseconds),
        transition.year,
        transition.month,
        transition.day,
        transition.hour,
        transition.minute,
        transition.second,
        offsetMinutesOf(transition),
      ]);
      const justBefore = transition.subtract({ seconds: 1 });
      emit("checkFromInstant", [
        gstr(zone),
        i64(justBefore.epochNanoseconds),
        justBefore.year,
        justBefore.month,
        justBefore.day,
        justBefore.hour,
        justBefore.minute,
        justBefore.second,
        offsetMinutesOf(justBefore),
      ]);

      for (const [hour, minute] of clock) {
        const key = `${zone}|${transition.year}-${transition.month}-${transition.day}|${hour}:${minute}`;
        if (seenLocal.has(key)) continue;
        seenLocal.add(key);
        for (const mode of modes) {
          const local = `${String(transition.year).padStart(4, "0")}-${String(transition.month).padStart(2, "0")}-${String(transition.day).padStart(2, "0")}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`;
          try {
            const zdt = Temporal.ZonedDateTime.from(`${local}[${zone}]`, {
              disambiguation: mode,
            });
            emit("checkZone", [
              gstr(zone),
              transition.year,
              transition.month,
              transition.day,
              hour,
              minute,
              disambiguationToken[mode],
              "true",
              i64(zdt.epochNanoseconds),
              zdt.year,
              zdt.month,
              zdt.day,
              zdt.hour,
              zdt.minute,
              zdt.second,
            ]);
          } catch {
            emit("checkZone", [
              gstr(zone),
              transition.year,
              transition.month,
              transition.day,
              hour,
              minute,
              disambiguationToken[mode],
              "false",
              "0L",
              0,
              0,
              0,
              0,
              0,
              0,
            ]);
          }
        }
      }
    }
  }

  for (const [hour, minute] of [
    [0, 0],
    [12, 0],
    [23, 30],
  ]) {
    for (const mode of modes) {
      const local = `2024-06-01T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`;
      try {
        const zdt = Temporal.ZonedDateTime.from(
          `${local}[Asia/Kolkata]`,
          { disambiguation: mode },
        );
        emit("checkZone", [
          gstr("Asia/Kolkata"),
          2024,
          6,
          1,
          hour,
          minute,
          disambiguationToken[mode],
          "true",
          i64(zdt.epochNanoseconds),
          zdt.year,
          zdt.month,
          zdt.day,
          zdt.hour,
          zdt.minute,
          zdt.second,
        ]);
      } catch {
        emit("checkZone", [
          gstr("Asia/Kolkata"),
          2024,
          6,
          1,
          hour,
          minute,
          disambiguationToken[mode],
          "false",
          "0L",
          0,
          0,
          0,
          0,
          0,
          0,
        ]);
      }
    }
  }
};

const fixedSamples = () => {
  const offsets = [-720, -300, -270, 0, 330, 345, 540, 765, 840];
  const locals = [
    [1970, 1, 1, 0, 0, 0],
    [2024, 6, 1, 12, 30, 0],
    [1969, 12, 31, 23, 0, 0],
    [2020, 2, 29, 0, 0, 1],
  ];
  for (const offset of offsets) {
    for (const [year, month, day, hour, minute, second] of locals) {
      const sign = offset < 0 ? "-" : "+";
      const abs = Math.abs(offset);
      const hh = String(Math.floor(abs / 60)).padStart(2, "0");
      const mm = String(abs % 60).padStart(2, "0");
      const local = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
      const offsetText = `${sign}${hh}:${mm}`;
      const zdt = Temporal.Instant.from(`${local}${offsetText}`).toZonedDateTimeISO(
        offsetText,
      );
      emit("checkFixed", [
        offset,
        year,
        month,
        day,
        hour,
        minute,
        second,
        i64(zdt.epochNanoseconds),
      ]);
    }
  }
};

const zonedNamedSamples = () => {
  const samples = [
    "2024-06-01T12:00:00-04:00[America/New_York]",
    "2024-06-01T12:00:00[America/New_York]",
    "2024-06-01T12:00:00-05:00[America/New_York]",
    "2024-01-01T12:00:00-05:00[America/New_York]",
    "2024-01-01T12:00:00-04:00[America/New_York]",
    "2024-11-03T01:30:00[America/New_York]",
    "2024-11-03T01:30:00-04:00[America/New_York]",
    "2024-11-03T01:30:00-05:00[America/New_York]",
    "2024-11-03T01:30:00-03:00[America/New_York]",
    "2024-03-10T02:30:00[America/New_York]",
    "2024-03-10T02:30:00-04:00[America/New_York]",
    "2024-03-10T02:30:00-05:00[America/New_York]",
    "2024-03-10T03:00:00-04:00[America/New_York]",
    "2024-06-01T12:00:00Z[America/New_York]",
    "2024-06-01T12:00:00z[America/New_York]",
    "2024-06-01t12:00:00-04:00[America/New_York]",
    "2024-06-01 12:00:00-04:00[America/New_York]",
    "2024-06-01T12:00:00-04:00[!America/New_York]",
    "2024-06-01T12:00:00-04:00[america/new_york]",
    "2024-06-01T12:00:00[+05:30]",
    "2024-06-01T12:00:00+05:30[+05:30]",
    "2024-06-01T12:00:00+05:00[+05:30]",
    "2024-06-01T12:00:00Z[+05:30]",
    "2024-06-01T12:00:00[+05]",
    "2024-06-01T12:00:00[+0530]",
    "1970-01-01T00:00:00Z[UTC]",
    "1970-01-01T00:00:00+00[Etc/UTC]",
    "2024-06-01T12:00:00[utc]",
    "2024-06-01T12:00:00[Etc/GMT+5]",
    "2024-06-01T12:00:00[America/Not_A_Zone]",
    "2024-06-01T12:00:00-04:00[America/New_York][u-ca=iso8601]",
    "2024-06-01T12:00:00.5Z[America/New_York]",
    "2024-06-01T12:00:00+0530[Asia/Kolkata]",
  ];
  for (const raw of samples) {
    try {
      const zdt = Temporal.ZonedDateTime.from(raw);
      const nanos =
        zdt.millisecond * 1_000_000 +
        zdt.microsecond * 1_000 +
        zdt.nanosecond;
      emit("checkZonedNamed", [
        gstr(raw),
        "true",
        i64(zdt.epochNanoseconds),
        zdt.year,
        zdt.month,
        zdt.day,
        zdt.hour,
        zdt.minute,
        zdt.second,
        nanos,
        offsetMinutesOf(zdt),
      ]);
    } catch {
      emit("checkZonedNamed", [
        gstr(raw),
        "false",
        "0L",
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
      ]);
    }
  }
};

dateGrid();
calendarSamples();
dateParseSamples();
timeSamples();
dateTimeStrings();
durationSamples();
addSamples();
compareSamples();
instantSamples();
fixedSamples();
zoneSamples();
zonedNamedSamples();

const header = `/**
 * GENERATED FILE - do not edit by hand.
 * Produced by \`node scripts/gen_temporal_tests.mjs\` using Node ${process.version} Temporal.
 *
 * Expectations come from Temporal for the ISO calendar, duration strings,
 * instant arithmetic, and zoned disambiguation this library implements.
 */
module TemporalTest

from "../libs/DateTime.gr" include DateTime
from "../libs/Date.gr" include Date
from "../libs/Time.gr" include Time
from "../libs/Duration.gr" include Duration
from "../libs/Instant.gr" include Instant
from "../libs/Period.gr" include Period
from "../libs/Span.gr" include Span
from "../libs/TimeZone.gr" include TimeZone

let checkDateParse = (raw, ok, year, month, day) => {
  match (Date.parse(raw)) {
    Ok(date) => {
      assert ok
      assert date.year == year
      assert date.month == month
      assert date.day == day
    },
    Err(_) => assert !ok,
  }
}

let checkDate = (year, month, day, overflow, ok, ey, em, ed, iso) => {
  match (Date.make(year, month, day, overflow=overflow)) {
    Ok(date) => {
      assert ok
      assert date.year == ey
      assert date.month == em
      assert date.day == ed
      if (ok && ey >= 0 && ey <= 9999) {
        assert Date.toString(date) == iso
      }
    },
    Err(_) => assert !ok,
  }
}

let checkCalendar = (year, month, day, isoYear, isoWeek, isoDay, dayOfYear, epochDays) => {
  match (Date.make(year, month, day)) {
    Ok(date) => {
      assert Date.Weekday.toNumber(Date.weekday(date)) == isoDay
      assert Date.dayOfYear(date) == dayOfYear
      assert Date.toEpochDay(date) == epochDays
      let iso = Date.isoWeek(date)
      assert iso.year == isoYear
      assert iso.week == isoWeek
      assert Date.Weekday.toNumber(iso.day) == isoDay
      match (Date.Weekday.fromNumber(isoDay)) {
        Ok(weekday) => {
          match (Date.fromIsoWeek(isoYear, isoWeek, day=weekday)) {
            Ok(back) => {
              assert back.year == date.year
              assert back.month == date.month
              assert back.day == date.day
            },
            Err(_) => assert false,
          }
        },
        Err(_) => assert false,
      }
    },
    Err(_) => assert false,
  }
}

let checkIsoWeek = (year, week, day, ok, ey, em, ed) => {
  match (Date.Weekday.fromNumber(day)) {
    Err(_) => assert !ok,
    Ok(weekday) => {
      match (Date.fromIsoWeek(year, week, day=weekday)) {
        Ok(date) => {
          assert ok
          assert date.year == ey
          assert date.month == em
          assert date.day == ed
        },
        Err(_) => assert !ok,
      }
    },
  }
}

let checkTime = (hour, minute, second, nanosecond, ok, eh, em, es, ens) => {
  match (Time.make(hour, minute, second=second, nanosecond=nanosecond)) {
    Ok(time) => {
      assert ok
      assert time.hour == eh
      assert time.minute == em
      assert time.second == es
      assert time.nanosecond == ens
    },
    Err(_) => assert !ok,
  }
}

let checkTimeParse = (raw, ok, hour, minute, second, nanosecond) => {
  match (Time.parse(raw)) {
    Ok(time) => {
      assert ok
      assert time.hour == hour
      assert time.minute == minute
      assert time.second == second
      assert time.nanosecond == nanosecond
    },
    Err(_) => assert !ok,
  }
}

let checkDateTimeParse = (raw, ok, year, month, day, hour, minute, second, nanosecond) => {
  match (DateTime.parse(raw)) {
    Ok(dt) => {
      assert ok
      assert dt.zone == None
      assert dt.date.year == year
      assert dt.date.month == month
      assert dt.date.day == day
      assert dt.time.hour == hour
      assert dt.time.minute == minute
      assert dt.time.second == second
      assert dt.time.nanosecond == nanosecond
    },
    Err(_) => assert !ok,
  }
}

let checkDuration = (raw, ok, iso, years, months, weeks, days, hours, minutes, subNanos) => {
  match (Duration.parse(raw)) {
    Ok(dur) => {
      assert ok
      assert Duration.toISOString(dur) == iso
      assert dur.period.years == years
      assert dur.period.months == months
      assert dur.period.weeks == weeks
      assert dur.period.days == days
      assert dur.span.hours == hours
      assert dur.span.minutes == minutes
      let sub = dur.span.seconds * 1_000_000_000
        + dur.span.milliseconds * 1_000_000
        + dur.span.microseconds * 1_000
        + dur.span.nanoseconds
      assert sub == subNanos
    },
    Err(_) => assert !ok,
  }
}

let checkDateAdd = (year, month, day, years, months, weeks, days, overflow, ok, ey, em, ed) => {
  match (
    (
      Date.make(year, month, day),
      Period.make(years=years, months=months, weeks=weeks, days=days),
    )
  ) {
    (Ok(date), Ok(period)) => {
      if (ok) {
        let next = Date.(+)(date, period, overflow=overflow)
        assert next.year == ey
        assert next.month == em
        assert next.day == ed
      }
    },
    _ => assert false,
  }
}

let checkDateTimeAdd = (
  year,
  month,
  day,
  hour,
  minute,
  second,
  nanosecond,
  years,
  months,
  weeks,
  days,
  hours,
  minutes,
  seconds,
  addNanos,
  overflow,
  ok,
  ey,
  em,
  ed,
  eh,
  emi,
  es,
  ens,
) => {
  match (
    (
      DateTime.of(year, month, day, hour, minute, second=second, nanosecond=nanosecond),
      Period.make(years=years, months=months, weeks=weeks, days=days),
      Duration.make(
        hours=hours,
        minutes=minutes,
        seconds=seconds,
        nanoseconds=addNanos,
      ),
    )
  ) {
    (Ok(start), Ok(period), Ok(dur)) => {
      if (ok) {
        let moved = match (DateTime.addPeriod(start, period, overflow=overflow)) {
          Ok(dt) => DateTime.addDuration(dt, dur),
          Err(err) => Err(err),
        }
        match (moved) {
          Ok(next) => {
            assert next.date.year == ey
            assert next.date.month == em
            assert next.date.day == ed
            assert next.time.hour == eh
            assert next.time.minute == emi
            assert next.time.second == es
            assert next.time.nanosecond == ens
          },
          Err(_) => assert false,
        }
      }
    },
    _ => assert false,
  }
}

let checkCompareDate = (y1, m1, d1, y2, m2, d2, expected) => {
  match ((Date.make(y1, m1, d1), Date.make(y2, m2, d2))) {
    (Ok(a), Ok(b)) => assert Date.compare(a, b) == expected,
    _ => assert false,
  }
}

let checkCompareTime = (h1, m1, s1, n1, h2, m2, s2, n2, expected) => {
  match (
    (
      Time.make(h1, m1, second=s1, nanosecond=n1),
      Time.make(h2, m2, second=s2, nanosecond=n2),
    )
  ) {
    (Ok(a), Ok(b)) => assert Time.compare(a, b) == expected,
    _ => assert false,
  }
}

let checkInstantParse = (raw, ok, epochNanos) => {
  match (Instant.parse(raw)) {
    Ok(instant) => {
      assert ok
      assert instant.epochNanos == epochNanos
    },
    Err(_) => assert !ok,
  }
}

let checkZonedParse = (raw, epochNanos, year, month, day, hour, minute, second, nanosecond, offsetMinutes) => {
  match (DateTime.parse(raw)) {
    Ok(zdt) => {
      match (DateTime.toInstant(zdt)) {
        Ok(instant) => assert instant.epochNanos == epochNanos,
        Err(_) => assert false,
      }
      assert zdt.date.year == year
      assert zdt.date.month == month
      assert zdt.date.day == day
      assert zdt.time.hour == hour
      assert zdt.time.minute == minute
      assert zdt.time.second == second
      assert zdt.time.nanosecond == nanosecond
      assert DateTime.offsetMinutes(zdt) == Some(offsetMinutes)
    },
    Err(_) => assert false,
  }
}

let checkInstantAdd = (epochNanos, days, hours, minutes, seconds, nanoseconds, ok, expected) => {
  use Instant.{ (+) }
  let instant = Instant.fromUnixNanos(epochNanos)
  match (
    Duration.make(
      days=days,
      hours=hours,
      minutes=minutes,
      seconds=seconds,
      nanoseconds=nanoseconds,
    )
  ) {
    Ok(dur) => {
      if (ok) {
        let next = instant + dur
        assert next.epochNanos == expected
      }
    },
    Err(_) => assert !ok,
  }
}

let checkInstantUntil = (a, b, iso) => {
  let dur = Instant.until(Instant.fromUnixNanos(a), Instant.fromUnixNanos(b))
  assert Duration.toISOString(dur) == iso
}

let checkFixed = (offsetMinutes, year, month, day, hour, minute, second, epochNanos) => {
  match (TimeZone.fixed(offsetMinutes)) {
    Ok(zone) => {
      match (
        DateTime.of(year, month, day, hour, minute, second=second, zone=Some(zone))
      ) {
        Ok(zdt) => {
          match (DateTime.toInstant(zdt)) {
            Ok(instant) => {
              assert instant.epochNanos == epochNanos
              match (DateTime.fromInstant(instant, zone)) {
                Ok(back) => {
                  assert back.date.year == year
                  assert back.date.month == month
                  assert back.date.day == day
                  assert back.time.hour == hour
                  assert back.time.minute == minute
                  assert back.time.second == second
                },
                Err(_) => assert false,
              }
            },
            Err(_) => assert false,
          }
        },
        Err(_) => assert false,
      }
    },
    Err(_) => assert false,
  }
}

let checkFromInstant = (zoneName, epochNanos, year, month, day, hour, minute, second, offsetMinutes) => {
  match (TimeZone.iana(zoneName)) {
    Ok(zone) => {
      let instant = Instant.fromUnixNanos(epochNanos)
      match (DateTime.fromInstant(instant, zone)) {
        Ok(zdt) => {
          assert zdt.date.year == year
          assert zdt.date.month == month
          assert zdt.date.day == day
          assert zdt.time.hour == hour
          assert zdt.time.minute == minute
          assert zdt.time.second == second
          match (TimeZone.offsetAt(zone, instant)) {
            Ok(off) => assert off == offsetMinutes,
            Err(_) => assert false,
          }
        },
        Err(_) => assert false,
      }
    },
    Err(_) => assert false,
  }
}

let checkZonedNamed = (raw, ok, epochNanos, year, month, day, hour, minute, second, nanosecond, offsetMinutes) => {
  match (DateTime.parse(raw)) {
    Ok(zdt) => {
      assert ok
      match (DateTime.toInstant(zdt)) {
        Ok(instant) => assert instant.epochNanos == epochNanos,
        Err(_) => assert false,
      }
      assert zdt.date.year == year
      assert zdt.date.month == month
      assert zdt.date.day == day
      assert zdt.time.hour == hour
      assert zdt.time.minute == minute
      assert zdt.time.second == second
      assert zdt.time.nanosecond == nanosecond
      assert DateTime.offsetMinutes(zdt) == Some(offsetMinutes)
    },
    Err(_) => assert !ok,
  }
}

let checkZone = (zoneName, year, month, day, hour, minute, disambiguation, ok, epochNanos, ey, em, ed, eh, emi, es) => {
  match (TimeZone.iana(zoneName)) {
    Ok(zone) => {
      match (
        DateTime.of(
          year,
          month,
          day,
          hour,
          minute,
          zone=Some(zone),
          disambiguation=disambiguation,
        )
      ) {
        Ok(zdt) => {
          assert ok
          match (DateTime.toInstant(zdt)) {
            Ok(instant) => {
              assert instant.epochNanos == epochNanos
              match (DateTime.fromInstant(instant, zone)) {
                Ok(back) => {
                  assert back.date.year == ey
                  assert back.date.month == em
                  assert back.date.day == ed
                  assert back.time.hour == eh
                  assert back.time.minute == emi
                  assert back.time.second == es
                },
                Err(_) => assert false,
              }
            },
            Err(_) => assert false,
          }
        },
        Err(_) => assert !ok,
      }
    },
    Err(_) => assert false,
  }
}

`;

const body = `${header}${lines.join("\n")}\n\nprint("Temporal tests passed")\n`;
writeFileSync(outPath, body);
const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
console.log(
  `wrote ${outPath} (${total} cases, node ${process.version})`,
);
for (const [name, count] of Object.entries(counts)) {
  console.log(`  ${name}: ${count}`);
}
