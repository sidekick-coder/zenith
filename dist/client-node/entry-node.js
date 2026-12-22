import { renderToString, ssrRenderComponent, ssrRenderSuspense, ssrRenderVNode } from "vue/server-renderer";
import { createHead } from "@unhead/vue/server";
import { ConfigService, CookieMapEntity, LifecycleHook, LoggerService, tryCatch } from "@sidekick-coder/zenith-kit/shared";
import { EmmitterService, FetchNodeService, FetchService, IconService, LayoutService, LifecycleService, MenuService, RouterService, ServiceRegistry, ToastService, config, container, defineTheme, emmitter, layout, logger, router, themeToCss } from "@sidekick-coder/zenith-kit/client";
import { createBlock, createCommentVNode, createSSRApp, createVNode, defineAsyncComponent, defineComponent, mergeProps, openBlock, ref, resolveComponent, resolveDynamicComponent, shallowRef, unref, useSSRContext, withAsyncContext, withCtx } from "vue";
import { Toaster, toast as toast$1 } from "vue-sonner";
import { format } from "date-fns";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// src/client/hooks/acl.ts
var acl_exports = /* @__PURE__ */ __exportAll({ default: () => AclLifecycleHook });
var AclLifecycleHook = class extends LifecycleHook {
	async register() {
		const acl = {
			can: (action, subject) => {
				logger.warn("acl is deprecated");
			},
			cannot: (action, subject) => {
				logger.warn("acl is deprecated");
			}
		};
		container.set("AclEntity", acl);
		container.set("acl", acl);
	}
};
// src/client/utils/di.ts
/** @deprecated use @sidekick-coder/zenith-kit's ContainerService instead */
var di_default = container;
// src/client/facades/logger.facade.ts
/** @deprecated use @sidekick-coder/zenith-kit/client instead */
var logger_facade_default = logger;
// src/client/components/ui/sonner/Sonner.vue?vue&type=script&setup=true&lang.ts
var Sonner_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Sonner",
	__ssrInlineRender: true,
	props: {
		id: {},
		invert: { type: Boolean },
		theme: {},
		position: {},
		closeButtonPosition: {},
		hotkey: {},
		richColors: { type: Boolean },
		expand: { type: Boolean },
		duration: {},
		gap: {},
		visibleToasts: {},
		closeButton: { type: Boolean },
		toastOptions: {},
		class: {},
		style: {},
		offset: {},
		mobileOffset: {},
		dir: {},
		swipeDirections: {},
		icons: {},
		containerAriaLabel: {}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Toaster), mergeProps({ class: "toaster group" }, props, { style: {
				"--normal-bg": "var(--popover)",
				"--normal-text": "var(--popover-foreground)",
				"--normal-border": "var(--border)"
			} }, _attrs), null, _parent));
		};
	}
});
// src/client/components/ui/sonner/Sonner.vue
var _sfc_setup$2 = Sonner_vue_vue_type_script_setup_true_lang_default.setup;
Sonner_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/sonner/Sonner.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Sonner_default = Sonner_vue_vue_type_script_setup_true_lang_default;
// src/client/App.vue?vue&type=script&setup=true&lang.ts
var App_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "App",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const layoutId = ref(layout.currendId);
		const layoutComponent = shallowRef();
		const loading = ref(true);
		async function load() {
			if (layoutId.value === layout.currendId && layoutComponent.value) return;
			loading.value = true;
			let component = null;
			let id = null;
			if (layout.currendId) {
				component = layout.get(layout.currendId);
				id = layout.currendId;
			}
			if (typeof component === "function") {
				const mod = await component();
				component = mod.default || mod;
			}
			layoutComponent.value = component;
			layoutId.value = id;
			await new Promise((resolve) => setTimeout(resolve, 100));
			loading.value = false;
		}
		emmitter.on("layout:change", load);
		[__temp, __restore] = withAsyncContext(() => load()), await __temp, __restore();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_router_view = resolveComponent("router-view");
			_push(`<!--[-->`);
			_push(ssrRenderComponent(unref(Sonner_default), {
				position: "top-right",
				"close-button": "",
				"toast-options": {
					unstyled: true,
					classes: {
						toast: "flex items-center gap-2 pl-2 pr-8 py-3 bg-background text-foreground shadow-md border border-border rounded-md",
						title: "font-semibold text-foreground text-sm",
						description: "whitespace-pre-line text-sm text-foreground",
						closeButton: "text-foreground hover:text-foreground absolute top-3 right-1 rounded-md size-5 flex items-center justify-center"
					}
				}
			}, null, _parent));
			_push(`<!-- animate with tailwind fade in -->`);
			_push(ssrRenderComponent(_component_router_view, null, {
				default: withCtx(({ Component }, _push, _parent, _scopeId) => {
					if (_push) {
						if (layoutComponent.value) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(layoutComponent.value), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (!loading.value) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(Component), null, null), _parent, _scopeId);
									else _push(`<!---->`);
								} else return [!loading.value ? (openBlock(), createBlock(resolveDynamicComponent(Component), { key: 0 })) : createCommentVNode("v-if", true)];
							}),
							_: 2
						}), _parent, _scopeId);
						else if (!loading.value) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(Component), null, null), _parent, _scopeId);
						else _push(`<!---->`);
					} else return [layoutComponent.value ? (openBlock(), createBlock(resolveDynamicComponent(layoutComponent.value), { key: 0 }, {
						default: withCtx(() => [!loading.value ? (openBlock(), createBlock(resolveDynamicComponent(Component), { key: 0 })) : createCommentVNode("v-if", true)]),
						_: 2
					}, 1024)) : !loading.value ? (openBlock(), createBlock(resolveDynamicComponent(Component), { key: 1 })) : createCommentVNode("v-if", true)];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
});
// src/client/App.vue
var _sfc_setup$1 = App_vue_vue_type_script_setup_true_lang_default.setup;
App_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/App.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var App_default = App_vue_vue_type_script_setup_true_lang_default;
// src/client/Root.vue?vue&type=script&setup=true&lang.ts
var Root_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Root",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderSuspense(_push, {
				default: () => {
					_push(ssrRenderComponent(App_default, null, null, _parent));
				},
				_: 1
			});
		};
	}
});
// src/client/Root.vue
var _sfc_setup = Root_vue_vue_type_script_setup_true_lang_default.setup;
Root_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/Root.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Root_default = Root_vue_vue_type_script_setup_true_lang_default;
// src/client/hooks/app.ts
var app_exports = /* @__PURE__ */ __exportAll({ default: () => AppLifecycleHook });
var AppLifecycleHook = class extends LifecycleHook {
	order = 999;
	async register() {
		const app = createSSRApp(Root_default);
		app.config.errorHandler = function(err, vm, info) {
			logger_facade_default.error(info, err);
		};
		di_default.set("app", app);
	}
	async load() {
		const app = di_default.get("app");
		app.config.globalProperties.$t = $t;
		app.config.globalProperties.$dt = $dt;
		app.config.globalProperties.$d = $d;
	}
	async onShutdown() {
		di_default.get("app").unmount();
	}
};
// node_modules/@sidekick-coder/zenith-kit/dist/components/styles.css?url
var styles_default$1 = "/assets/styles-CodUhqoe.css";
// src/client/assets/styles.css?url
var styles_default = "/assets/styles-BgfJQ6vc.css";
// src/client/themes/amber.ts
var amber_default = defineTheme({
	background: "#fffbeb",
	foreground: "#451a03",
	card: "#ffffff",
	"card-foreground": "#451a03",
	popover: "#ffffff",
	"popover-foreground": "#451a03",
	primary: "#d97706",
	"primary-foreground": "#fffbeb",
	secondary: "#fef3c7",
	"secondary-foreground": "#451a03",
	muted: "#fef3c7",
	"muted-foreground": "#92400e",
	accent: "#fde68a",
	"accent-foreground": "#451a03",
	destructive: "#dc2626",
	"destructive-foreground": "#ffffff",
	border: "#fcd34d",
	input: "#fcd34d",
	ring: "#d97706",
	sidebar: "#fef3c7",
	"sidebar-primary": "#d97706"
});
// src/client/themes/catppuccin-frappe.ts
var catppuccin_frappe_default = defineTheme({
	background: "#303446",
	foreground: "#c6d0f5",
	card: "#292c3c",
	"card-foreground": "#c6d0f5",
	popover: "#292c3c",
	"popover-foreground": "#c6d0f5",
	primary: "#ca9ee6",
	"primary-foreground": "#303446",
	secondary: "#414559",
	"secondary-foreground": "#c6d0f5",
	muted: "#414559",
	"muted-foreground": "#a5adce",
	accent: "#51576d",
	"accent-foreground": "#c6d0f5",
	destructive: "#e78284",
	"destructive-foreground": "#303446",
	border: "#626880",
	input: "#626880",
	ring: "#ca9ee6",
	"chart-1": "#ca9ee6",
	"chart-2": "#8caaee",
	"chart-3": "#a6d189",
	"chart-4": "#e5c890",
	"chart-5": "#f4b8e4",
	sidebar: "#292c3c",
	"sidebar-foreground": "#c6d0f5",
	"sidebar-primary": "#ca9ee6",
	"sidebar-primary-foreground": "#303446",
	"sidebar-accent": "#414559",
	"sidebar-accent-foreground": "#c6d0f5",
	"sidebar-border": "#626880",
	"sidebar-ring": "#ca9ee6"
});
// src/client/themes/catppuccin-latte.ts
var catppuccin_latte_default = defineTheme({
	background: "#eff1f5",
	foreground: "#4c4f69",
	card: "#e6e9ef",
	"card-foreground": "#4c4f69",
	popover: "#e6e9ef",
	"popover-foreground": "#4c4f69",
	primary: "#8839ef",
	"primary-foreground": "#eff1f5",
	secondary: "#dce0e8",
	"secondary-foreground": "#4c4f69",
	muted: "#dce0e8",
	"muted-foreground": "#7c7f93",
	accent: "#ccd0da",
	"accent-foreground": "#4c4f69",
	destructive: "#d20f39",
	"destructive-foreground": "#eff1f5",
	border: "#bcc0cc",
	input: "#bcc0cc",
	ring: "#8839ef",
	"chart-1": "#8839ef",
	"chart-2": "#1e66f5",
	"chart-3": "#40a02b",
	"chart-4": "#df8e1d",
	"chart-5": "#ea76cb",
	sidebar: "#e6e9ef",
	"sidebar-foreground": "#4c4f69",
	"sidebar-primary": "#8839ef",
	"sidebar-primary-foreground": "#eff1f5",
	"sidebar-accent": "#ccd0da",
	"sidebar-accent-foreground": "#4c4f69",
	"sidebar-border": "#bcc0cc",
	"sidebar-ring": "#8839ef"
});
// src/client/themes/catppuccin-macchiato.ts
var catppuccin_macchiato_default = defineTheme({
	background: "#24273a",
	foreground: "#cad3f5",
	card: "#1e2030",
	"card-foreground": "#cad3f5",
	popover: "#1e2030",
	"popover-foreground": "#cad3f5",
	primary: "#c6a0f6",
	"primary-foreground": "#24273a",
	secondary: "#363a4f",
	"secondary-foreground": "#cad3f5",
	muted: "#363a4f",
	"muted-foreground": "#a5adcb",
	accent: "#494d64",
	"accent-foreground": "#cad3f5",
	destructive: "#ed8796",
	"destructive-foreground": "#24273a",
	border: "#5b6078",
	input: "#5b6078",
	ring: "#c6a0f6",
	"chart-1": "#c6a0f6",
	"chart-2": "#8aadf4",
	"chart-3": "#a6da95",
	"chart-4": "#eed49f",
	"chart-5": "#f5bde6",
	sidebar: "#1e2030",
	"sidebar-foreground": "#cad3f5",
	"sidebar-primary": "#c6a0f6",
	"sidebar-primary-foreground": "#24273a",
	"sidebar-accent": "#363a4f",
	"sidebar-accent-foreground": "#cad3f5",
	"sidebar-border": "#5b6078",
	"sidebar-ring": "#c6a0f6"
});
// src/client/themes/catppuccin-mocha.ts
var catppuccin_mocha_default = defineTheme({
	background: "#1e1e2e",
	foreground: "#cdd6f4",
	card: "#24273a",
	"card-foreground": "#cdd6f4",
	popover: "#24273a",
	"popover-foreground": "#cdd6f4",
	primary: "#cba6f7",
	"primary-foreground": "#1e1e2e",
	secondary: "#313244",
	"secondary-foreground": "#cdd6f4",
	muted: "#313244",
	"muted-foreground": "#a6adc8",
	accent: "#45475a",
	"accent-foreground": "#cdd6f4",
	destructive: "#f38ba8",
	"destructive-foreground": "#1e1e2e",
	border: "#45475a",
	input: "#45475a",
	ring: "#cba6f7",
	"chart-1": "#cba6f7",
	"chart-2": "#89b4fa",
	"chart-3": "#a6e3a1",
	"chart-4": "#f9e2af",
	"chart-5": "#f5c2e7",
	sidebar: "#181825",
	"sidebar-foreground": "#cdd6f4",
	"sidebar-primary": "#cba6f7",
	"sidebar-primary-foreground": "#1e1e2e",
	"sidebar-accent": "#313244",
	"sidebar-accent-foreground": "#cdd6f4",
	"sidebar-border": "#45475a",
	"sidebar-ring": "#cba6f7"
});
// src/client/themes/catppuccin-mocha-mauve.ts
var catppuccin_mocha_mauve_default = defineTheme({
	...catppuccin_mocha_default.light,
	primary: "#cba6f7",
	ring: "#cba6f7",
	"chart-1": "#cba6f7",
	"sidebar-primary": "#cba6f7"
});
// src/client/themes/catppuccin-mocha-pink.ts
var catppuccin_mocha_pink_default = defineTheme({
	...catppuccin_mocha_default.light,
	primary: "#f5c2e7",
	ring: "#f5c2e7",
	"chart-1": "#f5c2e7",
	"sidebar-primary": "#f5c2e7"
});
// src/client/themes/catppuccin-mocha-sky.ts
var catppuccin_mocha_sky_default = defineTheme({
	...catppuccin_mocha_default.light,
	primary: "#89dceb",
	ring: "#89dceb",
	"chart-1": "#89dceb",
	"sidebar-primary": "#89dceb"
});
// src/client/themes/catppuccin-mocha-teal.ts
var catppuccin_mocha_teal_default = defineTheme({
	...catppuccin_mocha_default.light,
	primary: "#94e2d5",
	ring: "#94e2d5",
	"chart-1": "#94e2d5",
	"sidebar-primary": "#94e2d5"
});
// src/client/themes/cyberpunk.ts
var cyberpunk_default = defineTheme({
	background: "#090019",
	foreground: "#f8f8f2",
	card: "#17002e",
	"card-foreground": "#f8f8f2",
	popover: "#17002e",
	"popover-foreground": "#f8f8f2",
	primary: "#ff2a6d",
	"primary-foreground": "#090019",
	secondary: "#240046",
	"secondary-foreground": "#f8f8f2",
	muted: "#240046",
	"muted-foreground": "#b8a4c9",
	accent: "#3a096c",
	"accent-foreground": "#f8f8f2",
	destructive: "#ff2a6d",
	"destructive-foreground": "#090019",
	border: "#5d1f89",
	input: "#5d1f89",
	ring: "#05d9e8",
	sidebar: "#060010",
	"sidebar-foreground": "#f8f8f2",
	"sidebar-primary": "#ff2a6d",
	"sidebar-primary-foreground": "#090019",
	"sidebar-accent": "#240046",
	"sidebar-accent-foreground": "#f8f8f2",
	"sidebar-border": "#5d1f89",
	"sidebar-ring": "#05d9e8"
});
// src/client/themes/default.ts
var default_default = defineTheme({
	"font-sans": "\"Inter\", sans-serif",
	"font-mono": "\"Fira Code\", monospace",
	"font-serif": "\"Merriweather\", serif",
	background: "oklch(1 0 0)",
	foreground: "oklch(0.141 0.005 285.823)",
	card: "oklch(1 0 0)",
	"card-foreground": "oklch(0.141 0.005 285.823)",
	popover: "oklch(1 0 0)",
	"popover-foreground": "oklch(0.141 0.005 285.823)",
	primary: "oklch(0.21 0.006 285.885)",
	"primary-foreground": "oklch(0.985 0 0)",
	secondary: "oklch(0.967 0.001 286.375)",
	"secondary-foreground": "oklch(0.21 0.006 285.885)",
	muted: "oklch(0.967 0.001 286.375)",
	"muted-foreground": "oklch(0.552 0.016 285.938)",
	accent: "oklch(0.967 0.001 286.375)",
	"accent-foreground": "oklch(0.21 0.006 285.885)",
	destructive: "oklch(0.577 0.245 27.325)",
	"destructive-foreground": "oklch(0.985 0 0)",
	border: "oklch(0.92 0.004 286.32)",
	input: "oklch(0.92 0.004 286.32)",
	ring: "oklch(0.705 0.015 286.067)",
	"chart-1": "oklch(0.646 0.222 41.116)",
	"chart-2": "oklch(0.6 0.118 184.704)",
	"chart-3": "oklch(0.398 0.07 227.392)",
	"chart-4": "oklch(0.828 0.189 84.429)",
	"chart-5": "oklch(0.769 0.188 70.08)",
	radius: "0.625rem",
	sidebar: "oklch(0.985 0 0)",
	"sidebar-foreground": "oklch(0.141 0.005 285.823)",
	"sidebar-primary": "oklch(0.21 0.006 285.885)",
	"sidebar-primary-foreground": "oklch(0.985 0 0)",
	"sidebar-accent": "oklch(0.967 0.001 286.375)",
	"sidebar-accent-foreground": "oklch(0.21 0.006 285.885)",
	"sidebar-border": "oklch(0.92 0.004 286.32)",
	"sidebar-ring": "oklch(0.705 0.015 286.067)"
}, {
	"font-sans": "\"Inter\", sans-serif",
	"font-mono": "\"Fira Code\", monospace",
	"font-serif": "\"Merriweather\", serif",
	background: "oklch(0.141 0.005 285.823)",
	foreground: "oklch(0.985 0 0)",
	card: "oklch(0.141 0.005 285.823)",
	"card-foreground": "oklch(0.985 0 0)",
	popover: "oklch(0.141 0.005 285.823)",
	"popover-foreground": "oklch(0.985 0 0)",
	primary: "oklch(0.985 0 0)",
	"primary-foreground": "oklch(0.21 0.006 285.885)",
	secondary: "oklch(0.274 0.006 286.033)",
	"secondary-foreground": "oklch(0.985 0 0)",
	muted: "oklch(0.274 0.006 286.033)",
	"muted-foreground": "oklch(0.705 0.015 286.067)",
	accent: "oklch(0.274 0.006 286.033)",
	"accent-foreground": "oklch(0.985 0 0)",
	destructive: "oklch(0.396 0.141 25.723)",
	"destructive-foreground": "oklch(0.637 0.237 25.331)",
	border: "oklch(0.274 0.006 286.033)",
	input: "oklch(0.274 0.006 286.033)",
	ring: "oklch(0.442 0.017 285.786)",
	"chart-1": "oklch(0.488 0.243 264.376)",
	"chart-2": "oklch(0.696 0.17 162.48)",
	"chart-3": "oklch(0.769 0.188 70.08)",
	"chart-4": "oklch(0.627 0.265 303.9)",
	"chart-5": "oklch(0.645 0.246 16.439)",
	radius: "0.625rem",
	sidebar: "oklch(0.21 0.006 285.885)",
	"sidebar-foreground": "oklch(0.985 0 0)",
	"sidebar-primary": "oklch(0.488 0.243 264.376)",
	"sidebar-primary-foreground": "oklch(0.985 0 0)",
	"sidebar-accent": "oklch(0.274 0.006 286.033)",
	"sidebar-accent-foreground": "oklch(0.985 0 0)",
	"sidebar-border": "oklch(0.274 0.006 286.033)",
	"sidebar-ring": "oklch(0.442 0.017 285.786)"
});
// src/client/themes/dracula.ts
var dracula_default = defineTheme({
	background: "oklch(0.245 0.025 285)",
	foreground: "oklch(0.93 0.035 95)",
	card: "oklch(0.275 0.025 285)",
	"card-foreground": "oklch(0.93 0.035 95)",
	popover: "oklch(0.275 0.025 285)",
	"popover-foreground": "oklch(0.93 0.035 95)",
	primary: "oklch(0.78 0.12 300)",
	"primary-foreground": "oklch(0.20 0.025 285)",
	secondary: "oklch(0.34 0.025 285)",
	"secondary-foreground": "oklch(0.93 0.035 95)",
	muted: "oklch(0.34 0.025 285)",
	"muted-foreground": "oklch(0.72 0.045 285)",
	accent: "oklch(0.34 0.025 285)",
	"accent-foreground": "oklch(0.93 0.035 95)",
	destructive: "oklch(0.68 0.18 20)",
	"destructive-foreground": "oklch(0.93 0.035 95)",
	border: "oklch(0.39 0.025 285)",
	input: "oklch(0.39 0.025 285)",
	ring: "oklch(0.78 0.12 300)",
	sidebar: "oklch(0.215 0.025 285)",
	"sidebar-foreground": "oklch(0.93 0.035 95)",
	"sidebar-primary": "oklch(0.78 0.12 300)",
	"sidebar-primary-foreground": "oklch(0.20 0.025 285)",
	"sidebar-accent": "oklch(0.34 0.025 285)",
	"sidebar-accent-foreground": "oklch(0.93 0.035 95)",
	"sidebar-border": "oklch(0.39 0.025 285)",
	"sidebar-ring": "oklch(0.78 0.12 300)"
});
// src/client/themes/emerald.ts
var emerald_default = defineTheme({
	background: "#ecfdf5",
	foreground: "#064e3b",
	card: "#ffffff",
	"card-foreground": "#064e3b",
	popover: "#ffffff",
	"popover-foreground": "#064e3b",
	primary: "#059669",
	"primary-foreground": "#ecfdf5",
	secondary: "#d1fae5",
	"secondary-foreground": "#064e3b",
	muted: "#d1fae5",
	"muted-foreground": "#047857",
	accent: "#a7f3d0",
	"accent-foreground": "#064e3b",
	destructive: "#dc2626",
	"destructive-foreground": "#ffffff",
	border: "#6ee7b7",
	input: "#6ee7b7",
	ring: "#059669",
	sidebar: "#d1fae5",
	"sidebar-primary": "#059669",
	"sidebar-primary-foreground": "#ecfdf5",
	"sidebar-accent": "#a7f3d0",
	"sidebar-accent-foreground": "#064e3b",
	"sidebar-border": "#6ee7b7",
	"sidebar-ring": "#059669"
});
// src/client/themes/everforest.ts
var everforest_default = defineTheme({
	background: "#2d353b",
	foreground: "#d3c6aa",
	card: "#343f44",
	cardForeground: "#d3c6aa",
	popover: "#343f44",
	popoverForeground: "#d3c6aa",
	primary: "#a7c080",
	primaryForeground: "#2d353b",
	secondary: "#3d484d",
	secondaryForeground: "#d3c6aa",
	muted: "#3d484d",
	mutedForeground: "#9da9a0",
	accent: "#4f5b58",
	accentForeground: "#d3c6aa",
	destructive: "#e67e80",
	destructiveForeground: "#2d353b",
	chart1: "#a7c080",
	chart2: "#e6c384",
	chart3: "#e67e80",
	chart4: "#d3c6aa",
	chart5: "#4f5b58",
	border: "#4f5b58",
	input: "#4f5b58",
	ring: "#a7c080",
	sidebar: "#272e33",
	sidebarForeground: "#d3c6aa",
	sidebarPrimary: "#a7c080",
	sidebarPrimaryForeground: "#2d353b",
	sidebarAccent: "#3d484d",
	sidebarAccentForeground: "#d3c6aa",
	sidebarBorder: "#4f5b58",
	sidebarRing: "#a7c080"
});
// src/client/themes/forest.ts
var forest_default = defineTheme({
	background: "#14261e",
	foreground: "#e4f0e8",
	card: "#1b3328",
	"card-foreground": "#e4f0e8",
	popover: "#1b3328",
	"popover-foreground": "#e4f0e8",
	primary: "#86c98b",
	"primary-foreground": "#14261e",
	secondary: "#274536",
	"secondary-foreground": "#e4f0e8",
	muted: "#274536",
	"muted-foreground": "#a6bdaa",
	accent: "#365b43",
	"accent-foreground": "#e4f0e8",
	destructive: "#e57373",
	"destructive-foreground": "#14261e",
	border: "#426b50",
	input: "#426b50",
	ring: "#86c98b",
	sidebar: "#0e1d15",
	"sidebar-primary": "#86c98b"
});
// src/client/themes/kanagawa.ts
var kanagawa_default = defineTheme({
	background: "#1f1f28",
	foreground: "#dcd7ba",
	card: "#2a2a37",
	"card-foreground": "#dcd7ba",
	popover: "#2a2a37",
	"popover-foreground": "#dcd7ba",
	primary: "#7e9cd8",
	"primary-foreground": "#1f1f28",
	secondary: "#363646",
	"secondary-foreground": "#dcd7ba",
	muted: "#363646",
	"muted-foreground": "#a6a69c",
	accent: "#54546d",
	"accent-foreground": "#dcd7ba",
	destructive: "#c34043",
	"destructive-foreground": "#fff",
	border: "#54546d",
	input: "#54546d",
	ring: "#7e9cd8",
	sidebar: "#191922",
	"sidebar-foreground": "#dcd7ba",
	"sidebar-primary": "#7e9cd8",
	"sidebar-primary-foreground": "#1f1f28",
	"sidebar-accent": "#363646",
	"sidebar-accent-foreground": "#dcd7ba",
	"sidebar-border": "#54546d",
	"sidebar-ring": "#7e9cd8"
});
// src/client/themes/midnight.ts
var midnight_default = defineTheme({
	background: "#0b1020",
	foreground: "#dbeafe",
	card: "#121a30",
	"cardForeground": "#dbeafe",
	popover: "#121a30",
	"popoverForeground": "#dbeafe",
	primary: "#60a5fa",
	"primaryForeground": "#0b1020",
	secondary: "#1b2848",
	"secondaryForeground": "#dbeafe",
	muted: "#1b2848",
	"mutedForeground": "#8fa6c9",
	accent: "#273a63",
	"accentForeground": "#dbeafe",
	destructive: "#f87171",
	"destructiveForeground": "#0b1020",
	border: "#304675",
	input: "#304675",
	ring: "#60a5fa",
	sidebar: "#070b16",
	sidebarForeground: "#dbeafe",
	"sidebarPrimary": "#60a5fa"
});
// src/client/themes/nord.ts
var nord_default = defineTheme({
	background: "#2e3440",
	foreground: "#d8dee9",
	card: "#3b4252",
	"card-foreground": "#eceff4",
	popover: "#3b4252",
	"popover-foreground": "#eceff4",
	primary: "#88c0d0",
	"primary-foreground": "#2e3440",
	secondary: "#434c5e",
	"secondary-foreground": "#e5e9f0",
	muted: "#434c5e",
	"muted-foreground": "#aeb8c5",
	accent: "#4c566a",
	"accent-foreground": "#eceff4",
	destructive: "#bf616a",
	"destructive-foreground": "#eceff4",
	border: "#4c566a",
	input: "#4c566a",
	ring: "#88c0d0",
	sidebar: "#272c36",
	"sidebar-foreground": "#d8dee9",
	"sidebar-primary": "#88c0d0",
	"sidebar-primary-foreground": "#2e3440",
	"sidebar-accent": "#434c5e",
	"sidebar-accent-foreground": "#eceff4",
	"sidebar-border": "#4c566a",
	"sidebar-ring": "#88c0d0"
});
// src/client/themes/ocean.ts
var ocean_default = defineTheme({
	background: "#0b1d2a",
	foreground: "#d9f0ff",
	card: "#102b3e",
	cardForeground: "#d9f0ff",
	popover: "#102b3e",
	popoverForeground: "#d9f0ff",
	primary: "#00a8e8",
	primaryForeground: "#06141d",
	secondary: "#16394f",
	secondaryForeground: "#d9f0ff",
	muted: "#16394f",
	mutedForeground: "#91b4c8",
	accent: "#1d4d68",
	accentForeground: "#d9f0ff",
	destructive: "#ff6b6b",
	destructiveForeground: "#06141d",
	border: "#1d4d68",
	input: "#1d4d68",
	ring: "#00a8e8",
	sidebar: "#071722",
	sidebarForeground: "#d9f0ff",
	sidebarPrimary: "#00a8e8",
	sidebarPrimaryForeground: "#06141d",
	sidebarAccent: "#16394f",
	sidebarAccentForeground: "#d9f0ff",
	sidebarBorder: "#1d4d68",
	sidebarRing: "#00a8e8",
	chart1: "#00a8e8",
	chart2: "#16394f",
	chart3: "#1d4d68",
	chart4: "#ff6b6b",
	chart5: "#d9f0ff"
});
// src/client/themes/pastel.ts
var pastel_default = defineTheme({
	background: "#fff7fb",
	foreground: "#51445a",
	card: "#ffffff",
	"card-foreground": "#51445a",
	popover: "#ffffff",
	"popover-foreground": "#51445a",
	primary: "#a78bfa",
	"primary-foreground": "#ffffff",
	secondary: "#fce7f3",
	"secondary-foreground": "#51445a",
	muted: "#f3e8ff",
	"muted-foreground": "#93869c",
	accent: "#dbeafe",
	"accent-foreground": "#51445a",
	destructive: "#fb7185",
	"destructive-foreground": "#ffffff",
	border: "#eadff0",
	input: "#eadff0",
	ring: "#a78bfa",
	sidebar: "#fdf4ff",
	"sidebar-primary": "#a78bfa"
});
// src/client/themes/rose-pine.ts
var rose_pine_default = defineTheme({
	background: "#191724",
	foreground: "#e0def4",
	card: "#1f1d2e",
	"card-foreground": "#e0def4",
	popover: "#1f1d2e",
	"popover-foreground": "#e0def4",
	primary: "#c4a7e7",
	"primary-foreground": "#191724",
	secondary: "#26233a",
	"secondary-foreground": "#e0def4",
	muted: "#26233a",
	"muted-foreground": "#908caa",
	accent: "#403d52",
	"accent-foreground": "#e0def4",
	destructive: "#eb6f92",
	"destructive-foreground": "#191724",
	border: "#403d52",
	input: "#403d52",
	ring: "#c4a7e7",
	sidebar: "#16141f",
	"sidebar-foreground": "#e0def4",
	"sidebar-primary": "#c4a7e7",
	"sidebar-primary-foreground": "#191724",
	"sidebar-accent": "#26233a",
	"sidebar-accent-foreground": "#e0def4",
	"sidebar-border": "#403d52",
	"sidebar-ring": "#c4a7e7"
});
// src/client/themes/rose.ts
var rose_default = defineTheme({
	background: "#fff1f2",
	foreground: "#4c0519",
	card: "#ffffff",
	"card-foreground": "#4c0519",
	popover: "#ffffff",
	"popover-foreground": "#4c0519",
	primary: "#e11d48",
	"primary-foreground": "#fff1f2",
	secondary: "#ffe4e6",
	"secondary-foreground": "#4c0519",
	muted: "#ffe4e6",
	"muted-foreground": "#be123c",
	accent: "#fecdd3",
	"accent-foreground": "#4c0519",
	destructive: "#be123c",
	"destructive-foreground": "#ffffff",
	border: "#fda4af",
	input: "#fda4af",
	ring: "#e11d48",
	sidebar: "#ffe4e6",
	"sidebar-primary": "#e11d48"
});
// src/client/themes/slate.ts
var slate_default = defineTheme({
	background: "#0f172a",
	foreground: "#e2e8f0",
	card: "#1e293b",
	"card-foreground": "#e2e8f0",
	popover: "#1e293b",
	"popover-foreground": "#e2e8f0",
	primary: "#94a3b8",
	"primary-foreground": "#0f172a",
	secondary: "#273549",
	"secondary-foreground": "#e2e8f0",
	muted: "#273549",
	"muted-foreground": "#94a3b8",
	accent: "#334155",
	"accent-foreground": "#e2e8f0",
	destructive: "#f87171",
	"destructive-foreground": "#0f172a",
	border: "#475569",
	input: "#475569",
	ring: "#94a3b8",
	sidebar: "#0b1120",
	"sidebar-primary": "#94a3b8"
});
// src/client/themes/solarized.ts
var solarized_default = defineTheme({
	background: "#002b36",
	foreground: "#839496",
	card: "#073642",
	"card-foreground": "#93a1a1",
	popover: "#073642",
	"popover-foreground": "#93a1a1",
	primary: "#268bd2",
	"primary-foreground": "#fdf6e3",
	secondary: "#0b4654",
	"secondary-foreground": "#93a1a1",
	muted: "#0b4654",
	"muted-foreground": "#657b83",
	accent: "#14515f",
	"accent-foreground": "#eee8d5",
	destructive: "#dc322f",
	"destructive-foreground": "#fdf6e3",
	border: "#14515f",
	input: "#14515f",
	ring: "#268bd2",
	sidebar: "#00212b",
	"sidebar-foreground": "#93a1a1",
	"sidebar-primary": "#268bd2",
	"sidebar-primary-foreground": "#fdf6e3",
	"sidebar-accent": "#0b4654",
	"sidebar-accent-foreground": "#eee8d5",
	"sidebar-border": "#14515f",
	"sidebar-ring": "#268bd2"
});
// src/client/themes/stone.ts
var stone_default = defineTheme({
	background: "#1c1917",
	foreground: "#f5f5f4",
	card: "#292524",
	"card-foreground": "#f5f5f4",
	popover: "#292524",
	"popover-foreground": "#f5f5f4",
	primary: "#d6d3d1",
	"primary-foreground": "#1c1917",
	secondary: "#44403c",
	"secondary-foreground": "#f5f5f4",
	muted: "#44403c",
	"muted-foreground": "#a8a29e",
	accent: "#57534e",
	"accent-foreground": "#f5f5f4",
	destructive: "#f87171",
	"destructive-foreground": "#1c1917",
	border: "#57534e",
	input: "#57534e",
	ring: "#d6d3d1",
	sidebar: "#141210",
	"sidebar-primary": "#d6d3d1"
});
// src/client/themes/sunset.ts
var sunset_default = defineTheme({
	background: "#2b1d2f",
	foreground: "#fff1e8",
	card: "#38243b",
	"card-foreground": "#fff1e8",
	popover: "#38243b",
	"popover-foreground": "#fff1e8",
	primary: "#fb923c",
	"primary-foreground": "#2b1d2f",
	secondary: "#503044",
	"secondary-foreground": "#fff1e8",
	muted: "#503044",
	"muted-foreground": "#d5abb6",
	accent: "#6e3b50",
	"accent-foreground": "#fff1e8",
	destructive: "#fb7185",
	"destructive-foreground": "#2b1d2f",
	border: "#79445b",
	input: "#79445b",
	ring: "#fb923c",
	sidebar: "#211624",
	"sidebar-primary": "#fb923c"
});
// src/client/themes/synthwave.ts
var synthwave_default = defineTheme({
	background: "#241b2f",
	foreground: "#fdf0ff",
	card: "#30233e",
	"card-foreground": "#fdf0ff",
	popover: "#30233e",
	"popover-foreground": "#fdf0ff",
	primary: "#f92aad",
	"primary-foreground": "#241b2f",
	secondary: "#3d2d4f",
	"secondary-foreground": "#fdf0ff",
	muted: "#3d2d4f",
	"muted-foreground": "#c6a9d3",
	accent: "#513966",
	"accent-foreground": "#fdf0ff",
	destructive: "#ff5c8a",
	"destructive-foreground": "#241b2f",
	border: "#694a82",
	input: "#694a82",
	ring: "#00d9ff",
	sidebar: "#1b1424",
	"sidebar-foreground": "#fdf0ff",
	"sidebar-primary": "#f92aad",
	"sidebar-primary-foreground": "#241b2f",
	"sidebar-accent": "#3d2d4f",
	"sidebar-accent-foreground": "#fdf0ff",
	"sidebar-border": "#694a82",
	"sidebar-ring": "#00d9ff"
});
// src/client/themes/tokyo-night.ts
var tokyo_night_default = defineTheme({
	background: "#1a1b26",
	foreground: "#c0caf5",
	card: "#24283b",
	"card-foreground": "#c0caf5",
	popover: "#24283b",
	"popover-foreground": "#c0caf5",
	primary: "#7aa2f7",
	"primary-foreground": "#1a1b26",
	secondary: "#292e42",
	"secondary-foreground": "#c0caf5",
	muted: "#292e42",
	"muted-foreground": "#7982a9",
	accent: "#3b4261",
	"accent-foreground": "#c0caf5",
	destructive: "#f7768e",
	"destructive-foreground": "#1a1b26",
	border: "#3b4261",
	input: "#3b4261",
	ring: "#7aa2f7",
	sidebar: "#16161e",
	"sidebar-foreground": "#c0caf5",
	"sidebar-primary": "#7aa2f7",
	"sidebar-primary-foreground": "#1a1b26",
	"sidebar-accent": "#292e42",
	"sidebar-accent-foreground": "#c0caf5",
	"sidebar-border": "#3b4261",
	"sidebar-ring": "#7aa2f7"
});
// src/client/themes/violet.ts
var violet_default = defineTheme({
	background: "#f5f3ff",
	foreground: "#2e1065",
	card: "#ffffff",
	"card-foreground": "#2e1065",
	popover: "#ffffff",
	"popover-foreground": "#2e1065",
	primary: "#7c3aed",
	"primary-foreground": "#f5f3ff",
	secondary: "#ede9fe",
	"secondary-foreground": "#2e1065",
	muted: "#ede9fe",
	"muted-foreground": "#6d28d9",
	accent: "#ddd6fe",
	"accent-foreground": "#2e1065",
	destructive: "#e11d48",
	"destructive-foreground": "#ffffff",
	border: "#c4b5fd",
	input: "#c4b5fd",
	ring: "#7c3aed",
	sidebar: "#ede9fe",
	"sidebar-primary": "#7c3aed"
});
// src/client/themes/zinc.ts
var zinc_default = defineTheme({
	background: "#18181b",
	foreground: "#f4f4f5",
	card: "#27272a",
	"card-foreground": "#f4f4f5",
	popover: "#27272a",
	"popover-foreground": "#f4f4f5",
	primary: "#d4d4d8",
	"primary-foreground": "#18181b",
	secondary: "#3f3f46",
	"secondary-foreground": "#f4f4f5",
	muted: "#3f3f46",
	"muted-foreground": "#a1a1aa",
	accent: "#52525b",
	"accent-foreground": "#f4f4f5",
	destructive: "#f87171",
	"destructive-foreground": "#18181b",
	border: "#52525b",
	input: "#52525b",
	ring: "#d4d4d8",
	sidebar: "#111113",
	"sidebar-primary": "#d4d4d8"
});
// src/client/composables/useThemes.ts
var files = /* #__PURE__ */ Object.assign({
	"../themes/amber.ts": amber_default,
	"../themes/catppuccin-frappe.ts": catppuccin_frappe_default,
	"../themes/catppuccin-latte.ts": catppuccin_latte_default,
	"../themes/catppuccin-macchiato.ts": catppuccin_macchiato_default,
	"../themes/catppuccin-mocha-mauve.ts": catppuccin_mocha_mauve_default,
	"../themes/catppuccin-mocha-pink.ts": catppuccin_mocha_pink_default,
	"../themes/catppuccin-mocha-sky.ts": catppuccin_mocha_sky_default,
	"../themes/catppuccin-mocha-teal.ts": catppuccin_mocha_teal_default,
	"../themes/catppuccin-mocha.ts": catppuccin_mocha_default,
	"../themes/cyberpunk.ts": cyberpunk_default,
	"../themes/default.ts": default_default,
	"../themes/dracula.ts": dracula_default,
	"../themes/emerald.ts": emerald_default,
	"../themes/everforest.ts": everforest_default,
	"../themes/forest.ts": forest_default,
	"../themes/kanagawa.ts": kanagawa_default,
	"../themes/midnight.ts": midnight_default,
	"../themes/nord.ts": nord_default,
	"../themes/ocean.ts": ocean_default,
	"../themes/pastel.ts": pastel_default,
	"../themes/rose-pine.ts": rose_pine_default,
	"../themes/rose.ts": rose_default,
	"../themes/slate.ts": slate_default,
	"../themes/solarized.ts": solarized_default,
	"../themes/stone.ts": stone_default,
	"../themes/sunset.ts": sunset_default,
	"../themes/synthwave.ts": synthwave_default,
	"../themes/tokyo-night.ts": tokyo_night_default,
	"../themes/violet.ts": violet_default,
	"../themes/zinc.ts": zinc_default
});
var themes = [];
Object.entries(files).forEach(([path, module]) => {
	const themeId = path.split("/").pop()?.replace(".ts", "") || "default";
	themes.push({
		...module,
		id: themeId
	});
});
themes.sort((a, b) => {
	if (a.id === "default") return -1;
	if (b.id === "default") return 1;
	return 0;
});
function useThemes() {
	return themes;
}
// src/client/composables/useFonts.ts
var fonts = [
	{
		id: "roboto",
		name: "Roboto",
		family: "\"Roboto\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap"
	},
	{
		id: "inter",
		name: "Inter",
		family: "\"Inter\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
	},
	{
		id: "open-sans",
		name: "Open Sans",
		family: "\"Open Sans\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&display=swap"
	},
	{
		id: "jetbrains-mono",
		name: "JetBrains Mono",
		family: "\"JetBrains Mono\", monospace",
		url: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap"
	},
	{
		id: "poppins",
		name: "Poppins",
		family: "\"Poppins\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
	},
	{
		id: "montserrat",
		name: "Montserrat",
		family: "\"Montserrat\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap"
	},
	{
		id: "lato",
		name: "Lato",
		family: "\"Lato\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap"
	},
	{
		id: "nunito",
		name: "Nunito",
		family: "\"Nunito\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700&display=swap"
	},
	{
		id: "source-sans-3",
		name: "Source Sans 3",
		family: "\"Source Sans 3\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700&display=swap"
	},
	{
		id: "merriweather",
		name: "Merriweather",
		family: "\"Merriweather\", serif",
		url: "https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&display=swap"
	},
	{
		id: "playfair-display",
		name: "Playfair Display",
		family: "\"Playfair Display\", serif",
		url: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap"
	},
	{
		id: "dm-sans",
		name: "DM Sans",
		family: "\"DM Sans\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap"
	},
	{
		id: "manrope",
		name: "Manrope",
		family: "\"Manrope\", sans-serif",
		url: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap"
	},
	{
		id: "fira-code",
		name: "Fira Code",
		family: "\"Fira Code\", monospace",
		url: "https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&display=swap"
	}
];
function useFonts() {
	return fonts;
}
// src/client/composables/useRadii.ts
var radii = [
	{
		id: "none",
		value: "0"
	},
	{
		id: "sm",
		value: "0.375rem"
	},
	{
		id: "md",
		value: "0.625rem"
	},
	{
		id: "xl",
		value: "0.875rem"
	},
	{
		id: "2xl",
		value: "1.25rem"
	}
];
function useRadii() {
	return radii;
}
// src/client/hooks/css.ts
var css_exports = /* @__PURE__ */ __exportAll({ default: () => css_default });
var css_default = class extends LifecycleHook {
	registerTheme() {
		const themes = useThemes();
		const themeId = config.get("branding.theme", "default");
		let theme = themes.find((theme) => theme.id === themeId);
		if (!theme) theme = themes.find((theme) => theme.id === "default");
		container.set("theme", theme);
		container.get("head").push({ style: [{
			id: "theme",
			innerHTML: themeToCss(theme),
			title: theme.id
		}] });
	}
	async registerAdminCss() {
		const head = container.get("head");
		const link = [];
		const style = [];
		link.push({
			id: "zenith-kit",
			rel: "stylesheet",
			href: styles_default$1
		});
		link.push({
			id: "zenith-kit-admin",
			rel: "stylesheet",
			href: styles_default
		});
		const fonts = useFonts();
		const radii = useRadii();
		const fontId = config.get("branding.fontFamily", "inter");
		const radiusId = config.get("branding.radius", "md");
		const currentFont = fonts.find((font) => font.id === fontId) || fonts.find((font) => font.id === "inter");
		const currentRadius = radii.find((radius) => radius.id === radiusId || radius.value === radiusId) || radii.find((radius) => radius.id === "md");
		style.push({
			id: "branding-preferences",
			innerHTML: `:root { --radius: ${currentRadius.value}; --font-sans: ${currentFont.family}; }`
		});
		link.push({
			id: "branding-font",
			rel: "stylesheet",
			href: currentFont.url
		});
		head.push({
			style,
			link
		});
	}
	async register() {}
};
// src/client/hooks/icons.ts
var icons_exports = /* @__PURE__ */ __exportAll({ default: () => icons_default });
var icons_default = class extends LifecycleHook {
	async register() {
		new IconService().load();
	}
};
// src/client/hooks/layout.ts
var layout_exports = /* @__PURE__ */ __exportAll({ default: () => layout_default });
var layout_default = class extends LifecycleHook {
	order = 11;
	async register() {
		const layout = new LayoutService();
		layout.add({
			id: "default",
			component: defineAsyncComponent(() => import("./assets/DefaultLayout-qIFX-2m_.js"))
		});
		container.set(LayoutService, layout);
		await emmitter.emitAndWait("layout:registered", { layout });
		const route = router.vueRouter.currentRoute;
		layout.setCurrent(route.meta?.layout);
		layout.setOptions(route.meta?.layoutOptions || {});
		router.vueRouter.beforeEach(async (to, from) => {
			if (to.path === from.path) return true;
			layout.setCurrent(to.meta?.layout || null);
			layout.setOptions(to.meta?.layoutOptions || {});
			return true;
		});
	}
};
// src/client/hooks/menu.ts
var menu_exports = /* @__PURE__ */ __exportAll({ default: () => menu_default });
var menu_default = class extends LifecycleHook {
	async register() {
		const menu = { add(item) {
			logger.warn("menu is deprecated and was moved to admin plugin", item);
			if (container.has("AdminService")) container.get("AdminService").menu.add(item);
		} };
		container.set(MenuService, menu);
		await emmitter.emitAndWait("menu:registered", { menu });
	}
};
// src/client/guards/setup.ts
var setupGuard = (to) => {
	const setup = config.get("setup");
	const completed = !setup?.need_database && !setup?.need_plugins;
	if (completed && to.path.startsWith("/setup")) return "/";
	if (completed) return true;
	if (!to.path.startsWith("/setup")) return "/setup";
	if (!setup?.need_database && to.path === "/setup/database") return "/setup/plugins";
	if (to.path === "/setup") return true;
	return true;
};
// src/client/hooks/router.ts
var router_exports = /* @__PURE__ */ __exportAll({ default: () => router_default });
var router_default = class extends LifecycleHook {
	aliases = ["router"];
	order = 10;
	async register() {
		const router = new RouterService({ ssr: true });
		container.set(RouterService, router);
		await emmitter.emitAndWait("router:registered", { router });
	}
	async load() {
		const router = container.get(RouterService);
		container.set("route", router.vueRouter.currentRoute);
		router.beforeEach(setupGuard);
		router.beforeEach(async (to) => {
			container.set("route", to);
			return true;
		});
		router.addSource({
			files: /* #__PURE__ */ Object.assign({
				"../pages/admin/index.vue": () => import("./assets/admin-ChuvAFZw.js"),
				"../pages/admin/migrations/index.vue": () => import("./assets/migrations-CUeUhcTt.js"),
				"../pages/admin/plugins/[pluginId]/index.vue": () => import("./assets/_pluginId_-S4kuq_Ly.js"),
				"../pages/admin/plugins/[pluginId]/update-bundle.vue": () => import("./assets/update-bundle-BKvkZiUe.js"),
				"../pages/admin/plugins/[pluginId]/update-git.vue": () => import("./assets/update-git-BQtn3OYQ.js"),
				"../pages/admin/plugins/[pluginId]/update.vue": () => import("./assets/update-CjrdjPt9.js"),
				"../pages/admin/plugins/index.vue": () => import("./assets/plugins-BZCcY2T5.js"),
				"../pages/admin/plugins/install-bundle.vue": () => import("./assets/install-bundle-2ByP_Ptz.js"),
				"../pages/admin/plugins/install-git.vue": () => import("./assets/install-git-D5ZzreXw.js"),
				"../pages/admin/plugins/install.vue": () => import("./assets/install-G6Rhe4k1.js"),
				"../pages/admin/plugins/marketplace/[pluginId].vue": () => import("./assets/_pluginId_-B1TjnAJF.js"),
				"../pages/admin/plugins/marketplace.vue": () => import("./assets/marketplace-BQaOuWXC.js"),
				"../pages/admin/seeders/index.vue": () => import("./assets/seeders-C8CCZVWr.js"),
				"../pages/admin/settings/site/appearance.vue": () => import("./assets/appearance-DLqoqC-b.js"),
				"../pages/admin/settings/site/general.vue": () => import("./assets/general-DLlwPM5Q.js"),
				"../pages/components.vue": () => import("./assets/components-BRDZipY2.js"),
				"../pages/errors/404.vue": () => import("./assets/404-CNB_Ia2q.js"),
				"../pages/errors/[custom].vue": () => import("./assets/_custom_-C_szYcFk.js"),
				"../pages/hello.vue": () => import("./assets/hello-Dq6mi5kb.js"),
				"../pages/setup/database.vue": () => import("./assets/database-D1gPsiEx.js"),
				"../pages/setup/index.vue": () => import("./assets/setup-CBTUFk37.js"),
				"../pages/setup/plugins.vue": () => import("./assets/plugins-D6zrnvjm.js")
			}),
			strip: ["pages"],
			layout: "default",
			exclude: ["/admin", "/auth"]
		});
	}
	async boot() {
		const router = container.get(RouterService);
		const app = container.get("app");
		const homeRedirectPath = config.get("site.home_redirect_path", "/hello");
		const homePath = config.get("site.home_path", null);
		if (homeRedirectPath) router.vueRouter.addRoute({
			path: "/",
			redirect: homeRedirectPath
		});
		if (homePath && !homeRedirectPath) {
			const route = router.vueRouter.resolve(homePath);
			const record = route.matched[route.matched.length - 1];
			router.vueRouter.addRoute({
				...record,
				path: "/",
				name: "home"
			});
		}
		router.vueRouter.addRoute({
			path: "/:pathMatch(.*)*",
			component: () => import("./assets/404-CNB_Ia2q.js")
		});
		app.use(router.vueRouter);
	}
};
// src/client/hooks/services.ts
var services_exports = /* @__PURE__ */ __exportAll({ default: () => services_default });
var services_default = class extends LifecycleHook {
	async register() {
		const services = new ServiceRegistry();
		container.set(ServiceRegistry, services);
		await emmitter.emitAndWait("services:registered", { services });
	}
};
// src/client/hooks/theme.ts
var theme_exports = /* @__PURE__ */ __exportAll({ default: () => theme_default });
var theme_default = class extends LifecycleHook {
	async register() {
		const theme = {
			"font-sans": "\"Inter\", sans-serif",
			"font-mono": "\"Fira Code\", monospace",
			"font-serif": "\"Merriweather\", serif",
			background: "oklch(1 0 0)",
			foreground: "oklch(0.141 0.005 285.823)",
			card: "oklch(1 0 0)",
			"card-foreground": "oklch(0.141 0.005 285.823)",
			popover: "oklch(1 0 0)",
			"popover-foreground": "oklch(0.141 0.005 285.823)",
			primary: "oklch(0.21 0.006 285.885)",
			"primary-foreground": "oklch(0.985 0 0)",
			secondary: "oklch(0.967 0.001 286.375)",
			"secondary-foreground": "oklch(0.21 0.006 285.885)",
			muted: "oklch(0.967 0.001 286.375)",
			"muted-foreground": "oklch(0.552 0.016 285.938)",
			accent: "oklch(0.967 0.001 286.375)",
			"accent-foreground": "oklch(0.21 0.006 285.885)",
			destructive: "oklch(0.577 0.245 27.325)",
			"destructive-foreground": "oklch(0.985 0 0)",
			border: "oklch(0.92 0.004 286.32)",
			input: "oklch(0.92 0.004 286.32)",
			ring: "oklch(0.705 0.015 286.067)",
			"chart-1": "oklch(0.646 0.222 41.116)",
			"chart-2": "oklch(0.6 0.118 184.704)",
			"chart-3": "oklch(0.398 0.07 227.392)",
			"chart-4": "oklch(0.828 0.189 84.429)",
			"chart-5": "oklch(0.769 0.188 70.08)",
			radius: "0.625rem",
			sidebar: "oklch(0.985 0 0)",
			"sidebar-foreground": "oklch(0.141 0.005 285.823)",
			"sidebar-primary": "oklch(0.21 0.006 285.885)",
			"sidebar-primary-foreground": "oklch(0.985 0 0)",
			"sidebar-accent": "oklch(0.967 0.001 286.375)",
			"sidebar-accent-foreground": "oklch(0.21 0.006 285.885)",
			"sidebar-border": "oklch(0.92 0.004 286.32)",
			"sidebar-ring": "oklch(0.705 0.015 286.067)"
		};
		container.set("theme", {
			light: theme,
			dark: theme
		});
	}
};
// src/client/services/ToastSonnerService.ts
var ToastSonnerService = class extends ToastService {
	success(message) {
		toast$1.success(message);
	}
	error(message) {
		toast$1.error(message);
	}
};
// src/client/hooks/toast.ts
var toast_exports = /* @__PURE__ */ __exportAll({ default: () => ToastHook });
var ToastHook = class extends LifecycleHook {
	async register() {
		const toast = new ToastSonnerService();
		container.set(ToastService, toast);
	}
};
// \0rolldown_dynamic_import_helper.js
var _rolldown_dynamic_import_helper_default = (glob, path, segments) => {
	const query = path.lastIndexOf("?");
	const v = glob[query === -1 || query < path.lastIndexOf("/") ? path : path.slice(0, query)];
	if (v) return typeof v === "function" ? v() : Promise.resolve(v);
	return new Promise((_, reject) => {
		(typeof queueMicrotask === "function" ? queueMicrotask : setTimeout)(reject.bind(null, /* @__PURE__ */ new Error("Unknown variable dynamic import: " + path + (path.split("/").length !== segments ? ". Note that variables only represent file names one level deep." : ""))));
	});
};
// src/client/services/PluginService.ts
var PluginService = class PluginService {
	debug;
	logger;
	constructor() {
		this.logger = new LoggerService();
		this.debug = false;
	}
	static create() {
		return new PluginService();
	}
	setLogger(logger) {
		this.logger = logger;
		return this;
	}
	setDebug(debug) {
		this.debug = debug;
		return this;
	}
	async loadPluginEntry(fn, plugin) {
		const file = await fn();
		let load = null;
		const mod = file.default || file;
		if (typeof mod === "object" || typeof mod.load === "function") load = mod.load.bind(mod);
		if (typeof mod === "function") {
			const instance = new mod();
			if (typeof instance.load === "function") load = instance.load.bind(instance);
		}
		if (!load) {
			this.logger.warn("plugin wihout a load function, skipping...", { pluginId: plugin.id });
			return null;
		}
		await load();
		if (this.debug) this.logger.debug(`plugin loaded "${plugin.name}"`, plugin);
	}
	async loadNodeSide(plugin) {
		const { pathToFileURL } = await import("url");
		const url = pathToFileURL(plugin.entry);
		const fn = () => import(
			/* @vite-ignore */
			url.href
);
		await this.loadPluginEntry(fn, plugin);
	}
	async loadBrowserSide(plugin) {
		const url = new URL(plugin.entry, window.location.origin);
		const fn = () => import(
			/* @vite-ignore */
			url.toString()
);
		await this.loadPluginEntry(fn, plugin);
	}
	async loadPluginServerEntryDevelopmentMode(plugin) {
		const mod = await _rolldown_dynamic_import_helper_default(/* #__PURE__ */ Object.assign({}), `../.plugins/${plugin.id}.ts`, 3);
		const fn = mod.default || mod;
		plugin.entry = mod.__filename;
		await this.loadPluginEntry(fn, plugin);
	}
	async load() {
		const entries = container.get("plugin:entries");
		for await (const e of entries) {
			if (e.developmentMode) {
				await this.loadPluginServerEntryDevelopmentMode(e);
				continue;
			}
			if (!e.entry) {
				this.logger.warn("plugin without an entry, skipping...", { plugin: e });
				continue;
			}
			await this.loadNodeSide(e);
		}
	}
};
// src/shared/utils/defineGlobals.ts
function defineGlobals(container, logger) {
	globalThis.$try = tryCatch;
	globalThis.$t = (key, args = {}) => {
		if (container.has("LocalizationService")) return container.get("LocalizationService").t(key, args);
		let translation = key;
		if (!Object.keys(args).length) return translation;
		Object.entries(args).forEach(([key, value]) => {
			translation = translation.replace(`:${key}`, String(value));
		});
		return translation;
	};
	globalThis.$d = (date, opts) => {
		if (container.has("LocalizationService")) return container.get("LocalizationService").date(date, opts);
		return format(new Date(date), opts?.format || "yyyy-MM-dd");
	};
	globalThis.$dt = (date, opts) => {
		if (container.has("LocalizationService")) return container.get("LocalizationService").date(date, opts);
		return format(new Date(date), opts?.format || "yyyy-MM-dd HH:mm");
	};
}
// src/client/app.ts
async function createApp(options) {
	const logger = options.logger || new LoggerService();
	defineGlobals(container, logger);
	const config = new ConfigService();
	const lifecycle = new LifecycleService({
		debug: config.getOne([
			"lifecycle.debug",
			"app.debug",
			"debug"
		], false),
		logger: logger.child({ label: "lifecycle" })
	});
	container.loadFromRecord(options.containerEntries || {});
	config.loadFromRecord(options.configEntries || []);
	lifecycle.addImports(/* #__PURE__ */ Object.assign({
		"./hooks/acl.ts": acl_exports,
		"./hooks/app.ts": app_exports,
		"./hooks/css.ts": css_exports,
		"./hooks/icons.ts": icons_exports,
		"./hooks/layout.ts": layout_exports,
		"./hooks/menu.ts": menu_exports,
		"./hooks/router.ts": router_exports,
		"./hooks/services.ts": services_exports,
		"./hooks/theme.ts": theme_exports,
		"./hooks/toast.ts": toast_exports
	}));
	const emmiter = new EmmitterService({
		debug: config.getOne([
			"emmitter.debug",
			"app.debug",
			"debug"
		], false),
		logger: logger.child({ label: "emmitter" })
	});
	container.set(ConfigService, config).set(LifecycleService, lifecycle).set(LoggerService, logger).set(EmmitterService, emmiter);
	await PluginService.create().setDebug(config.getOne([
		"plugins.debug",
		"app.debug",
		"debug"
	], false)).setLogger(logger.child({ label: "plugins" })).load();
	await emmiter.emitAndWait("plugins:loaded", { plugins: PluginService });
	await lifecycle.emit([
		"register",
		"load",
		"boot"
	]);
	return {
		app: container.get("app"),
		router: container.get(RouterService),
		config,
		lifecycle,
		emmiter
	};
}
// src/client/entry-node.ts
async function entry_node_default(ctx) {
	container.clear();
	const fetcher = new FetchNodeService();
	container.set(FetchService, fetcher);
	container.set("RouterService", ctx.serverRouter);
	container.set("state", ctx.state || {});
	container.set("cookies", ctx.cookies);
	container.set("HttpContext", ctx.httpContext);
	const cookie = new CookieMapEntity();
	cookie.load(ctx.cookies);
	const headItems = ctx.head || [];
	container.set("head", headItems);
	let lang = "en";
	let darkMode = false;
	if (cookie.get("lang")) lang = cookie.get("lang") || "en";
	if (cookie.get("dark_mode")) darkMode = cookie.get("dark_mode") === "true";
	headItems.push({ htmlAttrs: {
		lang,
		class: darkMode ? "dark" : ""
	} });
	const { app, router } = await createApp({
		logger: ctx.logger,
		configEntries: ctx.config,
		containerEntries: ctx.container
	});
	const head = createHead({ init: ctx.head });
	app.use(head);
	await router.vueRouter.push(ctx.url);
	await router.vueRouter.isReady();
	const ssrContext = {};
	return {
		html: await renderToString(app, ssrContext),
		head,
		state: container.get("state"),
		ssrContext
	};
}
export { logger_facade_default as a, entry_node_default as default, styles_default as i, useFonts as n, di_default as o, useThemes as r, useRadii as t };
