import * as z from "zod/mini"

export type Precision = (typeof Precision.values)[number]
export namespace Precision {
	export const values = ["hours", "minutes", "seconds", "milliseconds"] as const
	export const type: z.ZodMiniType<Precision, Precision> = z.enum(Precision.values)
	export const is = (value: unknown): value is Precision => type.safeParse(value).success
	export const factor = {
		hours: 3600000,
		minutes: 60000,
		seconds: 1000,
		milliseconds: 1,
	} as const
}
