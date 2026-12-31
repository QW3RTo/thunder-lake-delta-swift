import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DuPU5L8o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const frame = (0, import_react.useRef)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = frame.current;
		if (!el) return;
		const markReady = () => {
			setReady(true);
			el.focus();
		};
		el.addEventListener("load", markReady);
		if (el.contentDocument?.readyState === "complete" && el.contentDocument.URL !== "about:blank") markReady();
		const forwardKey = (event) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			const child = el.contentWindow;
			if (!child || document.activeElement === el) return;
			const KeyEvent = child.KeyboardEvent;
			child.dispatchEvent(new KeyEvent(event.type, {
				key: event.key,
				code: event.code,
				repeat: event.repeat,
				shiftKey: event.shiftKey,
				bubbles: true,
				cancelable: true
			}));
		};
		window.addEventListener("keydown", forwardKey);
		window.addEventListener("keyup", forwardKey);
		return () => {
			el.removeEventListener("load", markReady);
			window.removeEventListener("keydown", forwardKey);
			window.removeEventListener("keyup", forwardKey);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "stage",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
			ref: frame,
			className: "game",
			title: "VOLTAGE Underground",
			src: "/voltage/index.html",
			allow: "autoplay; fullscreen; accelerometer; gyroscope",
			tabIndex: 0
		}), ready ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "boot",
			role: "status",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "bolt",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "word",
					children: "VOLTAGE"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "sub",
					children: "UNDERGROUND"
				})
			]
		})]
	});
}
export { Home as component };
