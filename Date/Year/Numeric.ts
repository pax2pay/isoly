import * as z from "zod/mini"
import type { Year } from "./index.ts"

export type Numeric = number
export namespace Numeric {
	export const type: z.ZodMiniType<Numeric, Numeric> = z.custom<Numeric>(
		value =>
			typeof value == "number" && Number.isFinite(value) && value >= 0 && value <= 9999 && Number.isInteger(value)
	)
	export const is = (value: unknown): value is Numeric => type.safeParse(value).success
	export function parse(value: Year): Numeric
	export function parse(value: string): Numeric | undefined
	export function parse(value: string | Year): Numeric | undefined {
		const result = Number.parseInt(value)
		return Numeric.is(result) ? result : undefined
	}
	export function isLeapYear(year: Numeric): boolean {
		return !!year && year % 4 === 0 && (year % 100 != 0 || year % 400 == 0)
	}
}
