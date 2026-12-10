import * as z from "zod/mini"

export interface DateSpan {
	years?: number
	months?: number
	days?: number
}

export namespace DateSpan {
	export const type = z.object({
		years: z.optional(z.number()),
		months: z.optional(z.number()),
		days: z.optional(z.number()),
	})
	export const is = (value: unknown): value is DateSpan => type.safeParse(value).success
}
