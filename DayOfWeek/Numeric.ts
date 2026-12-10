import * as z from "zod/mini"
import { Date } from "../Date/index.ts"

export type Numeric = (typeof Numeric.values)[number]

export namespace Numeric {
	export const values = [1, 2, 3, 4, 5, 6, 7] as const
	export const type: z.ZodMiniType<Numeric, Numeric> = z.literal(values)
	export const is = (value: unknown): value is Numeric => type.safeParse(value).success
	export function from(date: Date): Numeric {
		return (((Date.getWeekDay(date) + 7 - 1) % 7) + 1) as Numeric
	}
}
