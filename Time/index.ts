import * as z from "zod/mini"
import { Hour as TimeHour } from "./Hour.ts"
import { Millisecond as TimeMillisecond } from "./Millisecond.ts"
import { Minute as TimeMinute } from "./Minute.ts"
import { Numeric as TimeNumeric } from "./Numeric.ts"
import { Precision as TimePrecision } from "./Precision.ts"
import { Second as TimeSecond } from "./Second.ts"

export type Time = string

export namespace Time {
	export import Hour = TimeHour
	export import Millisecond = TimeMillisecond
	export import Minute = TimeMinute
	export import Numeric = TimeNumeric
	export import Precision = TimePrecision
	export import Second = TimeSecond

	export const type: z.ZodMiniType<Time, Time> = z.custom<Time>(value => {
		const splitted =
			typeof value == "string" && /^\d{2}(?::\d{2}(?::\d{2}(?:\.\d{3})?)?)?$/.test(value) && Time.split(value)
		return (
			splitted &&
			Time.Hour.is(splitted[0]) &&
			(splitted[1] === undefined || Time.Minute.is(splitted[1])) &&
			(splitted[2] === undefined || Time.Second.is(splitted[2])) &&
			(splitted[3] === undefined || Time.Millisecond.is(splitted[3])) &&
			(splitted[2] != "60" || (splitted[0] == "23" && splitted[1] == "59")) // only allow leap second at 23:59
		)
	})
	export const is = (value: unknown): value is Time => type.safeParse(value).success
	export function create(epoch: number): Time
	export function create(epoch: number, precision: Precision): Time
	export function create(numeric: Numeric): Time
	export function create(time: number | Numeric, precision: Precision = "seconds"): Time {
		return typeof time == "number" ? create(Numeric.create(time, precision)) : Numeric.format(time)
	}
	export function split(value: Time): [Hour, Minute | undefined, Second | undefined, Millisecond | undefined] {
		const [hours, minutes, secondsMilliseconds] = value.split(":", 3) as [Hour, Minute | undefined, string | undefined]
		const [seconds, milliseconds] =
			secondsMilliseconds?.split(".", 2) ?? ([undefined, undefined] as [Second | undefined, Millisecond | undefined])
		return [
			hours.padStart(2, "0") as Hour,
			minutes?.padStart(2, "0") as Minute | undefined,
			seconds?.padStart(2, "0") as Second | undefined,
			milliseconds?.slice(0, 3)?.padEnd(3, "0") as Millisecond | undefined,
		]
	}
	export function normalize(time: Time, precision?: Precision): Time {
		return Numeric.format(Numeric.parse(time), precision)
	}
}
