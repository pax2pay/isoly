import * as zod from "zod/mini"
import type { Month } from "./index.ts"

export type Numeric = (typeof Numeric.values)[number]

export namespace Numeric {
	export const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const
	export const type: zod.ZodMiniType<Numeric> = zod.literal(values)
	export const is = (value: unknown): value is Numeric => type.safeParse(value).success

	export function parse(value: Month): Numeric
	export function parse(value: string): Numeric | undefined
	export function parse(value: string): Numeric | undefined {
		const result = Number.parseInt(value)
		return Numeric.is(result) ? result : undefined
	}
}
