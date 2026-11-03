#!/usr/bin/env node
/**
 * Generate test/Zdump.test.gr from zic + zdump of the pinned IANA sources.
 *
 * This tests grains calculations against the official IANA tools calculated values.
 */

import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tzdata = join(root, "libs", "tzdata");
const outPath = join(root, "test", "Zdump.test.gr");

const TZ_FILES = [
  "africa",
  "antarctica",
  "asia",
  "australasia",
  "europe",
  "northamerica",
  "southamerica",
  "etcetera",
  "backward",
];

const ZONES = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Paris",
  "Australia/Sydney",
  "Asia/Jerusalem",
  "Asia/Hebron",
  "America/Argentina/Buenos_Aires",
];
const LINKS = { "US/Eastern": "America/New_York" };
const FIXED = ["Etc/UTC", "Asia/Tokyo"];

const LO_YEAR = 1967;
const HI_YEAR = 2112;
const PROBE_MS = Date.UTC(2024, 5, 15, 12, 0, 0);

const MONTHS = {
  Jan: 1,
  Feb: 2,
  Mar: 3,
  Apr: 4,
  May: 5,
  Jun: 6,
  Jul: 7,
  Aug: 8,
  Sep: 9,
  Oct: 10,
  Nov: 11,
  Dec: 12,
};

// This pattern parses the output of zdump -V
// Ex. `America/Toronto  Sun Nov  4 05:59:59 2035 UT = Sun Nov  4 01:59:59 2035 EDT isdst=1 gmtoff=-14400`
const VERBOSE =
  /^(?<zone>\S+)\s+\w{3} (?<umon>\w{3})\s+(?<uday>\d+) (?<utime>\d\d:\d\d:\d\d) (?<uyear>\d{4}) UT = \w{3} (?<lmon>\w{3})\s+(?<lday>\d+) (?<ltime>\d\d:\d\d:\d\d) (?<lyear>\d{4}) (?<abbr>\S+) isdst=(?<isdst>-?\d+) gmtoff=(?<gmtoff>-?\d+)\s*$/;

const run = (cmd, env = undefined) => {
  const [file, ...args] = cmd;
  const result = spawnSync(file, args, {
    encoding: "utf8",
    env,
  });
  if (result.status !== 0) {
    if (result.stderr) process.stderr.write(result.stderr);
    console.error(`command failed (${result.status}): ${cmd.join(" ")}`);
  }
  return result.stdout ?? "";
};

const compileZoneinfo = (dest) => {
  const sources = TZ_FILES.map((name) => join(tzdata, name));
  const missing = sources.filter((path) => !existsSync(path));
  if (missing.length > 0) {
    console.error(`missing tzdata files: ${missing.join(", ")}`);
  }
  run(["zic", "-d", dest, ...sources]);
};

const parseOffset = (text) => {
  let sign = 1;
  let body = text;
  if (body[0] === "-") {
    sign = -1;
    body = body.slice(1);
  } else if (body[0] === "+") {
    body = body.slice(1);
  }
  let minutes;
  if (body.length <= 2) {
    minutes = Number(body) * 60;
  } else if (body.length === 4) {
    minutes = Number(body.slice(0, 2)) * 60 + Number(body.slice(2));
  } else if (body.length === 6) {
    if (Number(body.slice(4)) !== 0) {
      console.error(`offset has nonzero seconds: ${text}`);
    }
    minutes = Number(body.slice(0, 2)) * 60 + Number(body.slice(2, 4));
  } else {
    console.error(`unrecognized offset ${text}`);
  }
  return sign * minutes;
};

const hms = (text) => text.split(":").map(Number);

const epochUtc = (year, month, day, hour, minute, second) =>
  Date.UTC(year, month - 1, day, hour, minute, second) / 1000;

const grainString = (text) =>
  `"${String(text).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

const grainBool = (value) => (value ? "true" : "false");

const makeCase = (
  zone,
  epoch,
  year,
  month,
  day,
  hour,
  minute,
  second,
  offset,
  isDst,
  abbrev,
) => ({
  zone,
  epoch,
  year,
  month,
  day,
  hour,
  minute,
  second,
  offset,
  isDst,
  abbrev,
  emit() {
    return (
      `check(${grainString(this.zone)}, ${this.epoch}, ` +
      `${this.year}, ${this.month}, ${this.day}, ` +
      `${this.hour}, ${this.minute}, ${this.second}, ` +
      `${this.offset}, ${grainBool(this.isDst)}, ${grainString(this.abbrev)})`
    );
  },
});

const casesFromVerbose = (zone, stdout) => {
  const cases = [];
  for (const line of stdout.split("\n")) {
    if (!line.trim()) continue;
    const match = VERBOSE.exec(line);
    if (!match || !match.groups) {
      continue;
    }
    const { groups } = match;
    const gmtoff = Number(groups.gmtoff);
    if (gmtoff % 60 !== 0) {
      continue;
    }
    const [hour, minute, second] = hms(groups.utime);
    const [localHour, localMinute, localSecond] = hms(groups.ltime);
    cases.push(
      makeCase(
        zone,
        epochUtc(
          Number(groups.uyear),
          MONTHS[groups.umon],
          Number(groups.uday),
          hour,
          minute,
          second,
        ),
        Number(groups.lyear),
        MONTHS[groups.lmon],
        Number(groups.lday),
        localHour,
        localMinute,
        localSecond,
        gmtoff / 60,
        Number(groups.isdst) > 0,
        groups.abbr,
      ),
    );
  }
  return cases;
};

const fixedProbe = (zone, stdout) => {
  const intervals = [];
  for (const line of stdout.split("\n")) {
    if (!line.trim() || line.startsWith("TZ=")) continue;
    const fields = line.split("\t");
    if (fields.length < 4) {
      console.error(`unparsed zdump -i line: ${line}`);
    }
    intervals.push(fields);
  }
  if (intervals.length !== 1) {
    console.error(`${zone} is not a fixed zone in the probe window`);
  }
  const offset = parseOffset(intervals[0][2]);
  const abbrev = intervals[0][3];
  const isDst = intervals[0].length >= 5 && Number(intervals[0][4]) > 0;
  const local = new Date(PROBE_MS + offset * 60 * 1000);
  return makeCase(
    zone,
    PROBE_MS / 1000,
    local.getUTCFullYear(),
    local.getUTCMonth() + 1,
    local.getUTCDate(),
    local.getUTCHours(),
    local.getUTCMinutes(),
    local.getUTCSeconds(),
    offset,
    isDst,
    abbrev,
  );
};

const version = readFileSync(join(tzdata, "VERSION"), "utf8").trim();
const zoneinfo = mkdtempSync(join(tmpdir(), "grain-zoneinfo-"));
const cases = [];

try {
  compileZoneinfo(zoneinfo);
  const env = {
    TZDIR: zoneinfo,
    PATH: "/usr/bin:/bin:/usr/sbin:/sbin",
  };

  for (const zone of ZONES) {
    const verbose = run(
      ["zdump", "-V", "-c", `${LO_YEAR},${HI_YEAR}`, zone],
      env,
    );
    const zoneCases = casesFromVerbose(zone, verbose);
    if (zoneCases.length === 0) {
      console.error(`no transitions for ${zone}`);
    }
    cases.push(...zoneCases);
    const linkName = Object.entries(LINKS).find(
      ([, target]) => target === zone,
    )?.[0];
    if (linkName) {
      for (const c of zoneCases) {
        cases.push(
          makeCase(
            linkName,
            c.epoch,
            c.year,
            c.month,
            c.day,
            c.hour,
            c.minute,
            c.second,
            c.offset,
            c.isDst,
            c.abbrev,
          ),
        );
      }
    }
  }

  for (const zone of FIXED) {
    const interval = run(["zdump", "-i", "-c", "2024,2025", zone], env);
    cases.push(fixedProbe(zone, interval));
  }
} finally {
  rmSync(zoneinfo, { recursive: true, force: true });
}

const body = cases.map((c) => c.emit()).join("\n");
writeFileSync(
  outPath,
  `/**
 * GENERATED FILE - do not edit by hand.
 * Produced by \`node scripts/gen_zdump_tests.mjs\` from IANA tzdata ${version}
 * (zic + zdump -V -c ${LO_YEAR},${HI_YEAR}).
 *
 * Each case is one zdump sample: the UTC instant, the local civil time, and
 * the offset, isdst flag, and abbreviation zdump reports.
 */
module ZdumpTest

from "../libs/Instant.gr" include Instant
from "../libs/TimeZone.gr" include TimeZone
from "../libs/TzDatabase.gr" include TzDatabase
use TzDatabase.{ type ZoneTransition }
from "../libs/DateTime.gr" include DateTime
from "../libs/Date.gr" include Date
from "../libs/Time.gr" include Time
from "@std/int64" include Int64
use Int64.{ (*) }

let instantAt = epochSeconds => {
  Instant.fromUnixNanos(
    Int64.fromNumber(epochSeconds) * 1_000_000_000L
  )
}

let check = (
  zoneName,
  epochSeconds,
  year,
  month,
  day,
  hour,
  minute,
  second,
  offsetMinutes,
  isDst,
  abbrev,
) => {
  let instant = instantAt(epochSeconds)
  match (TimeZone.iana(zoneName)) {
    Err(_) => {
      print("zdump: unknown zone " ++ zoneName)
      assert false
    },
    Ok(zone) => {
      match (TimeZone.transitionAt(zone, instant)) {
        Err(_) => {
          print(
            "zdump: no offset "
              ++ zoneName
              ++ " @ "
              ++ toString(epochSeconds)
          )
          assert false
        },
        Ok(tr) => {
          if (
            tr.offsetMinutes != offsetMinutes
            || tr.isDst != isDst
            || tr.abbrev != abbrev
          ) {
            print(
              "zdump: "
                ++ zoneName
                ++ " @ "
                ++ toString(epochSeconds)
                ++ " got "
                ++ toString(tr.offsetMinutes)
                ++ " "
                ++ tr.abbrev
                ++ " want "
                ++ toString(offsetMinutes)
                ++ " "
                ++ abbrev
            )
            assert false
          } else {
            void
          }
        },
      }
      match (DateTime.fromInstant(instant, zone)) {
        Err(_) => {
          print(
            "zdump: fromInstant "
              ++ zoneName
              ++ " @ "
              ++ toString(epochSeconds)
          )
          assert false
        },
        Ok(zdt) => {
          let date = zdt.date
          let time = zdt.time
          if (
            date.year != year
            || date.month != month
            || date.day != day
            || time.hour != hour
            || time.minute != minute
            || time.second != second
          ) {
            print(
              "zdump: local "
                ++ zoneName
                ++ " @ "
                ++ toString(epochSeconds)
                ++ " got "
                ++ toString(date.year)
                ++ "-"
                ++ toString(date.month)
                ++ "-"
                ++ toString(date.day)
                ++ " "
                ++ toString(time.hour)
                ++ ":"
                ++ toString(time.minute)
                ++ ":"
                ++ toString(time.second)
            )
            assert false
          } else {
            void
          }
        },
      }
    },
  }
}

${body}

print("zdump tests passed (" ++ "${cases.length}" ++ ")")
`,
);

console.log(`wrote ${outPath} (${cases.length} cases, tzdata ${version})`);
