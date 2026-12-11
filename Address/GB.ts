import * as zod from "zod/mini"

export type GB = {
	countryCode: "GB"
	street: string
	building: string
	zipCode: string
	city: string
}

export namespace GB {
	export const type: zod.ZodMiniType<GB> = zod.object({
		countryCode: zod.literal("GB"),
		street: zod.string(),
		building: zod.string(),
		zipCode: zod.string(),
		city: zod.string(),
	})
	export const is = (value: unknown): value is GB => type.safeParse(value).success
}
