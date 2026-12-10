import * as z from "zod/mini"
import { Alpha2 as CountryCodeAlpha2 } from "./Alpha2.ts"
import { Alpha3 as CountryCodeAlpha3 } from "./Alpha3.ts"
import { Name as CountryCodeName } from "./Name/index.ts"
import { Numeric as CountryCodeNumeric } from "./Numeric.ts"

export type CountryCode = CountryCode.Alpha2 | CountryCode.Alpha3 | CountryCode.Numeric

export namespace CountryCode {
	export import Alpha2 = CountryCodeAlpha2
	export import Alpha3 = CountryCodeAlpha3
	export import Name = CountryCodeName
	export import Numeric = CountryCodeNumeric
	export const type: z.ZodMiniType<CountryCode, CountryCode> = z.union([Alpha2.type, Alpha3.type, Numeric.type])
	export const is = (value: unknown): value is CountryCode => type.safeParse(value).success
}
