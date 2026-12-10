import * as isoly from "./index.ts"

describe("isoly root", () => {
	it("exports every module, CurrencyCode and the deprecated isoly namespace", () =>
		expect(Object.keys(isoly).sort()).toEqual([
			"Address",
			"CallingCode",
			"CountryCode",
			"Currency",
			"CurrencyCode",
			"Date",
			"DateRange",
			"DateSpan",
			"DateTime",
			"DayOfWeek",
			"Encoding",
			"Language",
			"Locale",
			"Month",
			"Time",
			"TimeRange",
			"TimeSpan",
			"TimeZone",
			"Week",
			"isoly",
		]))
	it("keeps the deprecated isoly namespace pointing at the same modules", () => {
		expect(isoly.isoly.Currency).toBe(isoly.Currency)
		expect(isoly.isoly.DateTime).toBe(isoly.DateTime)
	})
	it("keeps CurrencyCode as an alias of Currency.Code", () => expect(isoly.CurrencyCode).toBe(isoly.Currency.Code))
	it("uses module names as types, also through the deprecated namespace", () => {
		const currency: isoly.Currency = "SEK"
		const old: isoly.isoly.Currency = currency
		const code: isoly.CurrencyCode = "752"
		expect([isoly.Currency.is(currency), isoly.Currency.is(old), isoly.CurrencyCode.is(code)]).toEqual([
			true,
			true,
			true,
		])
	})
})
