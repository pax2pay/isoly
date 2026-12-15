import * as zod from "zod/mini"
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
	export const type: zod.ZodMiniType<Generic> = zod.object({
		countryCode: CountryCode.Alpha2.type,
		street: zod.string(),
		zipCode: zod.string(),
		city: zod.string(),
		county: zod.optional(zod.string()),
		state: zod.optional(zod.string()),
	})
	export const is = (value: unknown): value is Generic => type.safeParse(value).success
}
