import * as z from "zod/mini"

type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9"
export type Millisecond = `${Digit}${Digit}${Digit}`

export namespace Millisecond {
	export const type: z.ZodMiniType<Millisecond, Millisecond> = z.custom<Millisecond>(
		value => typeof value == "string" && /^[0-9]{3}$/.test(value)
	)
	export const is = (value: unknown): value is Millisecond => type.safeParse(value).success
	export type Numeric = number
	export namespace Numeric {
		export const type: z.ZodMiniType<Numeric, Numeric> = z.custom<Numeric>(
			value => typeof value == "number" && Number.isFinite(value) && value >= 0 && value <= 999
		)
		export const is = (value: unknown): value is Numeric => type.safeParse(value).success
	}
	export function parse(value: Millisecond): Millisecond.Numeric
	export function parse(value: string): Millisecond.Numeric | undefined
	export function parse(value: string): Millisecond.Numeric | undefined {
		const result = Number.parseInt(value)
		return Millisecond.Numeric.is(result) ? result : undefined
	}
	export function create(value: Millisecond.Numeric): Millisecond
	export function create(value: number): Millisecond | undefined
	export function create(value: number): string | undefined {
		const result = value.toString().padStart(3, "0")
		return Millisecond.is(result) ? result : undefined
	}
}
