import { Language } from "../../Language/index.ts"
import { Alpha2 } from "../Alpha2.ts"
import { Alpha3 } from "../Alpha3.ts"
import { Numeric } from "../Numeric.ts"
import { ar as NameAr } from "./ar.ts"
import { az as NameAz } from "./az.ts"
import { be as NameBe } from "./be.ts"
import { bg as NameBg } from "./bg.ts"
import { bs as NameBs } from "./bs.ts"
import { ca as NameCa } from "./ca.ts"
import { cs as NameCs } from "./cs.ts"
import { da as NameDa } from "./da.ts"
import { de as NameDe } from "./de.ts"
import { el as NameEl } from "./el.ts"
import { en as NameEn } from "./en.ts"
import { es as NameEs } from "./es.ts"
import { et as NameEt } from "./et.ts"
import { fa as NameFa } from "./fa.ts"
import { fi as NameFi } from "./fi.ts"
import { fr as NameFr } from "./fr.ts"
import { he as NameHe } from "./he.ts"
import { hr as NameHr } from "./hr.ts"
import { hu as NameHu } from "./hu.ts"
import { hy as NameHy } from "./hy.ts"
import { id as NameId } from "./id.ts"
import { it as NameIt } from "./it.ts"
import { ja as NameJa } from "./ja.ts"
import { ka as NameKa } from "./ka.ts"
import { kk as NameKk } from "./kk.ts"
import { ko as NameKo } from "./ko.ts"
import { ky as NameKy } from "./ky.ts"
import { lt as NameLt } from "./lt.ts"
import { lv as NameLv } from "./lv.ts"
import { mk as NameMk } from "./mk.ts"
import { mn as NameMn } from "./mn.ts"
import { nb as NameNb } from "./nb.ts"
import { nl as NameNl } from "./nl.ts"
import { nn as NameNn } from "./nn.ts"
import { pl as NamePl } from "./pl.ts"
import { pt as NamePt } from "./pt.ts"
import { ro as NameRo } from "./ro.ts"
import { ru as NameRu } from "./ru.ts"
import { sk as NameSk } from "./sk.ts"
import { sl as NameSl } from "./sl.ts"
import { sr as NameSr } from "./sr.ts"
import { sv as NameSv } from "./sv.ts"
import { tr as NameTr } from "./tr.ts"
import { uk as NameUk } from "./uk.ts"
import { uz as NameUz } from "./uz.ts"
import { zh as NameZh } from "./zh.ts"

export namespace Name {
	interface LanguageObject {
		from(country: Alpha2 | Alpha3 | Numeric): string
		from(country: string | number): string | undefined
		parse(country: string): Alpha2 | undefined
	}
	function generate(names: Record<Alpha2, string>): LanguageObject {
		return {
			from: (country: string | number): string | undefined => {
				const c =
					(typeof country == "string" && country.length == 3) || typeof country == "number"
						? Alpha2.from(country)
						: country
				return c ? (names as Record<string | number, string | undefined>)[c] : undefined
			},
			parse: (country: string): Alpha2 | undefined => {
				return (Object.entries(names) as [Alpha2, string][]).find(
					entry => entry[1].toLowerCase() == country.toLowerCase()
				)?.[0]
			},
		} as LanguageObject
	}
	export const ar = generate(NameAr.names)
	export const az = generate(NameAz.names)
	export const be = generate(NameBe.names)
	export const bg = generate(NameBg.names)
	export const bs = generate(NameBs.names)
	export const ca = generate(NameCa.names)
	export const cs = generate(NameCs.names)
	export const da = generate(NameDa.names)
	export const de = generate(NameDe.names)
	export const el = generate(NameEl.names)
	export const en = generate(NameEn.names)
	export const es = generate(NameEs.names)
	export const et = generate(NameEt.names)
	export const fa = generate(NameFa.names)
	export const fi = generate(NameFi.names)
	export const fr = generate(NameFr.names)
	export const he = generate(NameHe.names)
	export const hr = generate(NameHr.names)
	export const hu = generate(NameHu.names)
	export const hy = generate(NameHy.names)
	export const id = generate(NameId.names)
	export const it = generate(NameIt.names)
	export const ja = generate(NameJa.names)
	export const ka = generate(NameKa.names)
	export const kk = generate(NameKk.names)
	export const ko = generate(NameKo.names)
	export const ky = generate(NameKy.names)
	export const lt = generate(NameLt.names)
	export const lv = generate(NameLv.names)
	export const mk = generate(NameMk.names)
	export const mn = generate(NameMn.names)
	export const nb = generate(NameNb.names)
	export const nl = generate(NameNl.names)
	export const nn = generate(NameNn.names)
	export const pl = generate(NamePl.names)
	export const pt = generate(NamePt.names)
	export const ro = generate(NameRo.names)
	export const ru = generate(NameRu.names)
	export const sk = generate(NameSk.names)
	export const sl = generate(NameSl.names)
	export const sr = generate(NameSr.names)
	export const sv = generate(NameSv.names)
	export const tr = generate(NameTr.names)
	export const uk = generate(NameUk.names)
	export const uz = generate(NameUz.names)
	export const zh = generate(NameZh.names)
	export function parse(country: string): Alpha2 | undefined {
		return (
			ar.parse(country) ??
			az.parse(country) ??
			be.parse(country) ??
			bg.parse(country) ??
			bs.parse(country) ??
			ca.parse(country) ??
			cs.parse(country) ??
			da.parse(country) ??
			de.parse(country) ??
			el.parse(country) ??
			en.parse(country) ??
			es.parse(country) ??
			et.parse(country) ??
			fa.parse(country) ??
			fi.parse(country) ??
			fr.parse(country) ??
			he.parse(country) ??
			hr.parse(country) ??
			hu.parse(country) ??
			hy.parse(country) ??
			id.parse(country) ??
			it.parse(country) ??
			ja.parse(country) ??
			ka.parse(country) ??
			kk.parse(country) ??
			ko.parse(country) ??
			ky.parse(country) ??
			lt.parse(country) ??
			lv.parse(country) ??
			mk.parse(country) ??
			mn.parse(country) ??
			nb.parse(country) ??
			nl.parse(country) ??
			nn.parse(country) ??
			pl.parse(country) ??
			pt.parse(country) ??
			ro.parse(country) ??
			ru.parse(country) ??
			sk.parse(country) ??
			sl.parse(country) ??
			sr.parse(country) ??
			sv.parse(country) ??
			tr.parse(country) ??
			uk.parse(country) ??
			uz.parse(country) ??
			zh.parse(country)
		)
	}
	export function from(language: Language, country: Alpha2 | Alpha3 | Numeric): string
	export function from(language: Language, country: string | number): string | undefined
	export function from(language: Language, country: string | number): string | undefined {
		return (
			{
				ar: ar.from,
				az: az.from,
				be: be.from,
				bg: bg.from,
				bs: bs.from,
				ca: ca.from,
				cs: cs.from,
				da: da.from,
				de: de.from,
				el: el.from,
				en: en.from,
				es: es.from,
				et: et.from,
				fa: fa.from,
				fi: fi.from,
				fr: fr.from,
				he: he.from,
				hr: hr.from,
				hu: hu.from,
				hy: hy.from,
				id: id.from,
				it: it.from,
				ja: ja.from,
				ka: ka.from,
				kk: kk.from,
				ko: ko.from,
				ky: ky.from,
				lt: lt.from,
				lv: lv.from,
				mk: mk.from,
				mn: mn.from,
				nb: nb.from,
				nl: nl.from,
				nn: nn.from,
				pl: pl.from,
				pt: pt.from,
				ro: ro.from,
				ru: ru.from,
				sk: sk.from,
				sl: sl.from,
				sr: sr.from,
				sv: sv.from,
				tr: tr.from,
				uk: uk.from,
				uz: uz.from,
				zh: zh.from,
			} as Record<Language, (country: string | number) => string | undefined>
		)[language](country)
	}
	export const languages = [
		"ar",
		"az",
		"be",
		"bg",
		"bs",
		"ca",
		"cs",
		"da",
		"de",
		"el",
		"en",
		"es",
		"et",
		"fa",
		"fi",
		"fr",
		"he",
		"hr",
		"hu",
		"hy",
		"id",
		"it",
		"ja",
		"ka",
		"kk",
		"ko",
		"ky",
		"lt",
		"lv",
		"mk",
		"mn",
		"nb",
		"nl",
		"nn",
		"pl",
		"pt",
		"ro",
		"ru",
		"sk",
		"sl",
		"sr",
		"sv",
		"tr",
		"uk",
		"uz",
		"zh",
	] as const
}
