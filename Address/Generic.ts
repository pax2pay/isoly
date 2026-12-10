import * as z from "zod/mini"
import { CountryCode } from "../CountryCode/index.ts"

export type Generic = {
	countryCode: CountryCode.Alpha2
	street: string
	zipCode: string
	city: string
	county?: string
	state?: string
}

export namespace Generic {
	export const type = z.object({
		countryCode: CountryCode.Alpha2.type,
		street: z.string(),
		zipCode: z.string(),
		city: z.string(),
		county: z.optional(z.string()),
		state: z.optional(z.string()),
	})
	export const is = (value: unknown): value is Generic => type.safeParse(value).success
}
