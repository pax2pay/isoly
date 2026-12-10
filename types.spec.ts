import * as zod from "zod"
import * as z from "zod/mini"
import * as isoly from "./index.ts"

// expect-type's toEqualTypeOf compares unions member by member, which hangs on Date.Year's 10,000 members
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

describe("isoly types", () => {
	it("infers the isoly type from every schema", () => {
		expectTypeOf<Equal<z.infer<typeof isoly.Address.type>, isoly.Address>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Address.GB.type>, isoly.Address.GB>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Address.Generic.type>, isoly.Address.Generic>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Address.SE.type>, isoly.Address.SE>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.CallingCode.type>, isoly.CallingCode>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.CountryCode.type>, isoly.CountryCode>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.CountryCode.Alpha2.type>, isoly.CountryCode.Alpha2>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.CountryCode.Alpha3.type>, isoly.CountryCode.Alpha3>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.infer<typeof isoly.CountryCode.Numeric.type>, isoly.CountryCode.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Currency.type>, isoly.Currency>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Currency.Code.type>, isoly.Currency.Code>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Date.type>, isoly.Date>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Date.Day.type>, isoly.Date.Day>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Date.Day.Numeric.type>, isoly.Date.Day.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Date.Month.type>, isoly.Date.Month>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Date.Month.Numeric.type>, isoly.Date.Month.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Date.Numeric.type>, isoly.Date.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.DateRange.type>, isoly.DateRange>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.DateSpan.type>, isoly.DateSpan>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.DateTime.type>, isoly.DateTime>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.DateTime.Numeric.type>, isoly.DateTime.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Date.Year.type>, isoly.Date.Year>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Date.Year.Numeric.type>, isoly.Date.Year.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.DayOfWeek.type>, isoly.DayOfWeek>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.DayOfWeek.Numeric.type>, isoly.DayOfWeek.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Encoding.type>, isoly.Encoding>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Language.type>, isoly.Language>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Locale.type>, isoly.Locale>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Month.type>, isoly.Month>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Time.type>, isoly.Time>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Time.Hour.type>, isoly.Time.Hour>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Time.Hour.Numeric.type>, isoly.Time.Hour.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Time.Millisecond.type>, isoly.Time.Millisecond>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.infer<typeof isoly.Time.Millisecond.Numeric.type>, isoly.Time.Millisecond.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Time.Minute.type>, isoly.Time.Minute>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.infer<typeof isoly.Time.Minute.Numeric.type>, isoly.Time.Minute.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Time.Numeric.type>, isoly.Time.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Time.Precision.type>, isoly.Time.Precision>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.TimeRange.type>, isoly.TimeRange>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Time.Second.type>, isoly.Time.Second>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.infer<typeof isoly.Time.Second.Numeric.type>, isoly.Time.Second.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.TimeSpan.type>, isoly.TimeSpan>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.TimeZone.type>, isoly.TimeZone>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.TimeZone.Offset.type>, isoly.TimeZone.Offset>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Week.type>, isoly.Week>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Week.Number.type>, isoly.Week.Number>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.infer<typeof isoly.Week.Number.Numeric.type>, isoly.Week.Number.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.infer<typeof isoly.Week.Parts.type>, isoly.Week.Parts>>().toEqualTypeOf<true>()
	})
	it("accepts the isoly type as input to every schema", () => {
		expectTypeOf<Equal<z.input<typeof isoly.Address.type>, isoly.Address>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Address.GB.type>, isoly.Address.GB>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Address.Generic.type>, isoly.Address.Generic>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Address.SE.type>, isoly.Address.SE>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.CallingCode.type>, isoly.CallingCode>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.CountryCode.type>, isoly.CountryCode>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.CountryCode.Alpha2.type>, isoly.CountryCode.Alpha2>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.CountryCode.Alpha3.type>, isoly.CountryCode.Alpha3>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.input<typeof isoly.CountryCode.Numeric.type>, isoly.CountryCode.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Currency.type>, isoly.Currency>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Currency.Code.type>, isoly.Currency.Code>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Date.type>, isoly.Date>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Date.Day.type>, isoly.Date.Day>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Date.Day.Numeric.type>, isoly.Date.Day.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Date.Month.type>, isoly.Date.Month>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Date.Month.Numeric.type>, isoly.Date.Month.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Date.Numeric.type>, isoly.Date.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.DateRange.type>, isoly.DateRange>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.DateSpan.type>, isoly.DateSpan>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.DateTime.type>, isoly.DateTime>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.DateTime.Numeric.type>, isoly.DateTime.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Date.Year.type>, isoly.Date.Year>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Date.Year.Numeric.type>, isoly.Date.Year.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.DayOfWeek.type>, isoly.DayOfWeek>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.DayOfWeek.Numeric.type>, isoly.DayOfWeek.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Encoding.type>, isoly.Encoding>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Language.type>, isoly.Language>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Locale.type>, isoly.Locale>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Month.type>, isoly.Month>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Time.type>, isoly.Time>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Time.Hour.type>, isoly.Time.Hour>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Time.Hour.Numeric.type>, isoly.Time.Hour.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Time.Millisecond.type>, isoly.Time.Millisecond>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.input<typeof isoly.Time.Millisecond.Numeric.type>, isoly.Time.Millisecond.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Time.Minute.type>, isoly.Time.Minute>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.input<typeof isoly.Time.Minute.Numeric.type>, isoly.Time.Minute.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Time.Numeric.type>, isoly.Time.Numeric>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Time.Precision.type>, isoly.Time.Precision>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.TimeRange.type>, isoly.TimeRange>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Time.Second.type>, isoly.Time.Second>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.input<typeof isoly.Time.Second.Numeric.type>, isoly.Time.Second.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.TimeSpan.type>, isoly.TimeSpan>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.TimeZone.type>, isoly.TimeZone>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.TimeZone.Offset.type>, isoly.TimeZone.Offset>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Week.type>, isoly.Week>>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Week.Number.type>, isoly.Week.Number>>().toEqualTypeOf<true>()
		expectTypeOf<
			Equal<z.input<typeof isoly.Week.Number.Numeric.type>, isoly.Week.Number.Numeric>
		>().toEqualTypeOf<true>()
		expectTypeOf<Equal<z.input<typeof isoly.Week.Parts.type>, isoly.Week.Parts>>().toEqualTypeOf<true>()
	})
	it("keeps every field when parsing a union", () => {
		const address = { countryCode: "GB", street: "High Street", building: "1", zipCode: "SW1A 1AA", city: "London" }
		const numeric = { years: 1, months: 2, days: 3, hours: 4, minutes: 5, zone: "+01:00" }
		expect(isoly.Address.type.parse(address)).toEqual(address)
		expect(isoly.DateTime.Numeric.type.parse(numeric)).toEqual(numeric)
		expect(zod.object({ address: isoly.Address.type }).parse({ address })).toEqual({ address })
	})
	it("rejects an address that matches no member", () =>
		expect(isoly.Address.type.safeParse({ countryCode: "GB", street: "High Street" }).success).toBe(false))
	it("works inside classic zod schemas", () => {
		const schema = zod.object({ currency: isoly.Currency.type, span: zod.optional(isoly.TimeSpan.type) })
		expectTypeOf<zod.infer<typeof schema>>().toEqualTypeOf<{ currency: isoly.Currency; span?: isoly.TimeSpan }>()
		expect(schema.safeParse({ currency: "SEK", span: { hours: 1 } }).success).toBe(true)
		expect(schema.safeParse({ currency: "sek" }).success).toBe(false)
	})
})
