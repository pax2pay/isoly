import * as z from "zod/mini"

export type GB = {
	countryCode: "GB"
	street: string
	building: string
	zipCode: string
	city: string
}

export namespace GB {
	export const type = z.object({
		countryCode: z.literal("GB"),
		street: z.string(),
		building: z.string(),
		zipCode: z.string(),
		city: z.string(),
	})
	export const is = (value: unknown): value is GB => type.safeParse(value).success
}
