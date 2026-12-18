---
title: TimeZone
---

TimeZone: UTC, a fixed offset, or an IANA zone.

IANA zones are a nested enum generated from the canonical zone names in the
pinned tz database, and a parallel tree of values, so a known zone is a path
(`TimeZone.America.toronto`) and a zone read from a string is
`TimeZone.iana("America/Toronto")`, which returns the same value.

Grain binds constructors to the module that defines their enum, so the
enum, the value tree, and the functions below have to share this file. The
generated section sits between the two markers. `task codegen` rewrites it
from libs/tzdata; do not edit it by hand.

## Types

Type declarations included in the TimeZone module.

### TimeZone.**TimeZone**

```grain
enum TimeZone {
  Utc,
  FixedOffset(Number),
  Iana(Iana.Iana),
}
```

A time zone: UTC, a fixed offset in minutes, or an IANA zone.

## Values

Functions and constants included in the TimeZone module.

### TimeZone.**ianaToName**

```grain
ianaToName: (zone: Iana.Iana) => String
```

### TimeZone.**ianaFromName**

```grain
ianaFromName: (name: String) => Option<Iana.Iana>
```

### TimeZone.**est5edt**

```grain
est5edt: TimeZone
```

### TimeZone.**cst6cdt**

```grain
cst6cdt: TimeZone
```

### TimeZone.**mst7mdt**

```grain
mst7mdt: TimeZone
```

### TimeZone.**pst8pdt**

```grain
pst8pdt: TimeZone
```

### TimeZone.**utc**

```grain
utc: TimeZone
```

### TimeZone.**fixed**

```grain
fixed: (minutes: Number) => Result<TimeZone, DateTimeError.DateTimeError>
```

A fixed offset in whole minutes from UTC, `-1439` through `1439`.

Examples:

```grain
let z = TimeZone.fixed(60)
match (z) {
  Ok(z) => print(z),
  Err(err) => print(err),
}
```

### TimeZone.**offset**

```grain
offset:
  (hours: Number, ?minutes: Number) =>
   Result<TimeZone, DateTimeError.DateTimeError>
```

A fixed offset in hours and minutes from UTC. `offset(-5)` is five hours before UTC.
`offset(-3, -30)` is three hours thirty minutes before UTC.
Hour and minute can share a sign, or the minute can be `0`.

Examples:

```grain
let z = TimeZone.offset(-5)
match (z) {
  Ok(z) => print(z),
  Err(err) => print(err),
}
```

### TimeZone.**iana**

```grain
iana: (name: String) => Result<TimeZone, DateTimeError.DateTimeError>
```

The IANA zone for a name. links resolve to the canonical zone,
so `iana("US/Eastern")` is `TimeZone.America.newYork`. (also case-insensitive)

Examples:

```grain
let z = TimeZone.iana("US/Eastern")
match (z) {
  Ok(z) => print(z),
  Err(err) => print(err),
}
```

### TimeZone.**toString**

```grain
toString: (zone: TimeZone) => String
```

`Z` for UTC, `±HH:MM` for a fixed offset, the canonical name for an IANA
zone.

Examples:

```grain
print(TimeZone.toString(TimeZone.utc)) // "Z"
```

```grain
let fixedZone = TimeZone.fixed(60)
match (fixedZone) {
  Ok(zone) => print(TimeZone.toString(zone)),
  Err(err) => print(err),
} // "+01:00"
```

```grain
print(TimeZone.toString(TimeZone.America.toronto)) // "America/Toronto"
```

### TimeZone.**parse**

```grain
parse: (text: String) => Result<TimeZone, DateTimeError.DateTimeError>
```

Read `Z`, a numeric offset (`+05:30`, `+0530`, `+05`), or an IANA name.

### TimeZone.**offsetMinutesFixed**

```grain
offsetMinutesFixed:
  (zone: TimeZone) => Result<Number, DateTimeError.DateTimeError>
```

The offset of a fixed or UTC zone, in minutes east of UTC.

### TimeZone.**knownOffsets**

```grain
knownOffsets: (zone: TimeZone) => Array<Number>
```

Offsets (minutes east of UTC) this zone has used. Fixed zones return one.
A second-level offset is truncated toward zero.

### TimeZone.**knownOffsetSeconds**

```grain
knownOffsetSeconds: (zone: TimeZone) => Array<Number>
```

Offsets in seconds east of UTC this zone has used. Fixed zones return one.

### TimeZone.**transitionAt**

```grain
transitionAt:
  (zone: TimeZone, instant: Instant.Instant) =>
   Result<TzDatabase.ZoneTransition, DateTimeError.DateTimeError>
```

The transition in force at an instant: its start, offset, daylight flag,
and abbreviation.

### TimeZone.**offsetSecondsAt**

```grain
offsetSecondsAt:
  (zone: TimeZone, instant: Instant.Instant) =>
   Result<Number, DateTimeError.DateTimeError>
```

Seconds east of UTC at an instant.

### TimeZone.**offsetAt**

```grain
offsetAt:
  (zone: TimeZone, instant: Instant.Instant) =>
   Result<Number, DateTimeError.DateTimeError>
```

Minutes east of UTC at an instant.

### TimeZone.**compare**

```grain
compare: (a: TimeZone, b: TimeZone) => Number
```

Order: `Utc`, then `FixedOffset` by minutes, then `Iana` by canonical name.

### TimeZone.**(==)**

```grain
(==): (a: TimeZone, b: TimeZone) => Bool
```

Same variant, and for IANA the same canonical zone. `Utc`,
`FixedOffset(0)`, and `Etc/UTC` are three different zones.

### TimeZone.**(!=)**

```grain
(!=): (a: TimeZone, b: TimeZone) => Bool
```

Same variant, and for IANA the same canonical zone. `Utc`,
`FixedOffset(0)`, and `Etc/UTC` are three different zones.

### TimeZone.**(<)**

```grain
(<): (a: TimeZone, b: TimeZone) => Bool
```

Same variant, and for IANA the same canonical zone. `Utc`,
`FixedOffset(0)`, and `Etc/UTC` are three different zones.

### TimeZone.**(<=)**

```grain
(<=): (a: TimeZone, b: TimeZone) => Bool
```

Same variant, and for IANA the same canonical zone. `Utc`,
`FixedOffset(0)`, and `Etc/UTC` are three different zones.

### TimeZone.**(>)**

```grain
(>): (a: TimeZone, b: TimeZone) => Bool
```

Same variant, and for IANA the same canonical zone. `Utc`,
`FixedOffset(0)`, and `Etc/UTC` are three different zones.

### TimeZone.**(>=)**

```grain
(>=): (a: TimeZone, b: TimeZone) => Bool
```

Same variant, and for IANA the same canonical zone. `Utc`,
`FixedOffset(0)`, and `Etc/UTC` are three different zones.

## TimeZone.Iana

### Types

Type declarations included in the TimeZone.Iana module.

#### TimeZone.Iana.**Iana**

```grain
enum Iana {
  EST5EDT,
  CST6CDT,
  MST7MDT,
  PST8PDT,
  Etc(Etc.City),
  America(America.City),
  Atlantic(Atlantic.City),
  Pacific(Pacific.City),
  Antarctica(Antarctica.City),
  Europe(Europe.City),
  Africa(Africa.City),
  Asia(Asia.City),
  Australia(Australia.City),
  Indian(Indian.City),
}
```

### TimeZone.Iana.Etc

#### Types

Type declarations included in the TimeZone.Iana.Etc module.

##### TimeZone.Iana.Etc.**City**

```grain
enum City {
  GmtPlus12,
  GmtPlus11,
  GmtPlus10,
  GmtPlus9,
  GmtPlus8,
  GmtPlus7,
  GmtPlus6,
  GmtPlus5,
  GmtPlus4,
  GmtPlus3,
  GmtPlus2,
  GmtPlus1,
  GmtMinus1,
  GmtMinus2,
  GmtMinus3,
  GmtMinus4,
  GmtMinus5,
  GmtMinus6,
  GmtMinus7,
  GmtMinus8,
  GmtMinus9,
  GmtMinus10,
  GmtMinus11,
  GmtMinus12,
  GmtMinus13,
  GmtMinus14,
  GMT,
  UTC,
}
```

### TimeZone.Iana.America

#### Types

Type declarations included in the TimeZone.Iana.America module.

##### TimeZone.Iana.America.**City**

```grain
enum City {
  Caracas,
  Montevideo,
  Paramaribo,
  Lima,
  Asuncion,
  Guyana,
  Cayenne,
  Guayaquil,
  Bogota,
  PuntaArenas,
  Coyhaique,
  Santiago,
  RioBranco,
  Eirunepe,
  Manaus,
  BoaVista,
  PortoVelho,
  Cuiaba,
  CampoGrande,
  SaoPaulo,
  Bahia,
  Maceio,
  Araguaina,
  Recife,
  Fortaleza,
  Santarem,
  Belem,
  Noronha,
  LaPaz,
  Argentina(Argentina.City),
  GrandTurk,
  Miquelon,
  PuertoRico,
  Panama,
  Managua,
  Martinique,
  Jamaica,
  Tegucigalpa,
  PortAuPrince,
  Guatemala,
  ElSalvador,
  SantoDomingo,
  Havana,
  CostaRica,
  Belize,
  Barbados,
  Tijuana,
  BahiaBanderas,
  Mazatlan,
  Hermosillo,
  Chihuahua,
  Ojinaga,
  CiudadJuarez,
  MexicoCity,
  Monterrey,
  Matamoros,
  Merida,
  Cancun,
  Dawson,
  Whitehorse,
  Inuvik,
  CambridgeBay,
  RankinInlet,
  Resolute,
  Iqaluit,
  FortNelson,
  DawsonCreek,
  Vancouver,
  Edmonton,
  SwiftCurrent,
  Regina,
  Winnipeg,
  Toronto,
  Moncton,
  GlaceBay,
  Halifax,
  GooseBay,
  StJohns,
  Menominee,
  Detroit,
  Kentucky(Kentucky.City),
  Indiana(Indiana.City),
  Boise,
  Phoenix,
  Adak,
  Nome,
  Anchorage,
  Yakutat,
  Metlakatla,
  Sitka,
  Juneau,
  LosAngeles,
  Denver,
  NorthDakota(NorthDakota.City),
  Chicago,
  NewYork,
  Thule,
  Nuuk,
  Scoresbysund,
  Danmarkshavn,
}
```

#### TimeZone.Iana.America.Argentina

##### Types

Type declarations included in the TimeZone.Iana.America.Argentina module.

###### TimeZone.Iana.America.Argentina.**City**

```grain
enum City {
  Ushuaia,
  RioGallegos,
  SanLuis,
  Mendoza,
  Catamarca,
  Jujuy,
  SanJuan,
  LaRioja,
  Tucuman,
  Salta,
  Cordoba,
  BuenosAires,
}
```

#### TimeZone.Iana.America.Kentucky

##### Types

Type declarations included in the TimeZone.Iana.America.Kentucky module.

###### TimeZone.Iana.America.Kentucky.**City**

```grain
enum City {
  Monticello,
  Louisville,
}
```

#### TimeZone.Iana.America.Indiana

##### Types

Type declarations included in the TimeZone.Iana.America.Indiana module.

###### TimeZone.Iana.America.Indiana.**City**

```grain
enum City {
  Vevay,
  Winamac,
  Knox,
  Petersburg,
  TellCity,
  Vincennes,
  Marengo,
  Indianapolis,
}
```

#### TimeZone.Iana.America.NorthDakota

##### Types

Type declarations included in the TimeZone.Iana.America.NorthDakota module.

###### TimeZone.Iana.America.NorthDakota.**City**

```grain
enum City {
  Beulah,
  NewSalem,
  Center,
}
```

### TimeZone.Iana.Atlantic

#### Types

Type declarations included in the TimeZone.Iana.Atlantic module.

##### TimeZone.Iana.Atlantic.**City**

```grain
enum City {
  SouthGeorgia,
  Stanley,
  Bermuda,
  Canary,
  Madeira,
  Azores,
  Faroe,
  CapeVerde,
}
```

### TimeZone.Iana.Pacific

#### Types

Type declarations included in the TimeZone.Iana.Pacific module.

##### TimeZone.Iana.Pacific.**City**

```grain
enum City {
  Galapagos,
  Easter,
  Honolulu,
  Efate,
  Tongatapu,
  Fakaofo,
  Guadalcanal,
  Apia,
  PagoPago,
  Pitcairn,
  Bougainville,
  PortMoresby,
  Palau,
  Norfolk,
  Niue,
  Rarotonga,
  Chatham,
  Auckland,
  Noumea,
  Nauru,
  Kosrae,
  Kwajalein,
  Kiritimati,
  Kanton,
  Tarawa,
  Guam,
  Tahiti,
  Marquesas,
  Gambier,
  Fiji,
}
```

### TimeZone.Iana.Antarctica

#### Types

Type declarations included in the TimeZone.Iana.Antarctica module.

##### TimeZone.Iana.Antarctica.**City**

```grain
enum City {
  Palmer,
  Macquarie,
  Rothera,
  Vostok,
  Troll,
  Mawson,
  Davis,
  Casey,
}
```

### TimeZone.Iana.Europe

#### Types

Type declarations included in the TimeZone.Iana.Europe module.

##### TimeZone.Iana.Europe.**City**

```grain
enum City {
  Kyiv,
  Istanbul,
  Zurich,
  Madrid,
  Belgrade,
  Ulyanovsk,
  Samara,
  Kirov,
  Saratov,
  Volgograd,
  Astrakhan,
  Simferopol,
  Moscow,
  Kaliningrad,
  Bucharest,
  Lisbon,
  Warsaw,
  Chisinau,
  Malta,
  Vilnius,
  Riga,
  Rome,
  Budapest,
  Athens,
  Gibraltar,
  Berlin,
  Paris,
  Helsinki,
  Tallinn,
  Prague,
  Sofia,
  Brussels,
  Minsk,
  Vienna,
  Andorra,
  Tirane,
  Dublin,
  London,
}
```

### TimeZone.Iana.Africa

#### Types

Type declarations included in the TimeZone.Iana.Africa module.

##### TimeZone.Iana.Africa.**City**

```grain
enum City {
  Ceuta,
  Tunis,
  Juba,
  Khartoum,
  Johannesburg,
  SaoTome,
  Lagos,
  Windhoek,
  Maputo,
  ElAaiun,
  Casablanca,
  Tripoli,
  Monrovia,
  Nairobi,
  Bissau,
  Cairo,
  Abidjan,
  Ndjamena,
  Algiers,
}
```

### TimeZone.Iana.Asia

#### Types

Type declarations included in the TimeZone.Iana.Asia module.

##### TimeZone.Iana.Asia.**City**

```grain
enum City {
  Anadyr,
  Kamchatka,
  UstNera,
  Srednekolymsk,
  Magadan,
  Sakhalin,
  Khandyga,
  Vladivostok,
  Yakutsk,
  Chita,
  Irkutsk,
  Krasnoyarsk,
  Novokuznetsk,
  Tomsk,
  Novosibirsk,
  Barnaul,
  Omsk,
  Yekaterinburg,
  HoChiMinh,
  Tashkent,
  Samarkand,
  Dubai,
  Ashgabat,
  Bangkok,
  Dushanbe,
  Damascus,
  Colombo,
  Singapore,
  Riyadh,
  Qatar,
  Manila,
  Hebron,
  Gaza,
  Karachi,
  Kathmandu,
  Ulaanbaatar,
  Hovd,
  Kuching,
  Beirut,
  Pyongyang,
  Seoul,
  Bishkek,
  Oral,
  Atyrau,
  Aqtau,
  Aqtobe,
  Qostanay,
  Qyzylorda,
  Almaty,
  Amman,
  Tokyo,
  Jerusalem,
  Baghdad,
  Tehran,
  Jayapura,
  Makassar,
  Pontianak,
  Jakarta,
  Kolkata,
  Dili,
  Tbilisi,
  Famagusta,
  Nicosia,
  Macau,
  Taipei,
  HongKong,
  Urumqi,
  Shanghai,
  Yangon,
  Thimphu,
  Dhaka,
  Baku,
  Yerevan,
  Kabul,
}
```

### TimeZone.Iana.Australia

#### Types

Type declarations included in the TimeZone.Iana.Australia module.

##### TimeZone.Iana.Australia.**City**

```grain
enum City {
  LordHowe,
  BrokenHill,
  Sydney,
  Melbourne,
  Hobart,
  Adelaide,
  Lindeman,
  Brisbane,
  Eucla,
  Perth,
  Darwin,
}
```

### TimeZone.Iana.Indian

#### Types

Type declarations included in the TimeZone.Iana.Indian module.

##### TimeZone.Iana.Indian.**City**

```grain
enum City {
  Maldives,
  Chagos,
  Mauritius,
}
```

## TimeZone.Etc

### Values

Functions and constants included in the TimeZone.Etc module.

#### TimeZone.Etc.**gmtPlus12**

```grain
gmtPlus12: TimeZone
```

#### TimeZone.Etc.**gmtPlus11**

```grain
gmtPlus11: TimeZone
```

#### TimeZone.Etc.**gmtPlus10**

```grain
gmtPlus10: TimeZone
```

#### TimeZone.Etc.**gmtPlus9**

```grain
gmtPlus9: TimeZone
```

#### TimeZone.Etc.**gmtPlus8**

```grain
gmtPlus8: TimeZone
```

#### TimeZone.Etc.**gmtPlus7**

```grain
gmtPlus7: TimeZone
```

#### TimeZone.Etc.**gmtPlus6**

```grain
gmtPlus6: TimeZone
```

#### TimeZone.Etc.**gmtPlus5**

```grain
gmtPlus5: TimeZone
```

#### TimeZone.Etc.**gmtPlus4**

```grain
gmtPlus4: TimeZone
```

#### TimeZone.Etc.**gmtPlus3**

```grain
gmtPlus3: TimeZone
```

#### TimeZone.Etc.**gmtPlus2**

```grain
gmtPlus2: TimeZone
```

#### TimeZone.Etc.**gmtPlus1**

```grain
gmtPlus1: TimeZone
```

#### TimeZone.Etc.**gmtMinus1**

```grain
gmtMinus1: TimeZone
```

#### TimeZone.Etc.**gmtMinus2**

```grain
gmtMinus2: TimeZone
```

#### TimeZone.Etc.**gmtMinus3**

```grain
gmtMinus3: TimeZone
```

#### TimeZone.Etc.**gmtMinus4**

```grain
gmtMinus4: TimeZone
```

#### TimeZone.Etc.**gmtMinus5**

```grain
gmtMinus5: TimeZone
```

#### TimeZone.Etc.**gmtMinus6**

```grain
gmtMinus6: TimeZone
```

#### TimeZone.Etc.**gmtMinus7**

```grain
gmtMinus7: TimeZone
```

#### TimeZone.Etc.**gmtMinus8**

```grain
gmtMinus8: TimeZone
```

#### TimeZone.Etc.**gmtMinus9**

```grain
gmtMinus9: TimeZone
```

#### TimeZone.Etc.**gmtMinus10**

```grain
gmtMinus10: TimeZone
```

#### TimeZone.Etc.**gmtMinus11**

```grain
gmtMinus11: TimeZone
```

#### TimeZone.Etc.**gmtMinus12**

```grain
gmtMinus12: TimeZone
```

#### TimeZone.Etc.**gmtMinus13**

```grain
gmtMinus13: TimeZone
```

#### TimeZone.Etc.**gmtMinus14**

```grain
gmtMinus14: TimeZone
```

#### TimeZone.Etc.**gmt**

```grain
gmt: TimeZone
```

#### TimeZone.Etc.**utc**

```grain
utc: TimeZone
```

## TimeZone.America

### Values

Functions and constants included in the TimeZone.America module.

#### TimeZone.America.**caracas**

```grain
caracas: TimeZone
```

#### TimeZone.America.**montevideo**

```grain
montevideo: TimeZone
```

#### TimeZone.America.**paramaribo**

```grain
paramaribo: TimeZone
```

#### TimeZone.America.**lima**

```grain
lima: TimeZone
```

#### TimeZone.America.**asuncion**

```grain
asuncion: TimeZone
```

#### TimeZone.America.**guyana**

```grain
guyana: TimeZone
```

#### TimeZone.America.**cayenne**

```grain
cayenne: TimeZone
```

#### TimeZone.America.**guayaquil**

```grain
guayaquil: TimeZone
```

#### TimeZone.America.**bogota**

```grain
bogota: TimeZone
```

#### TimeZone.America.**puntaArenas**

```grain
puntaArenas: TimeZone
```

#### TimeZone.America.**coyhaique**

```grain
coyhaique: TimeZone
```

#### TimeZone.America.**santiago**

```grain
santiago: TimeZone
```

#### TimeZone.America.**rioBranco**

```grain
rioBranco: TimeZone
```

#### TimeZone.America.**eirunepe**

```grain
eirunepe: TimeZone
```

#### TimeZone.America.**manaus**

```grain
manaus: TimeZone
```

#### TimeZone.America.**boaVista**

```grain
boaVista: TimeZone
```

#### TimeZone.America.**portoVelho**

```grain
portoVelho: TimeZone
```

#### TimeZone.America.**cuiaba**

```grain
cuiaba: TimeZone
```

#### TimeZone.America.**campoGrande**

```grain
campoGrande: TimeZone
```

#### TimeZone.America.**saoPaulo**

```grain
saoPaulo: TimeZone
```

#### TimeZone.America.**bahia**

```grain
bahia: TimeZone
```

#### TimeZone.America.**maceio**

```grain
maceio: TimeZone
```

#### TimeZone.America.**araguaina**

```grain
araguaina: TimeZone
```

#### TimeZone.America.**recife**

```grain
recife: TimeZone
```

#### TimeZone.America.**fortaleza**

```grain
fortaleza: TimeZone
```

#### TimeZone.America.**santarem**

```grain
santarem: TimeZone
```

#### TimeZone.America.**belem**

```grain
belem: TimeZone
```

#### TimeZone.America.**noronha**

```grain
noronha: TimeZone
```

#### TimeZone.America.**laPaz**

```grain
laPaz: TimeZone
```

#### TimeZone.America.**grandTurk**

```grain
grandTurk: TimeZone
```

#### TimeZone.America.**miquelon**

```grain
miquelon: TimeZone
```

#### TimeZone.America.**puertoRico**

```grain
puertoRico: TimeZone
```

#### TimeZone.America.**panama**

```grain
panama: TimeZone
```

#### TimeZone.America.**managua**

```grain
managua: TimeZone
```

#### TimeZone.America.**martinique**

```grain
martinique: TimeZone
```

#### TimeZone.America.**jamaica**

```grain
jamaica: TimeZone
```

#### TimeZone.America.**tegucigalpa**

```grain
tegucigalpa: TimeZone
```

#### TimeZone.America.**portAuPrince**

```grain
portAuPrince: TimeZone
```

#### TimeZone.America.**guatemala**

```grain
guatemala: TimeZone
```

#### TimeZone.America.**elSalvador**

```grain
elSalvador: TimeZone
```

#### TimeZone.America.**santoDomingo**

```grain
santoDomingo: TimeZone
```

#### TimeZone.America.**havana**

```grain
havana: TimeZone
```

#### TimeZone.America.**costaRica**

```grain
costaRica: TimeZone
```

#### TimeZone.America.**belize**

```grain
belize: TimeZone
```

#### TimeZone.America.**barbados**

```grain
barbados: TimeZone
```

#### TimeZone.America.**tijuana**

```grain
tijuana: TimeZone
```

#### TimeZone.America.**bahiaBanderas**

```grain
bahiaBanderas: TimeZone
```

#### TimeZone.America.**mazatlan**

```grain
mazatlan: TimeZone
```

#### TimeZone.America.**hermosillo**

```grain
hermosillo: TimeZone
```

#### TimeZone.America.**chihuahua**

```grain
chihuahua: TimeZone
```

#### TimeZone.America.**ojinaga**

```grain
ojinaga: TimeZone
```

#### TimeZone.America.**ciudadJuarez**

```grain
ciudadJuarez: TimeZone
```

#### TimeZone.America.**mexicoCity**

```grain
mexicoCity: TimeZone
```

#### TimeZone.America.**monterrey**

```grain
monterrey: TimeZone
```

#### TimeZone.America.**matamoros**

```grain
matamoros: TimeZone
```

#### TimeZone.America.**merida**

```grain
merida: TimeZone
```

#### TimeZone.America.**cancun**

```grain
cancun: TimeZone
```

#### TimeZone.America.**dawson**

```grain
dawson: TimeZone
```

#### TimeZone.America.**whitehorse**

```grain
whitehorse: TimeZone
```

#### TimeZone.America.**inuvik**

```grain
inuvik: TimeZone
```

#### TimeZone.America.**cambridgeBay**

```grain
cambridgeBay: TimeZone
```

#### TimeZone.America.**rankinInlet**

```grain
rankinInlet: TimeZone
```

#### TimeZone.America.**resolute**

```grain
resolute: TimeZone
```

#### TimeZone.America.**iqaluit**

```grain
iqaluit: TimeZone
```

#### TimeZone.America.**fortNelson**

```grain
fortNelson: TimeZone
```

#### TimeZone.America.**dawsonCreek**

```grain
dawsonCreek: TimeZone
```

#### TimeZone.America.**vancouver**

```grain
vancouver: TimeZone
```

#### TimeZone.America.**edmonton**

```grain
edmonton: TimeZone
```

#### TimeZone.America.**swiftCurrent**

```grain
swiftCurrent: TimeZone
```

#### TimeZone.America.**regina**

```grain
regina: TimeZone
```

#### TimeZone.America.**winnipeg**

```grain
winnipeg: TimeZone
```

#### TimeZone.America.**toronto**

```grain
toronto: TimeZone
```

#### TimeZone.America.**moncton**

```grain
moncton: TimeZone
```

#### TimeZone.America.**glaceBay**

```grain
glaceBay: TimeZone
```

#### TimeZone.America.**halifax**

```grain
halifax: TimeZone
```

#### TimeZone.America.**gooseBay**

```grain
gooseBay: TimeZone
```

#### TimeZone.America.**stJohns**

```grain
stJohns: TimeZone
```

#### TimeZone.America.**menominee**

```grain
menominee: TimeZone
```

#### TimeZone.America.**detroit**

```grain
detroit: TimeZone
```

#### TimeZone.America.**boise**

```grain
boise: TimeZone
```

#### TimeZone.America.**phoenix**

```grain
phoenix: TimeZone
```

#### TimeZone.America.**adak**

```grain
adak: TimeZone
```

#### TimeZone.America.**nome**

```grain
nome: TimeZone
```

#### TimeZone.America.**anchorage**

```grain
anchorage: TimeZone
```

#### TimeZone.America.**yakutat**

```grain
yakutat: TimeZone
```

#### TimeZone.America.**metlakatla**

```grain
metlakatla: TimeZone
```

#### TimeZone.America.**sitka**

```grain
sitka: TimeZone
```

#### TimeZone.America.**juneau**

```grain
juneau: TimeZone
```

#### TimeZone.America.**losAngeles**

```grain
losAngeles: TimeZone
```

#### TimeZone.America.**denver**

```grain
denver: TimeZone
```

#### TimeZone.America.**chicago**

```grain
chicago: TimeZone
```

#### TimeZone.America.**newYork**

```grain
newYork: TimeZone
```

#### TimeZone.America.**thule**

```grain
thule: TimeZone
```

#### TimeZone.America.**nuuk**

```grain
nuuk: TimeZone
```

#### TimeZone.America.**scoresbysund**

```grain
scoresbysund: TimeZone
```

#### TimeZone.America.**danmarkshavn**

```grain
danmarkshavn: TimeZone
```

### TimeZone.America.Argentina

#### Values

Functions and constants included in the TimeZone.America.Argentina module.

##### TimeZone.America.Argentina.**ushuaia**

```grain
ushuaia: TimeZone
```

##### TimeZone.America.Argentina.**rioGallegos**

```grain
rioGallegos: TimeZone
```

##### TimeZone.America.Argentina.**sanLuis**

```grain
sanLuis: TimeZone
```

##### TimeZone.America.Argentina.**mendoza**

```grain
mendoza: TimeZone
```

##### TimeZone.America.Argentina.**catamarca**

```grain
catamarca: TimeZone
```

##### TimeZone.America.Argentina.**jujuy**

```grain
jujuy: TimeZone
```

##### TimeZone.America.Argentina.**sanJuan**

```grain
sanJuan: TimeZone
```

##### TimeZone.America.Argentina.**laRioja**

```grain
laRioja: TimeZone
```

##### TimeZone.America.Argentina.**tucuman**

```grain
tucuman: TimeZone
```

##### TimeZone.America.Argentina.**salta**

```grain
salta: TimeZone
```

##### TimeZone.America.Argentina.**cordoba**

```grain
cordoba: TimeZone
```

##### TimeZone.America.Argentina.**buenosAires**

```grain
buenosAires: TimeZone
```

### TimeZone.America.Kentucky

#### Values

Functions and constants included in the TimeZone.America.Kentucky module.

##### TimeZone.America.Kentucky.**monticello**

```grain
monticello: TimeZone
```

##### TimeZone.America.Kentucky.**louisville**

```grain
louisville: TimeZone
```

### TimeZone.America.Indiana

#### Values

Functions and constants included in the TimeZone.America.Indiana module.

##### TimeZone.America.Indiana.**vevay**

```grain
vevay: TimeZone
```

##### TimeZone.America.Indiana.**winamac**

```grain
winamac: TimeZone
```

##### TimeZone.America.Indiana.**knox**

```grain
knox: TimeZone
```

##### TimeZone.America.Indiana.**petersburg**

```grain
petersburg: TimeZone
```

##### TimeZone.America.Indiana.**tellCity**

```grain
tellCity: TimeZone
```

##### TimeZone.America.Indiana.**vincennes**

```grain
vincennes: TimeZone
```

##### TimeZone.America.Indiana.**marengo**

```grain
marengo: TimeZone
```

##### TimeZone.America.Indiana.**indianapolis**

```grain
indianapolis: TimeZone
```

### TimeZone.America.NorthDakota

#### Values

Functions and constants included in the TimeZone.America.NorthDakota module.

##### TimeZone.America.NorthDakota.**beulah**

```grain
beulah: TimeZone
```

##### TimeZone.America.NorthDakota.**newSalem**

```grain
newSalem: TimeZone
```

##### TimeZone.America.NorthDakota.**center**

```grain
center: TimeZone
```

## TimeZone.Atlantic

### Values

Functions and constants included in the TimeZone.Atlantic module.

#### TimeZone.Atlantic.**southGeorgia**

```grain
southGeorgia: TimeZone
```

#### TimeZone.Atlantic.**stanley**

```grain
stanley: TimeZone
```

#### TimeZone.Atlantic.**bermuda**

```grain
bermuda: TimeZone
```

#### TimeZone.Atlantic.**canary**

```grain
canary: TimeZone
```

#### TimeZone.Atlantic.**madeira**

```grain
madeira: TimeZone
```

#### TimeZone.Atlantic.**azores**

```grain
azores: TimeZone
```

#### TimeZone.Atlantic.**faroe**

```grain
faroe: TimeZone
```

#### TimeZone.Atlantic.**capeVerde**

```grain
capeVerde: TimeZone
```

## TimeZone.Pacific

### Values

Functions and constants included in the TimeZone.Pacific module.

#### TimeZone.Pacific.**galapagos**

```grain
galapagos: TimeZone
```

#### TimeZone.Pacific.**easter**

```grain
easter: TimeZone
```

#### TimeZone.Pacific.**honolulu**

```grain
honolulu: TimeZone
```

#### TimeZone.Pacific.**efate**

```grain
efate: TimeZone
```

#### TimeZone.Pacific.**tongatapu**

```grain
tongatapu: TimeZone
```

#### TimeZone.Pacific.**fakaofo**

```grain
fakaofo: TimeZone
```

#### TimeZone.Pacific.**guadalcanal**

```grain
guadalcanal: TimeZone
```

#### TimeZone.Pacific.**apia**

```grain
apia: TimeZone
```

#### TimeZone.Pacific.**pagoPago**

```grain
pagoPago: TimeZone
```

#### TimeZone.Pacific.**pitcairn**

```grain
pitcairn: TimeZone
```

#### TimeZone.Pacific.**bougainville**

```grain
bougainville: TimeZone
```

#### TimeZone.Pacific.**portMoresby**

```grain
portMoresby: TimeZone
```

#### TimeZone.Pacific.**palau**

```grain
palau: TimeZone
```

#### TimeZone.Pacific.**norfolk**

```grain
norfolk: TimeZone
```

#### TimeZone.Pacific.**niue**

```grain
niue: TimeZone
```

#### TimeZone.Pacific.**rarotonga**

```grain
rarotonga: TimeZone
```

#### TimeZone.Pacific.**chatham**

```grain
chatham: TimeZone
```

#### TimeZone.Pacific.**auckland**

```grain
auckland: TimeZone
```

#### TimeZone.Pacific.**noumea**

```grain
noumea: TimeZone
```

#### TimeZone.Pacific.**nauru**

```grain
nauru: TimeZone
```

#### TimeZone.Pacific.**kosrae**

```grain
kosrae: TimeZone
```

#### TimeZone.Pacific.**kwajalein**

```grain
kwajalein: TimeZone
```

#### TimeZone.Pacific.**kiritimati**

```grain
kiritimati: TimeZone
```

#### TimeZone.Pacific.**kanton**

```grain
kanton: TimeZone
```

#### TimeZone.Pacific.**tarawa**

```grain
tarawa: TimeZone
```

#### TimeZone.Pacific.**guam**

```grain
guam: TimeZone
```

#### TimeZone.Pacific.**tahiti**

```grain
tahiti: TimeZone
```

#### TimeZone.Pacific.**marquesas**

```grain
marquesas: TimeZone
```

#### TimeZone.Pacific.**gambier**

```grain
gambier: TimeZone
```

#### TimeZone.Pacific.**fiji**

```grain
fiji: TimeZone
```

## TimeZone.Antarctica

### Values

Functions and constants included in the TimeZone.Antarctica module.

#### TimeZone.Antarctica.**palmer**

```grain
palmer: TimeZone
```

#### TimeZone.Antarctica.**macquarie**

```grain
macquarie: TimeZone
```

#### TimeZone.Antarctica.**rothera**

```grain
rothera: TimeZone
```

#### TimeZone.Antarctica.**vostok**

```grain
vostok: TimeZone
```

#### TimeZone.Antarctica.**troll**

```grain
troll: TimeZone
```

#### TimeZone.Antarctica.**mawson**

```grain
mawson: TimeZone
```

#### TimeZone.Antarctica.**davis**

```grain
davis: TimeZone
```

#### TimeZone.Antarctica.**casey**

```grain
casey: TimeZone
```

## TimeZone.Europe

### Values

Functions and constants included in the TimeZone.Europe module.

#### TimeZone.Europe.**kyiv**

```grain
kyiv: TimeZone
```

#### TimeZone.Europe.**istanbul**

```grain
istanbul: TimeZone
```

#### TimeZone.Europe.**zurich**

```grain
zurich: TimeZone
```

#### TimeZone.Europe.**madrid**

```grain
madrid: TimeZone
```

#### TimeZone.Europe.**belgrade**

```grain
belgrade: TimeZone
```

#### TimeZone.Europe.**ulyanovsk**

```grain
ulyanovsk: TimeZone
```

#### TimeZone.Europe.**samara**

```grain
samara: TimeZone
```

#### TimeZone.Europe.**kirov**

```grain
kirov: TimeZone
```

#### TimeZone.Europe.**saratov**

```grain
saratov: TimeZone
```

#### TimeZone.Europe.**volgograd**

```grain
volgograd: TimeZone
```

#### TimeZone.Europe.**astrakhan**

```grain
astrakhan: TimeZone
```

#### TimeZone.Europe.**simferopol**

```grain
simferopol: TimeZone
```

#### TimeZone.Europe.**moscow**

```grain
moscow: TimeZone
```

#### TimeZone.Europe.**kaliningrad**

```grain
kaliningrad: TimeZone
```

#### TimeZone.Europe.**bucharest**

```grain
bucharest: TimeZone
```

#### TimeZone.Europe.**lisbon**

```grain
lisbon: TimeZone
```

#### TimeZone.Europe.**warsaw**

```grain
warsaw: TimeZone
```

#### TimeZone.Europe.**chisinau**

```grain
chisinau: TimeZone
```

#### TimeZone.Europe.**malta**

```grain
malta: TimeZone
```

#### TimeZone.Europe.**vilnius**

```grain
vilnius: TimeZone
```

#### TimeZone.Europe.**riga**

```grain
riga: TimeZone
```

#### TimeZone.Europe.**rome**

```grain
rome: TimeZone
```

#### TimeZone.Europe.**budapest**

```grain
budapest: TimeZone
```

#### TimeZone.Europe.**athens**

```grain
athens: TimeZone
```

#### TimeZone.Europe.**gibraltar**

```grain
gibraltar: TimeZone
```

#### TimeZone.Europe.**berlin**

```grain
berlin: TimeZone
```

#### TimeZone.Europe.**paris**

```grain
paris: TimeZone
```

#### TimeZone.Europe.**helsinki**

```grain
helsinki: TimeZone
```

#### TimeZone.Europe.**tallinn**

```grain
tallinn: TimeZone
```

#### TimeZone.Europe.**prague**

```grain
prague: TimeZone
```

#### TimeZone.Europe.**sofia**

```grain
sofia: TimeZone
```

#### TimeZone.Europe.**brussels**

```grain
brussels: TimeZone
```

#### TimeZone.Europe.**minsk**

```grain
minsk: TimeZone
```

#### TimeZone.Europe.**vienna**

```grain
vienna: TimeZone
```

#### TimeZone.Europe.**andorra**

```grain
andorra: TimeZone
```

#### TimeZone.Europe.**tirane**

```grain
tirane: TimeZone
```

#### TimeZone.Europe.**dublin**

```grain
dublin: TimeZone
```

#### TimeZone.Europe.**london**

```grain
london: TimeZone
```

## TimeZone.Africa

### Values

Functions and constants included in the TimeZone.Africa module.

#### TimeZone.Africa.**ceuta**

```grain
ceuta: TimeZone
```

#### TimeZone.Africa.**tunis**

```grain
tunis: TimeZone
```

#### TimeZone.Africa.**juba**

```grain
juba: TimeZone
```

#### TimeZone.Africa.**khartoum**

```grain
khartoum: TimeZone
```

#### TimeZone.Africa.**johannesburg**

```grain
johannesburg: TimeZone
```

#### TimeZone.Africa.**saoTome**

```grain
saoTome: TimeZone
```

#### TimeZone.Africa.**lagos**

```grain
lagos: TimeZone
```

#### TimeZone.Africa.**windhoek**

```grain
windhoek: TimeZone
```

#### TimeZone.Africa.**maputo**

```grain
maputo: TimeZone
```

#### TimeZone.Africa.**elAaiun**

```grain
elAaiun: TimeZone
```

#### TimeZone.Africa.**casablanca**

```grain
casablanca: TimeZone
```

#### TimeZone.Africa.**tripoli**

```grain
tripoli: TimeZone
```

#### TimeZone.Africa.**monrovia**

```grain
monrovia: TimeZone
```

#### TimeZone.Africa.**nairobi**

```grain
nairobi: TimeZone
```

#### TimeZone.Africa.**bissau**

```grain
bissau: TimeZone
```

#### TimeZone.Africa.**cairo**

```grain
cairo: TimeZone
```

#### TimeZone.Africa.**abidjan**

```grain
abidjan: TimeZone
```

#### TimeZone.Africa.**ndjamena**

```grain
ndjamena: TimeZone
```

#### TimeZone.Africa.**algiers**

```grain
algiers: TimeZone
```

## TimeZone.Asia

### Values

Functions and constants included in the TimeZone.Asia module.

#### TimeZone.Asia.**anadyr**

```grain
anadyr: TimeZone
```

#### TimeZone.Asia.**kamchatka**

```grain
kamchatka: TimeZone
```

#### TimeZone.Asia.**ustNera**

```grain
ustNera: TimeZone
```

#### TimeZone.Asia.**srednekolymsk**

```grain
srednekolymsk: TimeZone
```

#### TimeZone.Asia.**magadan**

```grain
magadan: TimeZone
```

#### TimeZone.Asia.**sakhalin**

```grain
sakhalin: TimeZone
```

#### TimeZone.Asia.**khandyga**

```grain
khandyga: TimeZone
```

#### TimeZone.Asia.**vladivostok**

```grain
vladivostok: TimeZone
```

#### TimeZone.Asia.**yakutsk**

```grain
yakutsk: TimeZone
```

#### TimeZone.Asia.**chita**

```grain
chita: TimeZone
```

#### TimeZone.Asia.**irkutsk**

```grain
irkutsk: TimeZone
```

#### TimeZone.Asia.**krasnoyarsk**

```grain
krasnoyarsk: TimeZone
```

#### TimeZone.Asia.**novokuznetsk**

```grain
novokuznetsk: TimeZone
```

#### TimeZone.Asia.**tomsk**

```grain
tomsk: TimeZone
```

#### TimeZone.Asia.**novosibirsk**

```grain
novosibirsk: TimeZone
```

#### TimeZone.Asia.**barnaul**

```grain
barnaul: TimeZone
```

#### TimeZone.Asia.**omsk**

```grain
omsk: TimeZone
```

#### TimeZone.Asia.**yekaterinburg**

```grain
yekaterinburg: TimeZone
```

#### TimeZone.Asia.**hoChiMinh**

```grain
hoChiMinh: TimeZone
```

#### TimeZone.Asia.**tashkent**

```grain
tashkent: TimeZone
```

#### TimeZone.Asia.**samarkand**

```grain
samarkand: TimeZone
```

#### TimeZone.Asia.**dubai**

```grain
dubai: TimeZone
```

#### TimeZone.Asia.**ashgabat**

```grain
ashgabat: TimeZone
```

#### TimeZone.Asia.**bangkok**

```grain
bangkok: TimeZone
```

#### TimeZone.Asia.**dushanbe**

```grain
dushanbe: TimeZone
```

#### TimeZone.Asia.**damascus**

```grain
damascus: TimeZone
```

#### TimeZone.Asia.**colombo**

```grain
colombo: TimeZone
```

#### TimeZone.Asia.**singapore**

```grain
singapore: TimeZone
```

#### TimeZone.Asia.**riyadh**

```grain
riyadh: TimeZone
```

#### TimeZone.Asia.**qatar**

```grain
qatar: TimeZone
```

#### TimeZone.Asia.**manila**

```grain
manila: TimeZone
```

#### TimeZone.Asia.**hebron**

```grain
hebron: TimeZone
```

#### TimeZone.Asia.**gaza**

```grain
gaza: TimeZone
```

#### TimeZone.Asia.**karachi**

```grain
karachi: TimeZone
```

#### TimeZone.Asia.**kathmandu**

```grain
kathmandu: TimeZone
```

#### TimeZone.Asia.**ulaanbaatar**

```grain
ulaanbaatar: TimeZone
```

#### TimeZone.Asia.**hovd**

```grain
hovd: TimeZone
```

#### TimeZone.Asia.**kuching**

```grain
kuching: TimeZone
```

#### TimeZone.Asia.**beirut**

```grain
beirut: TimeZone
```

#### TimeZone.Asia.**pyongyang**

```grain
pyongyang: TimeZone
```

#### TimeZone.Asia.**seoul**

```grain
seoul: TimeZone
```

#### TimeZone.Asia.**bishkek**

```grain
bishkek: TimeZone
```

#### TimeZone.Asia.**oral**

```grain
oral: TimeZone
```

#### TimeZone.Asia.**atyrau**

```grain
atyrau: TimeZone
```

#### TimeZone.Asia.**aqtau**

```grain
aqtau: TimeZone
```

#### TimeZone.Asia.**aqtobe**

```grain
aqtobe: TimeZone
```

#### TimeZone.Asia.**qostanay**

```grain
qostanay: TimeZone
```

#### TimeZone.Asia.**qyzylorda**

```grain
qyzylorda: TimeZone
```

#### TimeZone.Asia.**almaty**

```grain
almaty: TimeZone
```

#### TimeZone.Asia.**amman**

```grain
amman: TimeZone
```

#### TimeZone.Asia.**tokyo**

```grain
tokyo: TimeZone
```

#### TimeZone.Asia.**jerusalem**

```grain
jerusalem: TimeZone
```

#### TimeZone.Asia.**baghdad**

```grain
baghdad: TimeZone
```

#### TimeZone.Asia.**tehran**

```grain
tehran: TimeZone
```

#### TimeZone.Asia.**jayapura**

```grain
jayapura: TimeZone
```

#### TimeZone.Asia.**makassar**

```grain
makassar: TimeZone
```

#### TimeZone.Asia.**pontianak**

```grain
pontianak: TimeZone
```

#### TimeZone.Asia.**jakarta**

```grain
jakarta: TimeZone
```

#### TimeZone.Asia.**kolkata**

```grain
kolkata: TimeZone
```

#### TimeZone.Asia.**dili**

```grain
dili: TimeZone
```

#### TimeZone.Asia.**tbilisi**

```grain
tbilisi: TimeZone
```

#### TimeZone.Asia.**famagusta**

```grain
famagusta: TimeZone
```

#### TimeZone.Asia.**nicosia**

```grain
nicosia: TimeZone
```

#### TimeZone.Asia.**macau**

```grain
macau: TimeZone
```

#### TimeZone.Asia.**taipei**

```grain
taipei: TimeZone
```

#### TimeZone.Asia.**hongKong**

```grain
hongKong: TimeZone
```

#### TimeZone.Asia.**urumqi**

```grain
urumqi: TimeZone
```

#### TimeZone.Asia.**shanghai**

```grain
shanghai: TimeZone
```

#### TimeZone.Asia.**yangon**

```grain
yangon: TimeZone
```

#### TimeZone.Asia.**thimphu**

```grain
thimphu: TimeZone
```

#### TimeZone.Asia.**dhaka**

```grain
dhaka: TimeZone
```

#### TimeZone.Asia.**baku**

```grain
baku: TimeZone
```

#### TimeZone.Asia.**yerevan**

```grain
yerevan: TimeZone
```

#### TimeZone.Asia.**kabul**

```grain
kabul: TimeZone
```

## TimeZone.Australia

### Values

Functions and constants included in the TimeZone.Australia module.

#### TimeZone.Australia.**lordHowe**

```grain
lordHowe: TimeZone
```

#### TimeZone.Australia.**brokenHill**

```grain
brokenHill: TimeZone
```

#### TimeZone.Australia.**sydney**

```grain
sydney: TimeZone
```

#### TimeZone.Australia.**melbourne**

```grain
melbourne: TimeZone
```

#### TimeZone.Australia.**hobart**

```grain
hobart: TimeZone
```

#### TimeZone.Australia.**adelaide**

```grain
adelaide: TimeZone
```

#### TimeZone.Australia.**lindeman**

```grain
lindeman: TimeZone
```

#### TimeZone.Australia.**brisbane**

```grain
brisbane: TimeZone
```

#### TimeZone.Australia.**eucla**

```grain
eucla: TimeZone
```

#### TimeZone.Australia.**perth**

```grain
perth: TimeZone
```

#### TimeZone.Australia.**darwin**

```grain
darwin: TimeZone
```

## TimeZone.Indian

### Values

Functions and constants included in the TimeZone.Indian module.

#### TimeZone.Indian.**maldives**

```grain
maldives: TimeZone
```

#### TimeZone.Indian.**chagos**

```grain
chagos: TimeZone
```

#### TimeZone.Indian.**mauritius**

```grain
mauritius: TimeZone
```

