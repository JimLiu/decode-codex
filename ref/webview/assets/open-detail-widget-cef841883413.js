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
//#region OpenDetailWidget.dil.tsx
	function OpenDetailView({ state }) {
		const [expanded, setExpanded] = DIL.useState(false);
		const visible = expanded ? state.actions : state.actions.slice(0, 4);
		return /* @__PURE__ */ __dil.jsx("card", { size: "full" }, /* @__PURE__ */ __dil.jsx("caption", {
			size: "lg",
			color: "secondary"
		}, state.title), /* @__PURE__ */ __dil.jsx("col", { gap: 0 }, visible.map((item, index) => /* @__PURE__ */ __dil.jsx("pressable", {
			key: index,
			padding: 2.5,
			width: "100%",
			ariaLabel: item.label,
			onClick: () => GenUI.dispatchAction({
				type: "client",
				payload: {
					action: state.action,
					query: item.payload != null ? item.payload : item.label
				}
			})
		}, /* @__PURE__ */ __dil.jsx("row", {
			width: "100%",
			align: "center"
		}, /* @__PURE__ */ __dil.jsx("text", null, item.label), /* @__PURE__ */ __dil.jsx("spacer", null), /* @__PURE__ */ __dil.jsx("icon", { name: "chevron-right" }))))), state.actions.length > 4 && /* @__PURE__ */ __dil.jsx("box", { width: 120 }, /* @__PURE__ */ __dil.jsx("button", {
			color: "secondary",
			variant: "outline",
			block: true,
			pill: true,
			size: "lg",
			onClick: () => setExpanded(!expanded)
		}, expanded ? "Show less" : \`Show \${state.actions.length - 4} more\`)));
	}
	function OpenDetailWidget(props) {
		const { resolutionComplete, state } = useResolvedComponentResult("OpenDetailWidget", props);
		if (!state) return resolutionComplete ? props.fallback ?? null : /* @__PURE__ */ __dil.jsx("loading-block", {
			width: "100%",
			height: 170
		});
		return /* @__PURE__ */ __dil.jsx(OpenDetailView, { state });
	}

//#endregion
return OpenDetailWidget;
})();
return __dilDefaultExport;
})()`;
  }))();
}
n();
export { t as componentSource };
//# sourceMappingURL=open-detail-widget-cef841883413.js.map
