import * as z from "zod/mini"
import { GB as AddressGB } from "./GB.ts"
import { Generic as AddressGeneric } from "./Generic.ts"
import { SE as AddressSE } from "./SE.ts"

export type Address = AddressGeneric | AddressGB | AddressSE

export namespace Address {
	export import Generic = AddressGeneric
	export import GB = AddressGB
	export import SE = AddressSE
	// a z.union would return the first member that matches, without the fields only the others declare
	export const type: z.ZodMiniType<Address, Address> = z.custom<Address>(
		value => Generic.is(value) || GB.is(value) || SE.is(value)
	)
}
