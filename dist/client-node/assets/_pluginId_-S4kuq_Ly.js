import { Fragment, computed, createBlock, createTextVNode, createVNode, defineAsyncComponent, defineComponent, isRef, mergeModels, mergeProps, onMounted, openBlock, ref, renderList, renderSlot, resolveDynamicComponent, toDisplayString, unref, useModel, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderSlot, ssrRenderVNode } from "vue/server-renderer";
import { useRoute } from "vue-router";
import { CardFooter, ZAlert, ZBtn, useRouteQuery } from "@sidekick-coder/zenith-kit/components";
import { fetcher, waitForServer } from "@sidekick-coder/zenith-kit/client";
import { n as PageTitle_default, t as PageSubtitle_default } from "./PageSubtitle-B7mto3nU.js";
import "./card-BCfAjX3T.js";
import { n as Card_default } from "./CardFooter-BBIznYv2.js";
import { reactiveOmit } from "@vueuse/core";
import { TabsContent as TabsContent$1, TabsList as TabsList$1, TabsRoot, TabsTrigger as TabsTrigger$1, useForwardProps, useForwardPropsEmits } from "reka-ui";
import { t as cn$1 } from "./utils-BtFfXn2s.js";
import { t as CardContent_default } from "./CardContent-DTyBQP2Q.js";
import { t as Skeleton_default } from "./skeleton-BUeIIsLt.js";
import { t as Label_default } from "./input-DLDSGtZ-.js";
import { t as Input_default } from "./Input-CkjtkBjA.js";
import { t as $fetch$1 } from "./fetcher-yZEzJCFd.js";
// src/client/components/ui/tabs/Tabs.vue?vue&type=script&setup=true&lang.ts
var Tabs_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Tabs",
	__ssrInlineRender: true,
	props: {
		defaultValue: {},
		orientation: {},
		dir: {},
		activationMode: {},
		modelValue: {},
		unmountOnHide: { type: Boolean },
		asChild: { type: Boolean },
		as: { type: [
			String,
			Object,
			Function
		] },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const delegatedProps = reactiveOmit(props, "class");
		const forwarded = useForwardPropsEmits(delegatedProps, emits);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(TabsRoot), mergeProps({ "data-slot": "tabs" }, unref(forwarded), { class: unref(cn$1)("flex flex-col gap-2", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/tabs/Tabs.vue
var _sfc_setup$5 = Tabs_vue_vue_type_script_setup_true_lang_default.setup;
Tabs_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/tabs/Tabs.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var Tabs_default = Tabs_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/tabs/TabsContent.vue?vue&type=script&setup=true&lang.ts
var TabsContent_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TabsContent",
	__ssrInlineRender: true,
	props: {
		value: {},
		forceMount: { type: Boolean },
		asChild: { type: Boolean },
		as: { type: [
			String,
			Object,
			Function
		] },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(__props) {
		const props = __props;
		const delegatedProps = reactiveOmit(props, "class");
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(TabsContent$1), mergeProps({
				"data-slot": "tabs-content",
				class: unref(cn$1)("flex-1 outline-none", props.class)
			}, unref(delegatedProps), _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/tabs/TabsContent.vue
var _sfc_setup$4 = TabsContent_vue_vue_type_script_setup_true_lang_default.setup;
TabsContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/tabs/TabsContent.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var TabsContent_default = TabsContent_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/tabs/TabsList.vue?vue&type=script&setup=true&lang.ts
var TabsList_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TabsList",
	__ssrInlineRender: true,
	props: {
		loop: { type: Boolean },
		asChild: { type: Boolean },
		as: { type: [
			String,
			Object,
			Function
		] },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(__props) {
		const props = __props;
		const delegatedProps = reactiveOmit(props, "class");
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(TabsList$1), mergeProps({ "data-slot": "tabs-list" }, unref(delegatedProps), { class: unref(cn$1)("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/tabs/TabsList.vue
var _sfc_setup$3 = TabsList_vue_vue_type_script_setup_true_lang_default.setup;
TabsList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/tabs/TabsList.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var TabsList_default = TabsList_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/tabs/TabsTrigger.vue?vue&type=script&setup=true&lang.ts
var TabsTrigger_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TabsTrigger",
	__ssrInlineRender: true,
	props: {
		value: {},
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: { type: [
			String,
			Object,
			Function
		] },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(__props) {
		const props = __props;
		const delegatedProps = reactiveOmit(props, "class");
		const forwardedProps = useForwardProps(delegatedProps);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(TabsTrigger$1), mergeProps({ "data-slot": "tabs-trigger" }, unref(forwardedProps), { class: unref(cn$1)(`data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`, props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/tabs/TabsTrigger.vue
var _sfc_setup$2 = TabsTrigger_vue_vue_type_script_setup_true_lang_default.setup;
TabsTrigger_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/tabs/TabsTrigger.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var TabsTrigger_default = TabsTrigger_vue_vue_type_script_setup_true_lang_default;
// src/client/components/TextField.vue?vue&type=script&setup=true&lang.ts
var TextField_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TextField",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		id: {
			type: String,
			default: ""
		},
		variant: {
			type: String,
			default: "default"
		},
		type: {
			type: String,
			default: "text"
		},
		label: {
			type: String,
			default: null
		},
		hint: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: null
		},
		disabled: {
			type: Boolean,
			default: false
		},
		readonly: {
			type: Boolean,
			default: false
		},
		autocomplete: {
			type: String,
			default: "off"
		},
		autofocus: {
			type: Boolean,
			default: false
		},
		lazy: {
			type: Boolean,
			default: false
		},
		labelClass: {
			type: String,
			default: "min-w-[132px]"
		},
		inputClass: {
			type: String,
			default: ""
		}
	}, {
		"modelValue": { default: "" },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const [model, modifiers] = useModel(__props, "modelValue");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (__props.label && __props.variant !== "horizontal") _push(ssrRenderComponent(Label_default, { class: ["mb-4", __props.labelClass] }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.label)}`);
					else return [createTextVNode(toDisplayString(__props.label), 1)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<div class="flex">`);
			if (__props.label && __props.variant === "horizontal") _push(ssrRenderComponent(Label_default, { class: ["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", __props.labelClass] }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.label)}`);
					else return [createTextVNode(toDisplayString(__props.label), 1)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			ssrRenderSlot(_ctx.$slots, "prepend", {}, null, _push, _parent);
			_push(ssrRenderComponent(unref(Input_default), {
				id: __props.id,
				"model-value": unref(model),
				type: __props.type,
				placeholder: __props.placeholder,
				disabled: __props.disabled,
				autocomplete: __props.autocomplete,
				readonly: __props.readonly,
				autofocus: __props.autofocus,
				class: [[__props.label && __props.variant === "horizontal" ? "rounded-l-none flex-1" : "", __props.inputClass], "h-10"],
				"onUpdate:modelValue": ($event) => !unref(modifiers).lazy && (model.value = $event),
				onChange: ($event) => unref(modifiers).lazy && (model.value = $event.target.value)
			}, null, _parent));
			ssrRenderSlot(_ctx.$slots, "append", {}, null, _push, _parent);
			_push(`</div>`);
			if (__props.hint) _push(`<p class="text-sm text-muted-foreground">${ssrInterpolate(__props.hint)}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// src/client/components/TextField.vue
var _sfc_setup$1 = TextField_vue_vue_type_script_setup_true_lang_default.setup;
TextField_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/TextField.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var TextField_default = TextField_vue_vue_type_script_setup_true_lang_default;
// src/client/pages/admin/plugins/[pluginId]/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const pluginId = computed(() => route.params.pluginId);
		const item = ref(null);
		const loading = ref(true);
		const tab = useRouteQuery("tab", "about");
		const tabs = [
			{
				id: "about",
				label: $t("About"),
				component: defineAsyncComponent(() => import("./PluginAbout-C7m0iU6e.js"))
			},
			{
				id: "migrations",
				label: $t("Migrations"),
				component: defineAsyncComponent(() => import("./PluginMigrations-HHn5olzV.js"))
			},
			{
				id: "seeders",
				label: $t("Seeders"),
				component: defineAsyncComponent(() => import("./PluginSeeders-C762jewo.js"))
			},
			{
				id: "versions",
				label: $t("Versions"),
				component: defineAsyncComponent(() => import("./PluginVersions-DCoVfMj9.js"))
			},
			{
				id: "advanced",
				label: $t("Advanced"),
				component: defineAsyncComponent(() => import("./PluginAdvanced-8ehJJK9z.js"))
			}
		];
		async function load() {
			loading.value = true;
			const [error, response] = await $fetch$1.try(`/api/plugins/${pluginId.value}`);
			if (error) {
				loading.value = false;
				return;
			}
			item.value = response;
			loading.value = false;
		}
		async function toggle() {
			const [error] = await fetcher.try("/api/plugins/state", {
				method: "POST",
				data: {
					id: item.value.id,
					enable: !item.value.enabled
				}
			});
			if (error) return;
			waitForServer({ redirectTo: window.location.href });
		}
		onMounted(load);
		return (_ctx, _push, _parent, _attrs) => {
			if (loading.value) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col space-y-3" }, _attrs))}>`);
				_push(ssrRenderComponent(unref(Skeleton_default), { class: "h-[125px] w-full rounded-xl" }, null, _parent));
				_push(`<div class="space-y-2">`);
				_push(ssrRenderComponent(unref(Skeleton_default), { class: "h-4 w-[80%]" }, null, _parent));
				_push(ssrRenderComponent(unref(Skeleton_default), { class: "h-4 w-[60%]" }, null, _parent));
				_push(`</div></div>`);
			} else {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4" }, _attrs))}><div class="w-full flex items-center justify-between"><div>`);
				_push(ssrRenderComponent(PageTitle_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.value?.name || _ctx.$t("Plugin"))}`);
						else return [createTextVNode(toDisplayString(item.value?.name || _ctx.$t("Plugin")), 1)];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(PageSubtitle_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.value?.description || _ctx.$t("Plugin details and configuration"))}`);
						else return [createTextVNode(toDisplayString(item.value?.description || _ctx.$t("Plugin details and configuration")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</div></div><div class="w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6">`);
				if (item.value) _push(ssrRenderComponent(unref(Card_default), null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(CardContent_default), { class: "space-y-4" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(ssrRenderComponent(TextField_default, {
											label: _ctx.$t("ID"),
											"model-value": item.value.id,
											readonly: true
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(TextField_default, {
											label: _ctx.$t("Name"),
											"model-value": item.value.name,
											readonly: true
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(TextField_default, {
											label: _ctx.$t("Version"),
											"model-value": item.value.version || "-",
											readonly: true
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(TextField_default, {
											label: _ctx.$t("Status"),
											"model-value": item.value.enabled ? _ctx.$t("Enabled") : _ctx.$t("Disabled"),
											readonly: true
										}, null, _parent, _scopeId));
									} else return [
										createVNode(TextField_default, {
											label: _ctx.$t("ID"),
											"model-value": item.value.id,
											readonly: true
										}, null, 8, ["label", "model-value"]),
										createVNode(TextField_default, {
											label: _ctx.$t("Name"),
											"model-value": item.value.name,
											readonly: true
										}, null, 8, ["label", "model-value"]),
										createVNode(TextField_default, {
											label: _ctx.$t("Version"),
											"model-value": item.value.version || "-",
											readonly: true
										}, null, 8, ["label", "model-value"]),
										createVNode(TextField_default, {
											label: _ctx.$t("Status"),
											"model-value": item.value.enabled ? _ctx.$t("Enabled") : _ctx.$t("Disabled"),
											readonly: true
										}, null, 8, ["label", "model-value"])
									];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(unref(CardFooter), { class: "flex justify-end" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(unref(ZAlert), {
										description: _ctx.$t("This action will restart the server and may take a while."),
										handler: toggle
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(unref(ZBtn), { variant: item.value.enabled ? "destructive" : "default" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(item.value.enabled ? _ctx.$t("Disable") : _ctx.$t("Enable"))}`);
													else return [createTextVNode(toDisplayString(item.value.enabled ? _ctx.$t("Disable") : _ctx.$t("Enable")), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(unref(ZBtn), { variant: item.value.enabled ? "destructive" : "default" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(item.value.enabled ? _ctx.$t("Disable") : _ctx.$t("Enable")), 1)]),
												_: 1
											}, 8, ["variant"])];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(unref(ZAlert), {
										description: _ctx.$t("This action will restart the server and may take a while."),
										handler: toggle
									}, {
										default: withCtx(() => [createVNode(unref(ZBtn), { variant: item.value.enabled ? "destructive" : "default" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(item.value.enabled ? _ctx.$t("Disable") : _ctx.$t("Enable")), 1)]),
											_: 1
										}, 8, ["variant"])]),
										_: 1
									}, 8, ["description"])];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(unref(CardContent_default), { class: "space-y-4" }, {
							default: withCtx(() => [
								createVNode(TextField_default, {
									label: _ctx.$t("ID"),
									"model-value": item.value.id,
									readonly: true
								}, null, 8, ["label", "model-value"]),
								createVNode(TextField_default, {
									label: _ctx.$t("Name"),
									"model-value": item.value.name,
									readonly: true
								}, null, 8, ["label", "model-value"]),
								createVNode(TextField_default, {
									label: _ctx.$t("Version"),
									"model-value": item.value.version || "-",
									readonly: true
								}, null, 8, ["label", "model-value"]),
								createVNode(TextField_default, {
									label: _ctx.$t("Status"),
									"model-value": item.value.enabled ? _ctx.$t("Enabled") : _ctx.$t("Disabled"),
									readonly: true
								}, null, 8, ["label", "model-value"])
							]),
							_: 1
						}), createVNode(unref(CardFooter), { class: "flex justify-end" }, {
							default: withCtx(() => [createVNode(unref(ZAlert), {
								description: _ctx.$t("This action will restart the server and may take a while."),
								handler: toggle
							}, {
								default: withCtx(() => [createVNode(unref(ZBtn), { variant: item.value.enabled ? "destructive" : "default" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(item.value.enabled ? _ctx.$t("Disable") : _ctx.$t("Enable")), 1)]),
									_: 1
								}, 8, ["variant"])]),
								_: 1
							}, 8, ["description"])]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`</div><div class="w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6">`);
				if (item.value && tabs.length) _push(ssrRenderComponent(unref(Tabs_default), {
					modelValue: unref(tab),
					"onUpdate:modelValue": ($event) => isRef(tab) ? tab.value = $event : null,
					class: "w-full"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(TabsList_default), null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<!--[-->`);
										ssrRenderList(tabs, (t) => {
											_push(ssrRenderComponent(unref(TabsTrigger_default), {
												key: t.id,
												value: t.id
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(t.label)}`);
													else return [createTextVNode(toDisplayString(t.label), 1)];
												}),
												_: 2
											}, _parent, _scopeId));
										});
										_push(`<!--]-->`);
									} else return [(openBlock(), createBlock(Fragment, null, renderList(tabs, (t) => {
										return createVNode(unref(TabsTrigger_default), {
											key: t.id,
											value: t.id
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(t.label), 1)]),
											_: 2
										}, 1032, ["value"]);
									}), 64))];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`<!--[-->`);
							ssrRenderList(tabs, (t) => {
								_push(ssrRenderComponent(TabsContent_default, {
									key: t.id,
									value: t.id
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(t.component), {
											key: t.id,
											plugin: item.value
										}, null), _parent, _scopeId);
										else return [(openBlock(), createBlock(resolveDynamicComponent(t.component), {
											key: t.id,
											plugin: item.value
										}, null, 8, ["plugin"]))];
									}),
									_: 2
								}, _parent, _scopeId));
							});
							_push(`<!--]-->`);
						} else return [createVNode(unref(TabsList_default), null, {
							default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(tabs, (t) => {
								return createVNode(unref(TabsTrigger_default), {
									key: t.id,
									value: t.id
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(t.label), 1)]),
									_: 2
								}, 1032, ["value"]);
							}), 64))]),
							_: 1
						}), (openBlock(), createBlock(Fragment, null, renderList(tabs, (t) => {
							return createVNode(TabsContent_default, {
								key: t.id,
								value: t.id
							}, {
								default: withCtx(() => [(openBlock(), createBlock(resolveDynamicComponent(t.component), {
									key: t.id,
									plugin: item.value
								}, null, 8, ["plugin"]))]),
								_: 2
							}, 1032, ["value"]);
						}), 64))];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`</div></div>`);
			}
		};
	}
});
// src/client/pages/admin/plugins/[pluginId]/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/plugins/[pluginId]/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _pluginId__default = index_vue_vue_type_script_setup_true_lang_default;
export { _pluginId__default as default };
