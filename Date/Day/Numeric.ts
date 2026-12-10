import * as z from "zod/mini"
import type { Day } from "./index.ts"

export type Numeric = (typeof Numeric.values)[number]

export namespace Numeric {
	export const values = [
		1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
	] as const
	export const type: z.ZodMiniType<Numeric, Numeric> = z.literal(values)
	export const is = (value: unknown): value is Numeric => type.safeParse(value).success

	export function parse(value: Day): Numeric
	export function parse(value: string): Numeric | undefined
	export function parse(value: string): Numeric | undefined {
		const result = Number.parseInt(value)
		return Numeric.is(result) ? result : undefined
	}
}
