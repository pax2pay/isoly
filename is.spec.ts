import * as isoly from "./index.ts"

type Namespace = { is: (value: unknown) => boolean; values?: unknown }
function namespaces(): [string, Namespace][] {
	const result: [string, Namespace][] = []
	const seen = new Set<unknown>()
	const visit = (path: string, value: unknown): void => {
		if (typeof value != "object" || value === null || seen.has(value)) {
			return
		}
		seen.add(value)
		if (typeof (value as Namespace).is == "function") {
			result.push([path, value as Namespace])
		}
		for (const key of Object.keys(value).sort()) {
			if (/^[A-Z]/.test(key)) {
				visit(path ? `${path}.${key}` : key, (value as Record<string, unknown>)[key])
			}
		}
	}
	visit("", isoly)
	return result
}
const label = (value: unknown): string =>
	value === undefined || Number.isNaN(value) || value === Infinity ? String(value) : JSON.stringify(value)
const corpus: [string, unknown][] = [
	...[
		undefined,
		null,
		true,
		...[0, 1, 12, 23, 31, 53, 59, 60, 752, 999, 2026, -1, 1.5, NaN, Infinity],
		...["", "SEK", "sek", "752", "SE", "GB", "SWE", "en", "sv-SE", "en-GB", "Europe/Stockholm", "+01:00", "Z"],
		...["utf-8", "+46", "00", "01", "12", "23", "24", "31", "32", "59", "60", "000", "999", "2026", "26"],
		...["2026-12", "2026-13", "2026-12-10", "2026-02-30", "2026-12-10T12", "2026-12-10T12:34"],
		...["2026-12-10T12:34:56.789", "2026-12-10T12:34:56.789Z", "2026-12-10T12:34:56.789+01:00"],
		...["12:34", "12:34:56", "12:34:56.789", "23:59:60", "12:34:60", "2020-W53", "2026-W53", "2026-W50"],
		...["monday", "Monday"],
	].map((value): [string, unknown] => [label(value), value]),
	["{}", {}],
	["array", []],
	["date object", new globalThis.Date(0)],
	["date span", { years: 1, months: 2, days: 3 }],
	["string field", { years: "1" }],
	["null field", { years: null }],
	["null hours", { hours: null }],
	["null county", { countryCode: "DE", street: "Straße 1", zipCode: "10115", city: "Berlin", county: null }],
	["NaN field", { days: NaN }],
	["Infinity field", { days: Infinity }],
	["time span", { hours: 1, minutes: 2, seconds: 3, milliseconds: 4 }],
	["extra key", { hours: 1, extra: true }],
	["zone", { zone: "+01:00" }],
	["bad zone", { zone: "+1" }],
	["week parts", { year: 2026, week: 50 }],
	["bad week parts", { year: 2026, week: 54 }],
	["date range", { start: "2026-12-01", end: "2026-12-10" }],
	["half date range", { start: "2026-12-01" }],
	["time range", { start: "2026-12-01T00:00:00.000Z", end: "2026-12-10T00:00:00.000Z" }],
	["SE address", { countryCode: "SE", street: "Gatan 1", zipCode: "123 45", city: "Stockholm" }],
	["GB address", { countryCode: "GB", street: "High Street", building: "1", zipCode: "SW1A 1AA", city: "London" }],
	["generic address", { countryCode: "DE", street: "Straße 1", zipCode: "10115", city: "Berlin", state: "Berlin" }],
	["number zip", { countryCode: "SE", street: "Gatan 1", zipCode: 12345, city: "Stockholm" }],
]

describe("is", () => {
	it("gives the recorded answer for every sample", () =>
		expect(
			Object.fromEntries(
				namespaces().map(([path, namespace]) => {
					const is = namespace.is
					return [path, corpus.filter(([, value]) => is(value)).map(([label]) => label)]
				})
			)
		).toMatchSnapshot())
	it("accepts every listed value", () => {
		for (const [path, namespace] of namespaces()) {
			const is = namespace.is
			if (Array.isArray(namespace.values)) {
				expect(
					namespace.values.filter(value => !is(value)),
					path
				).toEqual([])
			}
		}
	})
	it("has a passing sample for every type", () =>
		expect(
			namespaces()
				.filter(([, namespace]) => {
					const is = namespace.is
					return !Array.isArray(namespace.values) && !corpus.some(([, value]) => is(value))
				})
				.map(([path]) => path)
		).toEqual([]))
	it("has no flaw", () =>
		expect(
			namespaces()
				.filter(([, namespace]) => "flaw" in namespace)
				.map(([path]) => path)
		).toEqual([]))
	it("rejects null in optional fields", () => {
		expect(isoly.DateSpan.is({ years: null })).toBe(false)
		expect(isoly.Date.Numeric.is({ days: null })).toBe(false)
		expect(isoly.TimeSpan.is({ hours: null })).toBe(false)
		expect(isoly.Time.Numeric.is({ hours: null })).toBe(false)
		expect(
			isoly.Address.Generic.is({
				countryCode: "DE",
				street: "Straße 1",
				zipCode: "10115",
				city: "Berlin",
				county: null,
			})
		).toBe(false)
	})
})
