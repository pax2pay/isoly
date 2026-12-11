import * as zod from "zod/mini"

export type SE = {
	countryCode: "SE"
	street: string
	zipCode: string
	city: string
}

export namespace SE {
	export const type: zod.ZodMiniType<SE> = zod.object({
		countryCode: zod.literal("SE"),
		street: zod.string(),
		zipCode: zod.string(),
		city: zod.string(),
	})
	export const is = (value: unknown): value is SE => type.safeParse(value).success
}
