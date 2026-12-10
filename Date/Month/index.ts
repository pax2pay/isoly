import * as z from "zod/mini"
import { Year } from "../Year/index.ts"
import { Numeric as MonthNumeric } from "./Numeric.ts"

export type Month = (typeof Month.values)[number]

export namespace Month {
	export import Numeric = MonthNumeric
	export const values = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"] as const
	export const type: z.ZodMiniType<Month, Month> = z.enum(values)
	export const is = (value: unknown): value is Month => type.safeParse(value).success
	export function create(value: Numeric): Month
	export function create(value: number): Month | undefined
	export function create(value: number): string | undefined {
		const result = value.toString().padStart(2, "0")
		return Month.is(result) ? result : undefined
	}
	export function length(month: Month, year?: Year): 28 | 29 | 30 | 31 {
		return (
			{
				"01": 31,
				"02": year != undefined && Year.isLeapYear(year) ? 29 : 28,
				"03": 31,
				"04": 30,
				"05": 31,
				"06": 30,
				"07": 31,
				"08": 31,
				"09": 30,
				"10": 31,
				"11": 30,
				"12": 31,
			} as const
		)[month]
	}
}
