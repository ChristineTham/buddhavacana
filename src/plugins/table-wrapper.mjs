// Wraps standard Markdown <table> elements in a scrollable, container-query-enabled region
// (<div class="table-wrapper" tabindex="0" role="region" aria-label="Data table">) so tables
// can render with native `display: table; width: 100%` instead of Starlight's `display: block`,
// ensuring short tables span full width while wide tables remain keyboard-scrollable.
export function tableWrapper() {
	return {
		name: "table-wrapper",
		element: {
			filter: ["table"],
			visit(node, ctx) {
				// Leave styled/custom HTML tables (e.g. Astro matrix components) untouched.
				if (node.properties?.className?.length) return;
				ctx.wrapNode(node, {
					type: "element",
					tagName: "div",
					properties: {
						className: ["table-wrapper"],
						tabIndex: 0,
						role: "region",
						ariaLabel: "Data table",
					},
					children: [],
				});
			},
		},
	};
}
