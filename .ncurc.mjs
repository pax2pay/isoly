// Matches min-release-age in .npmrc: 7 days, except for our own packages.
export default {
	cooldown: name => (name.startsWith("@pax2pay/") ? 0 : 7),
	format: ["time", "cooldown"],
}
