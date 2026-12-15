import * as zod from "zod/mini"
import { Numeric as DayNumeric } from "./Numeric.ts"

export type Day = (typeof Day.values)[number]

export namespace Day {
	export import Numeric = DayNumeric
	export const values = [
		"01",
		"02",
		"03",
		"04",
		"05",
		"06",
		"07",
		"08",
		"09",
		"10",
		"11",
		"12",
		"13",
		"14",
		"15",
		"16",
		"17",
		"18",
		"19",
		"20",
		"21",
		"22",
		"23",
		"24",
		"25",
		"26",
		"27",
		"28",
		"29",
		"30",
		"31",
	] as const
	export const type: zod.ZodMiniType<Day> = zod.enum(values)
	export const is = (value: unknown): value is Day => type.safeParse(value).success
	export function create(value: Day.Numeric): Day
	export function create(value: number): Day | undefined
	export function create(value: number): string | undefined {
		const result = value.toString().padStart(2, "0")
		return Day.is(result) ? result : undefined
	}
}
