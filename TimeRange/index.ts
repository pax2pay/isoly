import { isly } from "isly"
import { DateTime } from "../DateTime/index.ts"
import { TimeSpan } from "../TimeSpan/index.ts"

export interface TimeRange {
	start: DateTime
	end: DateTime
}

export namespace TimeRange {
	export const type: ReturnType<typeof isly.object<TimeRange>> = isly.object<TimeRange>({
		start: DateTime.type,
		end: DateTime.type,
	})
	export const is = type.is
	export const flaw = type.flaw
	export function create(start: DateTime, end: DateTime): TimeRange
	export function create(date: DateTime, length: TimeSpan): TimeRange
	export function create(start: DateTime, end: DateTime | TimeSpan): TimeRange {
		return !DateTime.is(end)
			? create(start, DateTime.next(start, end))
			: start <= end
				? { start, end }
				: { start: end, end: start }
	}
}
