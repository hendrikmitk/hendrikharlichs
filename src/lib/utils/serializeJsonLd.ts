// Escape '<' so text in the data cannot close the script tag early
const serializeJsonLd = (data: Record<string, unknown>): string =>
	`<script type="application/ld+json">${JSON.stringify(data).replace(
		/</g,
		'\\u003c'
	)}</script>`;

export default serializeJsonLd;
