import * as z from "zod/mini"
import { Date } from "../Date/index.ts"
import { Numeric as DayOfWeekNumeric } from "./Numeric.ts"

export type DayOfWeek = (typeof DayOfWeek.values)[number]

export namespace DayOfWeek {
	export import Numeric = DayOfWeekNumeric
	export const values = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const
	export const type: z.ZodMiniType<DayOfWeek, DayOfWeek> = z.enum(values)
	export const is = (value: unknown): value is DayOfWeek => type.safeParse(value).success

	export function from(value: Numeric | Date): DayOfWeek {
		return Numeric.is(value) ? values[value - 1] : from(Numeric.from(value))
	}
	export function toNumeric(value: DayOfWeek): Numeric {
		return (values.indexOf(value) + 1) as Numeric
	}
}
