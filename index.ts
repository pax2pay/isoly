import { Address as isolyAddress } from "./Address/index.ts"
import { CallingCode as isolyCallingCode } from "./CallingCode/index.ts"
import { CountryCode as isolyCountryCode } from "./CountryCode/index.ts"
import { Currency as isolyCurrency } from "./Currency/index.ts"
import { Date as isolyDate } from "./Date/index.ts"
import { DateRange as isolyDateRange } from "./DateRange/index.ts"
import { DateSpan as isolyDateSpan } from "./DateSpan/index.ts"
import { DateTime as isolyDateTime } from "./DateTime/index.ts"
import { DayOfWeek as isolyDayOfWeek } from "./DayOfWeek/index.ts"
import { Encoding as isolyEncoding } from "./Encoding/index.ts"
import { Language as isolyLanguage } from "./Language/index.ts"
import { Locale as isolyLocale } from "./Locale/index.ts"
import { Month as isolyMonth } from "./Month/index.ts"
import { Time as isolyTime } from "./Time/index.ts"
import { TimeRange as isolyTimeRange } from "./TimeRange/index.ts"
import { TimeSpan as isolyTimeSpan } from "./TimeSpan/index.ts"
import { TimeZone as isolyTimeZone } from "./TimeZone/index.ts"
import { Week as isolyWeek } from "./Week/index.ts"

export namespace isoly {
	export import Address = isolyAddress
	export import CallingCode = isolyCallingCode
	export import CountryCode = isolyCountryCode
	export import DateSpan = isolyDateSpan
	export import DateRange = isolyDateRange
	export import Currency = isolyCurrency
	/// @deprecated
	export import CurrencyCode = Currency.Code
	export import Date = isolyDate
	export import DateTime = isolyDateTime
	export import DayOfWeek = isolyDayOfWeek
	export import Encoding = isolyEncoding
	export import Language = isolyLanguage
	export import Locale = isolyLocale
	export import Month = isolyMonth
	export import Time = isolyTime
	export import TimeRange = isolyTimeRange
	export import TimeSpan = isolyTimeSpan
	export import TimeZone = isolyTimeZone
	export import Week = isolyWeek
}
