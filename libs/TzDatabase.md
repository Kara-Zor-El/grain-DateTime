---
title: TzDatabase
---

Lookup over the packed IANA table in generated/TzTable.gr.

The bytes layout is documented in scripts/TzCodegen.gr.

## Types

Type declarations included in the TzDatabase module.

### TzDatabase.**ZoneTransition**

```grain
record ZoneTransition {
  epochSeconds: Int64,
  offsetSeconds: Number,
  offsetMinutes: Number,
  isDst: Bool,
  abbrev: String,
}
```

### TzDatabase.**Tail**

```grain
record Tail {
  lastYear: Number,
  saveAtEnd: Number,
  stdOffsetSeconds: Number,
  format: String,
  rules: Array<TzRules.Rule>,
}
```

### TzDatabase.**ZoneInfo**

```grain
record ZoneInfo {
  name: String,
  transitions: Array<ZoneTransition>,
  tail: Option<Tail>,
}
```

## Values

Functions and constants included in the TzDatabase module.

### TzDatabase.**canonicalName**

```grain
canonicalName: (name: String) => Option<String>
```

Finds the name as stored in the table (case-insensitive).

Parameters:

| param  | type     | description      |
| ------ | -------- | ---------------- |
| `name` | `String` | The name to find |

Returns:

| type             | description                                                          |
| ---------------- | -------------------------------------------------------------------- |
| `Option<String>` | : The name as stored in the table or `None` if the name is not found |

Examples:

```grain
assert canonicalName("US/Eastern") == Some("America/New_York")
```

### TzDatabase.**findZone**

```grain
findZone: (name: String) => Option<ZoneInfo>
```

Finds the zone information for the given name (case-sensitive).

Parameters:

| param  | type     | description      |
| ------ | -------- | ---------------- |
| `name` | `String` | The name to find |

Returns:

| type               | description                                               |
| ------------------ | --------------------------------------------------------- |
| `Option<ZoneInfo>` | : The zone information or `None` if the name is not found |

Examples:

```grain
findZone("US/Eastern") == Some({ name: "America/New_York", transitions: ... })
```

### TzDatabase.**transitionAt**

```grain
transitionAt: (info: ZoneInfo, epochSeconds: Int64) => Option<ZoneTransition>
```

The transition in force at `epochSeconds`.
Instants after the last transition follow the zone's recurring rules.

