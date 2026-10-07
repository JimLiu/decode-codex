import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = `(() => {
var __dilDefaultExport = (function() {


//#region shared.dil.ts
	function useResolvedComponentResult(componentName, props) {
		const opGenui = DIL.useAppData((appData) => appData.opGenui);
		if (props.__state !== void 0) return {
			status: "resolved",
			resolutionComplete: true,
			state: props.__state
		};
		const key = componentDataKey(componentName, props);
		const result = (typeof props.__resolutionId === "string" ? opGenui?.componentResults?.[props.__resolutionId] : void 0) ?? opGenui?.componentResults?.[key];
		if (isComponentResultEnvelope(result)) {
			if (result.status === "pending") return {
				status: "pending",
				resolutionComplete: false,
				state: void 0
			};
			return result.status === "resolved" ? {
				status: "resolved",
				resolutionComplete: true,
				state: result.state
			} : {
				status: "failed",
				resolutionComplete: true,
				state: void 0
			};
		}
		const legacyState = opGenui?.componentData?.[key];
		if (legacyState !== void 0) return {
			status: "resolved",
			resolutionComplete: true,
			state: legacyState
		};
		if (opGenui?.componentResults !== void 0) return {
			status: "failed",
			resolutionComplete: true,
			state: void 0
		};
		if (opGenui?.componentData !== void 0) return {
			status: "resolved",
			resolutionComplete: true,
			state: void 0
		};
		return {
			status: "pending",
			resolutionComplete: false,
			state: void 0
		};
	}
	function isComponentResultEnvelope(value) {
		if (typeof value !== "object" || value == null || Array.isArray(value)) return false;
		const result = value;
		if (result.status === "pending") return true;
		if (result.status === "resolved") return typeof result.state === "object" && result.state != null && !Array.isArray(result.state);
		return result.status === "failed" && (result.code === "component_unavailable" || result.code === "tool_failed" || result.code === "invalid_tool_result") && typeof result.retryable === "boolean";
	}
	function componentDataKey(componentName, props) {
		return JSON.stringify([componentName, normalizeComponentProps(props)]);
	}
	function normalizeComponentProps(props) {
		const normalized = {};
		for (const key of Object.keys(props).sort()) {
			if (key === "__resolutionId" || key === "__state" || key === "children" || key === "fallback") continue;
			const value = normalizeComponentValue(props[key]);
			if (value !== void 0) normalized[key] = value;
		}
		return normalized;
	}
	function normalizeComponentValue(value) {
		if (value === null || typeof value === "boolean" || typeof value === "number" || typeof value === "string") return value;
		if (Array.isArray(value)) return value.map(normalizeComponentValue);
		if (typeof value === "object") {
			const normalized = {};
			for (const key of Object.keys(value).sort()) {
				const nestedValue = normalizeComponentValue(value[key]);
				if (nestedValue !== void 0) normalized[key] = nestedValue;
			}
			return normalized;
		}
	}

//#endregion
//#region Rating.dil.tsx
	function Rating(props) {
		const { state: data } = useResolvedComponentResult("Rating", props);
		const theme = DIL.useTheme();
		if (!data) return null;
		const attribution = data.attribution;
		const logo = theme.isDark ? attribution?.provider_logo_dark_url ?? attribution?.provider_logo_url : attribution?.provider_logo_url;
		const providerLabel = /* @__PURE__ */ __dil.jsx("text", {
			inline: true,
			color: "secondary",
			size: "md"
		}, attribution?.provider_label);
		const content = /* @__PURE__ */ __dil.jsx("row", {
			align: "center",
			gap: 1,
			maxWidth: "100%",
			width: "fit-content",
			wrap: "nowrap",
			ariaLabel: attribution ? void 0 : data.aria_label
		}, /* @__PURE__ */ __dil.jsx("icon", {
			color: "primary",
			name: "star-filled",
			size: "sm"
		}), /* @__PURE__ */ __dil.jsx("text", {
			inline: true,
			size: "md",
			tabularNums: true
		}, data.rating_label), /* @__PURE__ */ __dil.jsx("text", {
			inline: true,
			color: "secondary",
			size: "md"
		}, data.review_count_label), attribution && (logo ? /* @__PURE__ */ __dil.jsx("image", {
			alt: attribution.provider_label,
			fallback: providerLabel,
			fit: "contain",
			height: logo.toLowerCase().includes("tripadvisor_ollie") ? 12 : 14,
			src: logo
		}) : providerLabel));
		return attribution ? /* @__PURE__ */ __dil.jsx("pressable", {
			ariaLabel: data.aria_label,
			onClick: () => GenUI.openUrl(attribution.provider_url),
			width: "fit-content"
		}, content) : content;
	}

//#endregion
return Rating;
})();
return __dilDefaultExport;
})()`;
  }))();
}
n();
export { t as componentSource };
//# sourceMappingURL=rating-78576149573a.js.map
