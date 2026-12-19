---
title: Date
---

Date: a proleptic Gregorian calendar date with no time and no zone.
(proleptic means that we extend the system prior to 
when the Gregorian calendar was adopted (before 1582))

Month and day are 1-based. Monday is the first day of the week. Year 0
exists and is 1 BCE.

Years run from `-999_999` through `999_999`. A year outside that is
`OutOfRange` regardless of the overflow methodology used. 
Th choice to extend time back this far is completely arbitrary and probably 
not a good idea. Years prior to 1582 originally used the Julian calendar system
(though the rollout was not universal, that was only the first time Gregorian had been used)
Julian itself only began in 46 BC, so even if we used a mixed historical record,
it would still be inaccurate. 

I do not suspect that people will be using this library to measure periods of time that far back,
but if they do and run into any limitation with the range or historical accuracy, please 
feel free to open an issue or submit a pull request. 
(I would be very curious to know what you are working on.)

## Types

Type declarations included in the Date module.

### Date.**Date**

```grain
record Date {
  year: Number,
  month: Number,
  day: Number,
}
```

A calendar date.

### Date.**Overflow**

```grain
enum Overflow {
  Constrain,
  Reject,
}
```

How out-of-range fields are handled. 

`Reject` refuses a field outside its range.
`Constrain` clamps it into range without carrying.

### Date.**IsoWeek**

```grain
record IsoWeek {
  year: Number,
  week: Number,
  day: Weekday.Weekday,
}
```

ISO week-date. In the format of `YYYY-Www-D`.
For more information, see section 5.2.4 of the ISO 8601:2019 standard
or alternatively refer to the [Wikipedia article on ISO week dates](https://en.wikipedia.org/wiki/ISO_week_date)

## Values

Functions and constants included in the Date module.

### Date.**minYear**

```grain
minYear: Number
```

The minimum year supported by the Date type.

### Date.**maxYear**

```grain
maxYear: Number
```

The maximum year supported by the Date type.

### Date.**isLeapYearNumber**

```grain
isLeapYearNumber: (year: Number) => Bool
```

Checks if a year is a leap year.
A year is a leap year if it is divisible by 4 but not by 100, unless it is also divisible by 400.

For more information, see section 3.1.1.21 of the ISO 8601:2019 standard
or alternatively refer to the Gregorian calandar section of the [Wikipedia article on leap years](https://en.wikipedia.org/wiki/Leap_year)

Parameters:

| param  | type     | description |
| ------ | -------- | ----------- |
| `year` | `Number` | The year    |

Returns:

| type   | description                                            |
| ------ | ------------------------------------------------------ |
| `Bool` | : `true` if the year is a leap year, `false` otherwise |

### Date.**daysInMonthOf**

```grain
daysInMonthOf: (year: Number, month: Number) => Number
```

The number of days in a month.

Algorithm referenced from [Howard Hinnant's date_algorithms](https://howardhinnant.github.io/date_algorithms.html)

Parameters:

| param   | type     | description |
| ------- | -------- | ----------- |
| `year`  | `Number` | The year    |
| `month` | `Number` | The month   |

Returns:

| type     | description                       |
| -------- | --------------------------------- |
| `Number` | : The number of days in the month |

Examples:

```grain
daysInMonthOf(2024, 2) // 29
```

```grain
daysInMonthOf(2025, 2) // 28
```

### Date.**toEpochDay**

```grain
toEpochDay: (date: Date) => Number
```

Convert a date to the number of days since the unix epoch (1970-01-01), negative if the date is before the epoch.

Algorithm referenced from [Howard Hinnant's date_algorithms](https://howardhinnant.github.io/date_algorithms.html)

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `date` | `Date` | The date    |

Returns:

| type     | description                               |
| -------- | ----------------------------------------- |
| `Number` | : The number of days since the unix epoch |

Examples:

```grain
assert toEpochDay({ year: 2024, month: 1, day: 1 }) == 19723
```

### Date.**fromEpochDayUnchecked**

```grain
fromEpochDayUnchecked: (days: Number) => Date
```

Calendar date from an epoch day.

NOTE: As this function does not check if the epoch day is valid, it is on you to ensure the epoch day is valid.

Algorithm referenced from [Howard Hinnant's date_algorithms](https://howardhinnant.github.io/date_algorithms.html)

Parameters:

| param  | type     | description   |
| ------ | -------- | ------------- |
| `days` | `Number` | The epoch day |

Returns:

| type   | description |
| ------ | ----------- |
| `Date` | : The date  |

Examples:

```grain
fromEpochDayUnchecked(19723) == { year: 2024, month: 1, day: 1 }: Date
```

### Date.**fromEpochDay**

```grain
fromEpochDay: (days: Number) => Result<Date, DateTimeError.DateTimeError>
```

Calendar date from an epoch day.

Algorithm referenced from [Howard Hinnant's date_algorithms](https://howardhinnant.github.io/date_algorithms.html)

Parameters:

| param  | type     | description   |
| ------ | -------- | ------------- |
| `days` | `Number` | The epoch day |

Returns:

| type                                        | description |
| ------------------------------------------- | ----------- |
| `Result<Date, DateTimeError.DateTimeError>` | : The date  |

Examples:

```grain
fromEpochDay(19723) == Ok({ year: 2024, month: 1, day: 1 }: Date)
```

### Date.**make**

```grain
make:
  (year: Number, month: Number, day: Number, ?overflow: Overflow) =>
   Result<Date, DateTimeError.DateTimeError>
```

Build a date from year, month, and day.

NOTE: Years run from minYear through maxYear. A year outside that is
`OutOfRange` regardless of the overflow methodology used.
Non-integer fields are `InvalidDate`. A month or day outside its range is
`OutOfRange` when `overflow` is `Reject`.

Parameters:

| param       | type       | description                       |
| ----------- | ---------- | --------------------------------- |
| `year`      | `Number`   | The year                          |
| `month`     | `Number`   | The month                         |
| `day`       | `Number`   | The day                           |
| `?overflow` | `Overflow` | How to handle out-of-range fields |

Returns:

| type                                        | description            |
| ------------------------------------------- | ---------------------- |
| `Result<Date, DateTimeError.DateTimeError>` | : The date or an error |

Examples:

```grain
make(2024, 1, 1) == Ok({ year: 2024, month: 1, day: 1 }: Date)
```

### Date.**daysInMonth**

```grain
daysInMonth: (date: Date) => Number
```

The number of days in a month.

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `date` | `Date` | The date    |

Returns:

| type     | description                       |
| -------- | --------------------------------- |
| `Number` | : The number of days in the month |

Examples:

```grain
daysInMonth({ year: 2024, month: 1, day: 1 }) == 31
```

### Date.**isLeapYear**

```grain
isLeapYear: (date: Date) => Bool
```

Checks if a year is a leap year.

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `date` | `Date` | The date    |

Returns:

| type   | description                                            |
| ------ | ------------------------------------------------------ |
| `Bool` | : `true` if the year is a leap year, `false` otherwise |

Examples:

```grain
isLeapYear({ year: 2024, month: 1, day: 1 }) == true
```

### Date.**daysInYear**

```grain
daysInYear: (date: Date) => Number
```

The number of days in a year.

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `date` | `Date` | The date    |

Returns:

| type     | description                      |
| -------- | -------------------------------- |
| `Number` | : The number of days in the year |

Examples:

```grain
daysInYear({ year: 2024, month: 1, day: 1 }) == 366
```

### Date.**weekday**

```grain
weekday: (date: Date) => Weekday.Weekday
```

ISO day of week. `Weekday.toNumber` gives Monday = 1 through Sunday = 7.

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `date` | `Date` | The date    |

Returns:

| type              | description           |
| ----------------- | --------------------- |
| `Weekday.Weekday` | : The day of the week |

Examples:

```grain
weekday({ year: 2024, month: 1, day: 1 }) == Weekday.Mon
```

### Date.**dayOfYear**

```grain
dayOfYear: (date: Date) => Number
```

The day of the year.

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `date` | `Date` | The date    |

Returns:

| type     | description           |
| -------- | --------------------- |
| `Number` | : The day of the year |

Examples:

```grain
dayOfYear({ year: 2024, month: 1, day: 1 }) == 1
```

### Date.**isoWeek**

```grain
isoWeek: (date: Date) => IsoWeek
```

ISO week-date year, week, and weekday.

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `date` | `Date` | The date    |

Returns:

| type      | description         |
| --------- | ------------------- |
| `IsoWeek` | : The ISO week-date |

Examples:

```grain
isoWeek({ year: 2024, month: 1, day: 1 }) == { year: 2024, week: 1, day: Weekday.Mon }: IsoWeek
```

### Date.**fromIsoWeek**

```grain
fromIsoWeek:
  (year: Number, week: Number, ?day: Weekday.Weekday) =>
   Result<Date, DateTimeError.DateTimeError>
```

Date for an ISO week-date. Week 53 is rejected in years that do not have one.

Parameters:

| param  | type              | description         |
| ------ | ----------------- | ------------------- |
| `year` | `Number`          | The year            |
| `week` | `Number`          | The week            |
| `?day` | `Weekday.Weekday` | The day of the week |

Returns:

| type                                        | description |
| ------------------------------------------- | ----------- |
| `Result<Date, DateTimeError.DateTimeError>` | : The date  |

Examples:

```grain
fromIsoWeek(2024, 1, Weekday.Mon) == Ok({ year: 2024, month: 1, day: 1 }: Date)
```

### Date.**toString**

```grain
toString: (date: Date) => String
```

Convert a date to a ISO 8601 formatted string (YYYY-MM-DD)

Parameters:

| param  | type   | description |
| ------ | ------ | ----------- |
| `date` | `Date` | The date    |

Returns:

| type     | description  |
| -------- | ------------ |
| `String` | : The string |

Examples:

```grain
toString({ year: 2024, month: 1, day: 1 }) == "2024-01-01"
```

### Date.**parse**

```grain
parse: (text: String) => Result<Date, DateTimeError.DateTimeError>
```

Read a date: extended (`YYYY-MM-DD`) or basic (`YYYYMMDD`).
While year is expected to be 4 digits, it can be longer.

Parameters:

| param  | type     | description |
| ------ | -------- | ----------- |
| `text` | `String` | The text    |

Returns:

| type                                        | description |
| ------------------------------------------- | ----------- |
| `Result<Date, DateTimeError.DateTimeError>` | : The date  |

Examples:

```grain
parse("2024-01-02") == Ok({ year: 2024, month: 1, day: 2 }: Date)
```

```grain
parse("20240102") == Ok({ year: 2024, month: 1, day: 2 }: Date)
```

### Date.**compare**

```grain
compare: (a: Date, b: Date) => Number
```

Compare two dates.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Date` | The first date  |
| `b`   | `Date` | The second date |

Returns:

| type     | description             |
| -------- | ----------------------- |
| `Number` | : The comparison result |

Examples:

```grain
compare({ year: 2024, month: 1, day: 1 }, { year: 2024, month: 1, day: 2 }) == -1
```

```grain
compare({ year: 2024, month: 1, day: 2 }, { year: 2024, month: 1, day: 1 }) == 1
```

```grain
compare({ year: 2024, month: 1, day: 1 }, { year: 2024, month: 1, day: 1 }) == 0
```

### Date.**diff**

```grain
diff: (a: Date, b: Date, unit: Duration.Unit) => Number
```

Calculate the difference between two dates.

TODO: Check if this is correct and how months should be handled (30 or 31 or by month)

Parameters:

| param  | type            | description     |
| ------ | --------------- | --------------- |
| `a`    | `Date`          | The first date  |
| `b`    | `Date`          | The second date |
| `unit` | `Duration.Unit` |                 |

Returns:

| type     | description      |
| -------- | ---------------- |
| `Number` | : The difference |

Examples:

```grain
diff({ year: 2024, month: 1, day: 1 }, { year: 2024, month: 1, day: 2 }) == -1
```

```grain
diff({ year: 2024, month: 1, day: 2 }, { year: 2024, month: 1, day: 1 }) == 1
```

```grain
diff({ year: 2024, month: 1, day: 1 }, { year: 2024, month: 1, day: 1 }) == 0
```

### Date.**(+)**

```grain
(+): (date: Date, period: Period.Period, ?overflow: Overflow) => Date
```

Add a period. Years and months move the year-month first and hold the
day, which is then resolved in the new month based on `overflow`. 
Weeks and days are added as exact days.

Parameters:

| param       | type            | description                       |
| ----------- | --------------- | --------------------------------- |
| `date`      | `Date`          | The date                          |
| `period`    | `Period.Period` | The period                        |
| `?overflow` | `Overflow`      | How to handle out-of-range fields |

Returns:

| type   | description |
| ------ | ----------- |
| `Date` | : The date  |

Throws:

`Arithmetic`

* When the result is outside the year range, or `Reject` refuses the day

Examples:

```grain
{ year: 2024, month: 1, day: 1 } + { years: 1, months: 1, weeks: 0, days: 1 } == { year: 2025, month: 2, day: 2 }: Date
```

### Date.**(-)**

```grain
(-): (date: Date, period: Period.Period, ?overflow: Overflow) => Date
```

Subtract a period.

Parameters:

| param       | type            | description                       |
| ----------- | --------------- | --------------------------------- |
| `date`      | `Date`          | The date                          |
| `period`    | `Period.Period` | The period                        |
| `?overflow` | `Overflow`      | How to handle out-of-range fields |

Returns:

| type   | description |
| ------ | ----------- |
| `Date` | : The date  |

Throws:

`Arithmetic`

* When the result is outside the year range, or `Reject` refuses the day

Examples:

```grain
{ year: 2024, month: 1, day: 1 } - { years: 1, months: 1, weeks: 0, days: 1 } == { year: 2022, month: 11, day: 30 }: Date
```

### Date.**(==)**

```grain
(==): (a: Date, b: Date) => Bool
```

Check if two dates are equal.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Date` | The first date  |
| `b`   | `Date` | The second date |

Returns:

| type   | description                                        |
| ------ | -------------------------------------------------- |
| `Bool` | : `true` if the dates are equal, `false` otherwise |

Examples:

```grain
{ year: 2024, month: 1, day: 1 } == { year: 2024, month: 1, day: 1 } == true
```

```grain
{ year: 2024, month: 1, day: 1 } == { year: 2024, month: 1, day: 2 } == false
```

### Date.**(<)**

```grain
(<): (a: Date, b: Date) => Bool
```

Check if a date is less than another date.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Date` | The first date  |
| `b`   | `Date` | The second date |

Returns:

| type   | description                                                         |
| ------ | ------------------------------------------------------------------- |
| `Bool` | : `true` if the date is less than the other date, `false` otherwise |

Examples:

```grain
{ year: 2024, month: 1, day: 1 } < { year: 2024, month: 1, day: 2 } == true
```

```grain
{ year: 2024, month: 1, day: 2 } < { year: 2024, month: 1, day: 1 } == false
```

### Date.**(<=)**

```grain
(<=): (a: Date, b: Date) => Bool
```

Check if a date is less than or equal to another date.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Date` | The first date  |
| `b`   | `Date` | The second date |

Returns:

| type   | description                                                                     |
| ------ | ------------------------------------------------------------------------------- |
| `Bool` | : `true` if the date is less than or equal to the other date, `false` otherwise |

Examples:

```grain
{ year: 2024, month: 1, day: 1 } <= { year: 2024, month: 1, day: 2 } == true
```

```grain
{ year: 2024, month: 1, day: 2 } <= { year: 2024, month: 1, day: 1 } == false
```

### Date.**(>)**

```grain
(>): (a: Date, b: Date) => Bool
```

Check if a date is greater than another date.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Date` | The first date  |
| `b`   | `Date` | The second date |

Returns:

| type   | description                                                            |
| ------ | ---------------------------------------------------------------------- |
| `Bool` | : `true` if the date is greater than the other date, `false` otherwise |

Examples:

```grain
{ year: 2024, month: 1, day: 2 } > { year: 2024, month: 1, day: 1 } == true
```

```grain
{ year: 2024, month: 1, day: 1 } > { year: 2024, month: 1, day: 2 } == false
```

### Date.**(>=)**

```grain
(>=): (a: Date, b: Date) => Bool
```

Check if a date is greater than or equal to another date.

Parameters:

| param | type   | description     |
| ----- | ------ | --------------- |
| `a`   | `Date` | The first date  |
| `b`   | `Date` | The second date |

Returns:

| type   | description                                                                        |
| ------ | ---------------------------------------------------------------------------------- |
| `Bool` | : `true` if the date is greater than or equal to the other date, `false` otherwise |

Examples:

```grain
{ year: 2024, month: 1, day: 2 } >= { year: 2024, month: 1, day: 1 } == true
```

```grain
{ year: 2024, month: 1, day: 1 } >= { year: 2024, month: 1, day: 2 } == false
```

## Date.Weekday

A mapping and enum of the days of the week.

### Types

Type declarations included in the Date.Weekday module.

#### Date.Weekday.**Weekday**

```grain
enum Weekday {
  Mon,
  Tue,
  Wed,
  Thu,
  Fri,
  Sat,
  Sun,
}
```

The days of the week.

### Values

Functions and constants included in the Date.Weekday module.

#### Date.Weekday.**toNumber**

```grain
toNumber: (day: Weekday) => Number
```

Convert a weekday to an ISO number: `1` for `Mon` through `7` for `Sun`.

Parameters:

| param | type      | description |
| ----- | --------- | ----------- |
| `day` | `Weekday` | The weekday |

Returns:

| type     | description      |
| -------- | ---------------- |
| `Number` | : The ISO number |

#### Date.Weekday.**fromNumber**

```grain
fromNumber: (n: Number) => Result<Weekday, DateTimeError.DateTimeError>
```

Convert an ISO number to a weekday.

Parameters:

| param | type     | description    |
| ----- | -------- | -------------- |
| `n`   | `Number` | The ISO number |

Returns:

| type                                           | description   |
| ---------------------------------------------- | ------------- |
| `Result<Weekday, DateTimeError.DateTimeError>` | : The weekday |

#### Date.Weekday.**toString**

```grain
toString: (day: Weekday) => String
```

Convert a weekday to a string.

Parameters:

| param | type      | description |
| ----- | --------- | ----------- |
| `day` | `Weekday` | The weekday |

Returns:

| type     | description  |
| -------- | ------------ |
| `String` | : The string |

#### Date.Weekday.**fromString**

```grain
fromString: (s: String) => Result<Weekday, DateTimeError.DateTimeError>
```

Convert a string to a weekday.

Parameters:

| param | type     | description |
| ----- | -------- | ----------- |
| `s`   | `String` | The string  |

Returns:

| type                                           | description   |
| ---------------------------------------------- | ------------- |
| `Result<Weekday, DateTimeError.DateTimeError>` | : The weekday |

