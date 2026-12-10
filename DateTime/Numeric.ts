import * as z from "zod/mini"
import { Date } from "../Date/index.ts"
import { Time } from "../Time/index.ts"
import { Precision } from "../Time/Precision.ts"
import { TimeZone } from "../TimeZone/index.ts"
import { DateTime } from "./index.ts"

export type Numeric = Date.Numeric & Time.Numeric & { zone?: TimeZone.Offset }

export namespace Numeric {
	const withZone = z.object({ zone: z.optional(TimeZone.Offset.type) })
	// a z.union would return the first member that matches, without the fields only the others declare
	export const type: z.ZodMiniType<Numeric, Numeric> = z.custom<Numeric>(
		value => Date.Numeric.is(value) || Time.Numeric.is(value) || withZone.safeParse(value).success
	)
	export const is = (value: unknown): value is Numeric => type.safeParse(value).success
	export function parse(value: DateTime | string): Numeric {
		const [date, splitted]: (string | undefined)[] = value.split("T", 2)
		const [time, zone]: (string | undefined)[] = splitted?.split(/(Z|[+-].{5})?$/, 2) ?? []
		return {
			...(date ? Date.Numeric.parse(date) : {}),
			...(time ? Time.Numeric.parse(time) : {}),
			...(zone ? { zone: TimeZone.Offset.parse(zone) } : {}),
		}
	}
	export function format(value: Numeric, precision?: Precision): DateTime {
		const time = Time.Numeric.normalize(value)
		const days = time.hours == undefined ? undefined : Math.trunc(time.hours / 24)
		const result = {
			...value,
			...time,
			...(time.hours != undefined ? { hours: time.hours % 24 } : {}),
			...(days || value.days != undefined ? { days: days ? (value.days ?? 0) + days : value.days } : {}),
		}
		return `${Date.Numeric.format(result)}T${Time.Numeric.format(result, precision)}${result.zone ?? ""}`
	}
}
