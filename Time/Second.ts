import * as z from "zod/mini"

export type Second = (typeof Second.values)[number]

export namespace Second {
	export const values = [
		"00",
		"01",
		"02",
		"03",
		"04",
		"05",
		"06",
		"07",
		"08",
		"09",
		"10",
		"11",
		"12",
		"13",
		"14",
		"15",
		"16",
		"17",
		"18",
		"19",
		"20",
		"21",
		"22",
		"23",
		"24",
		"25",
		"26",
		"27",
		"28",
		"29",
		"30",
		"31",
		"32",
		"33",
		"34",
		"35",
		"36",
		"37",
		"38",
		"39",
		"40",
		"41",
		"42",
		"43",
		"44",
		"45",
		"46",
		"47",
		"48",
		"49",
		"50",
		"51",
		"52",
		"53",
		"54",
		"55",
		"56",
		"57",
		"58",
		"59",
		"60", // Added leap second
	] as const
	export const type: z.ZodMiniType<Second, Second> = z.enum(values)
	export const is = (value: unknown): value is Second => type.safeParse(value).success
	export type Numeric = (typeof Numeric.values)[number]
	export namespace Numeric {
		export const values = [
			0,
			1,
			2,
			3,
			4,
			5,
			6,
			7,
			8,
			9,
			10,
			11,
			12,
			13,
			14,
			15,
			16,
			17,
			18,
			19,
			20,
			21,
			22,
			23,
			24,
			25,
			26,
			27,
			28,
			29,
			30,
			31,
			32,
			33,
			34,
			35,
			36,
			37,
			38,
			39,
			40,
			41,
			42,
			43,
			44,
			45,
			46,
			47,
			48,
			49,
			50,
			51,
			52,
			53,
			54,
			55,
			56,
			57,
			58,
			59,
			60, // Added leap second
		] as const
		export const type: z.ZodMiniType<Numeric, Numeric> = z.literal(values)
		export const is = (value: unknown): value is Numeric => type.safeParse(value).success
	}
	export function parse(value: Second): Second.Numeric
	export function parse(value: string): Second.Numeric | undefined
	export function parse(value: string): Second.Numeric | undefined {
		const result = Number.parseInt(value)
		return Second.Numeric.is(result) ? result : undefined
	}
	export function create(value: Second.Numeric): Second
	export function create(value: number): Second | undefined
	export function create(value: number): string | undefined {
		const result = value.toString().padStart(2, "0")
		return Second.is(result) ? result : undefined
	}
}
