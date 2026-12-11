import * as zod from "zod/mini"

export interface DateSpan {
	years?: number
	months?: number
	days?: number
}

export namespace DateSpan {
	export const type: zod.ZodMiniType<DateSpan> = zod.object({
		years: zod.optional(zod.number()),
		months: zod.optional(zod.number()),
		days: zod.optional(zod.number()),
	})
	export const is = (value: unknown): value is DateSpan => type.safeParse(value).success
}
