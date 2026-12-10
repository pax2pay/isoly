import * as z from "zod/mini"

export type SE = {
	countryCode: "SE"
	street: string
	zipCode: string
	city: string
}

export namespace SE {
	export const type = z.object({
		countryCode: z.literal("SE"),
		street: z.string(),
		zipCode: z.string(),
		city: z.string(),
	})
	export const is = (value: unknown): value is SE => type.safeParse(value).success
}
