---
title: TzRules
---

Civil dates and rule instants.

A named rule's AT field is wall time, standard time, or universal time.
Wall time uses the save already in effect, so rules in one year are applied
from earliest instant to latest, updating that save as they fire.

## Types

Type declarations included in the TzRules module.

### TzRules.**Rule**

```grain
record Rule {
  name: String,
  fromYear: Number,
  toYear: Number,
  month: Number,
  onKind: Number,
  onDow: Number,
  onDay: Number,
  atSeconds: Number,
  atKind: Number,
  saveSeconds: Number,
  isDst: Bool,
  letter: String,
}
```

### TzRules.**RuleEvent**

```grain
record RuleEvent {
  epochSeconds: Number,
  saveSeconds: Number,
  isDst: Bool,
  letter: String,
}
```

## Values

Functions and constants included in the TzRules module.

### TzRules.**onDayOfMonth**

```grain
onDayOfMonth: Number
```

### TzRules.**onLast**

```grain
onLast: Number
```

### TzRules.**onOrAfter**

```grain
onOrAfter: Number
```

### TzRules.**onOrBefore**

```grain
onOrBefore: Number
```

### TzRules.**clockWall**

```grain
clockWall: Number
```

### TzRules.**clockStandard**

```grain
clockStandard: Number
```

### TzRules.**clockUniversal**

```grain
clockUniversal: Number
```

### TzRules.**maxYear**

```grain
maxYear: Number
```

### TzRules.**beforeAll**

```grain
beforeAll: Number
```

### TzRules.**instantAt**

```grain
instantAt:
  (year: Number, month: Number, onKind: Number, onDow: Number, onDay: 
   Number, atSeconds: Number, atKind: Number, stdOffset: Number,
   saveSeconds: Number) => Number
```

UTC instant of a rule (or an UNTIL field) in `year`.
`saveSeconds` is the daylight save already in effect, used for wall time.

### TzRules.**projectRules**

```grain
projectRules:
  (rules: Array<Rule>, stdOffset: Number, initialSave: Number,
   fromYear: Number, toYear: Number) => List<RuleEvent>
```

Rules that fire in `fromYear` through `toYear`, earliest first.
`initialSave` is the save in effect before the first rule of `fromYear`.

### TzRules.**yearOfEpoch**

```grain
yearOfEpoch: (epochSeconds: Number) => Number
```

UTC year containing `epochSeconds`.

### TzRules.**formatAbbrev**

```grain
formatAbbrev:
  (fmt: String, letter: String, isDst: Bool, offsetSeconds: Number) => String
```

Zone FORMAT. `%s` is the rule letter (`"-"` is already empty).
`%z` is the numeric offset. `STD/DST` picks by the daylight flag.

