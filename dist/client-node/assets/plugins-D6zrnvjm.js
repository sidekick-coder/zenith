import { Fragment, computed, createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, mergeProps, onMounted, openBlock, reactive, ref, renderList, renderSlot, toDisplayString, unref, useSSRContext, watch, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderSlot } from "vue/server-renderer";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, ZBtn } from "@sidekick-coder/zenith-kit/components";
import { waitForServer } from "@sidekick-coder/zenith-kit/client";
import "@sidekick-coder/zenith-kit/shared";
import { t as Icon_default } from "./Icon-DEGhzaKD.js";
import { DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, DialogTrigger, SwitchRoot, SwitchThumb, useForwardProps, useForwardPropsEmits } from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import { X } from "lucide-vue-next";
import { t as cn$1 } from "./utils-BtFfXn2s.js";
import { t as Input_default } from "./Input-CkjtkBjA.js";
import { t as $fetch$1 } from "./fetcher-yZEzJCFd.js";
// src/client/components/ui/dialog/Dialog.vue?vue&type=script&setup=true&lang.ts
var Dialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Dialog",
	__ssrInlineRender: true,
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		modal: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const forwarded = useForwardPropsEmits(__props, __emit);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(DialogRoot), mergeProps({ "data-slot": "dialog" }, unref(forwarded), _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/dialog/Dialog.vue
var _sfc_setup$8 = Dialog_vue_vue_type_script_setup_true_lang_default.setup;
Dialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/dialog/Dialog.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var Dialog_default = Dialog_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/dialog/DialogOverlay.vue?vue&type=script&setup=true&lang.ts
var DialogOverlay_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DialogOverlay",
	__ssrInlineRender: true,
	props: {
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
			_push(ssrRenderComponent(unref(DialogOverlay), mergeProps({ "data-slot": "dialog-overlay" }, unref(delegatedProps), { class: unref(cn$1)("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/dialog/DialogOverlay.vue
var _sfc_setup$7 = DialogOverlay_vue_vue_type_script_setup_true_lang_default.setup;
DialogOverlay_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/dialog/DialogOverlay.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var DialogOverlay_default = DialogOverlay_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/dialog/DialogContent.vue?vue&type=script&setup=true&lang.ts
var DialogContent_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DialogContent",
	__ssrInlineRender: true,
	props: {
		forceMount: { type: Boolean },
		disableOutsidePointerEvents: { type: Boolean },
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
		] },
		hideClose: { type: Boolean }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const delegatedProps = reactiveOmit(props, "class");
		const forwarded = useForwardPropsEmits(delegatedProps, emits);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(DialogPortal), _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(DialogOverlay_default, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(unref(DialogContent), mergeProps({ "data-slot": "dialog-content" }, unref(forwarded), { class: unref(cn$1)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg", props.class) }), {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
									if (!props.hideClose) _push(ssrRenderComponent(unref(DialogClose), { class: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(X), null, null, _parent, _scopeId));
												_push(`<span class="sr-only"${_scopeId}>Close</span>`);
											} else return [createVNode(unref(X)), createVNode("span", { class: "sr-only" }, "Close")];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(`<!---->`);
								} else return [renderSlot(_ctx.$slots, "default"), !props.hideClose ? (openBlock(), createBlock(unref(DialogClose), {
									key: 0,
									class: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
								}, {
									default: withCtx(() => [createVNode(unref(X)), createVNode("span", { class: "sr-only" }, "Close")]),
									_: 1
								})) : createCommentVNode("v-if", true)];
							}),
							_: 3
						}, _parent, _scopeId));
					} else return [createVNode(DialogOverlay_default), createVNode(unref(DialogContent), mergeProps({ "data-slot": "dialog-content" }, unref(forwarded), { class: unref(cn$1)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg", props.class) }), {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default"), !props.hideClose ? (openBlock(), createBlock(unref(DialogClose), {
							key: 0,
							class: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
						}, {
							default: withCtx(() => [createVNode(unref(X)), createVNode("span", { class: "sr-only" }, "Close")]),
							_: 1
						})) : createCommentVNode("v-if", true)]),
						_: 3
					}, 16, ["class"])];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/dialog/DialogContent.vue
var _sfc_setup$6 = DialogContent_vue_vue_type_script_setup_true_lang_default.setup;
DialogContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/dialog/DialogContent.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var DialogContent_default = DialogContent_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/dialog/DialogDescription.vue?vue&type=script&setup=true&lang.ts
var DialogDescription_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DialogDescription",
	__ssrInlineRender: true,
	props: {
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
			_push(ssrRenderComponent(unref(DialogDescription), mergeProps({ "data-slot": "dialog-description" }, unref(forwardedProps), { class: unref(cn$1)("text-muted-foreground text-sm", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/dialog/DialogDescription.vue
var _sfc_setup$5 = DialogDescription_vue_vue_type_script_setup_true_lang_default.setup;
DialogDescription_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/dialog/DialogDescription.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var DialogDescription_default = DialogDescription_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/dialog/DialogHeader.vue?vue&type=script&setup=true&lang.ts
var DialogHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DialogHeader",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				"data-slot": "dialog-header",
				class: unref(cn$1)("flex flex-col gap-2 text-center sm:text-left", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
// src/client/components/ui/dialog/DialogHeader.vue
var _sfc_setup$4 = DialogHeader_vue_vue_type_script_setup_true_lang_default.setup;
DialogHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/dialog/DialogHeader.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var DialogHeader_default = DialogHeader_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/dialog/DialogTitle.vue?vue&type=script&setup=true&lang.ts
var DialogTitle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DialogTitle",
	__ssrInlineRender: true,
	props: {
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
			_push(ssrRenderComponent(unref(DialogTitle), mergeProps({ "data-slot": "dialog-title" }, unref(forwardedProps), { class: unref(cn$1)("text-lg leading-none font-semibold", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/dialog/DialogTitle.vue
var _sfc_setup$3 = DialogTitle_vue_vue_type_script_setup_true_lang_default.setup;
DialogTitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/dialog/DialogTitle.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var DialogTitle_default = DialogTitle_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/dialog/DialogTrigger.vue?vue&type=script&setup=true&lang.ts
var DialogTrigger_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DialogTrigger",
	__ssrInlineRender: true,
	props: {
		asChild: { type: Boolean },
		as: { type: [
			String,
			Object,
			Function
		] }
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(DialogTrigger), mergeProps({ "data-slot": "dialog-trigger" }, props, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/dialog/DialogTrigger.vue
var _sfc_setup$2 = DialogTrigger_vue_vue_type_script_setup_true_lang_default.setup;
DialogTrigger_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/dialog/DialogTrigger.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var DialogTrigger_default = DialogTrigger_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/switch/Switch.vue?vue&type=script&setup=true&lang.ts
var Switch_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Switch",
	__ssrInlineRender: true,
	props: {
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		id: {},
		value: {},
		trueValue: { type: Boolean },
		falseValue: { type: Boolean },
		asChild: { type: Boolean },
		as: { type: [
			String,
			Object,
			Function
		] },
		name: {},
		required: { type: Boolean },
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
			_push(ssrRenderComponent(unref(SwitchRoot), mergeProps({ "data-slot": "switch" }, unref(forwarded), { class: unref(cn$1)("peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(SwitchThumb), {
						"data-slot": "switch-thumb",
						class: unref(cn$1)("bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0")
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) ssrRenderSlot(_ctx.$slots, "thumb", {}, null, _push, _parent, _scopeId);
							else return [renderSlot(_ctx.$slots, "thumb")];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(unref(SwitchThumb), {
						"data-slot": "switch-thumb",
						class: unref(cn$1)("bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0")
					}, {
						default: withCtx(() => [renderSlot(_ctx.$slots, "thumb")]),
						_: 3
					}, 8, ["class"])];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/switch/Switch.vue
var _sfc_setup$1 = Switch_vue_vue_type_script_setup_true_lang_default.setup;
Switch_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/switch/Switch.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Switch_default = Switch_vue_vue_type_script_setup_true_lang_default;
// src/client/pages/setup/plugins.vue?vue&type=script&setup=true&lang.ts
var pageSize = 5;
var plugins_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "plugins",
	__ssrInlineRender: true,
	setup(__props) {
		const items = ref([]);
		const loading = ref(false);
		const installing = ref(false);
		const selected = reactive({
			"https://github.com/sidekick-coder/zenith-plugin-admin.git": true,
			"https://github.com/sidekick-coder/zenith-plugin-design.git": true
		});
		const dialogOpen = ref(false);
		const search = ref("");
		const dialogPage = ref(1);
		const selectedItems = computed(() => items.value.filter((item) => selected[item.repository]));
		const filteredItems = computed(() => {
			const query = search.value.trim().toLowerCase();
			if (!query) return items.value;
			return items.value.filter((item) => [
				item.name,
				item.description,
				item.repository_name,
				item.repository
			].some((value) => value?.toLowerCase().includes(query)));
		});
		const dialogPageCount = computed(() => Math.max(1, Math.ceil(filteredItems.value.length / pageSize)));
		const dialogVisibleItems = computed(() => {
			const start = (dialogPage.value - 1) * pageSize;
			return filteredItems.value.slice(start, start + pageSize);
		});
		watch(search, () => {
			dialogPage.value = 1;
		});
		watch(() => filteredItems.value.length, () => {
			dialogPage.value = Math.min(dialogPage.value, dialogPageCount.value);
		});
		function pluginName(item) {
			return item.name || item.repository_name || item.repository;
		}
		async function load() {
			loading.value = true;
			const [error, response] = await $fetch$1.try("/api/plugins/marketplace");
			loading.value = false;
			if (error) return;
			items.value = response;
			for (const item of items.value) selected[item.repository] = false;
			selected["https://github.com/sidekick-coder/zenith-plugin-admin.git"] = true;
			selected["https://github.com/sidekick-coder/zenith-plugin-design.git"] = true;
		}
		onMounted(load);
		async function install() {
			installing.value = true;
			const [error] = await $fetch$1.try("/api/setup/plugins", {
				method: "POST",
				data: selectedItems.value
			});
			if (error) {
				installing.value = false;
				return;
			}
			waitForServer();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-dvh w-dvw flex items-center justify-center p-4" }, _attrs))}>`);
			_push(ssrRenderComponent(unref(Card), { class: "w-full max-w-2xl" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(Dialog_default, {
							open: dialogOpen.value,
							"onUpdate:open": ($event) => dialogOpen.value = $event
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardHeader), { class: "flex flex-row items-start justify-between gap-4" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(`<div${_scopeId}>`);
												_push(ssrRenderComponent(unref(CardTitle), null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(_ctx.$t("Plugins"))}`);
														else return [createTextVNode(toDisplayString(_ctx.$t("Plugins")), 1)];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(`<p class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("Select the plugins you want to install."))}</p></div>`);
												_push(ssrRenderComponent(DialogTrigger_default, { "as-child": "" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(unref(ZBtn), { variant: "outline" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(ssrRenderComponent(Icon_default, {
																		name: "Plus",
																		class: "size-4"
																	}, null, _parent, _scopeId));
																	_push(` ${ssrInterpolate(_ctx.$t("Add"))}`);
																} else return [createVNode(Icon_default, {
																	name: "Plus",
																	class: "size-4"
																}), createTextVNode(" " + toDisplayString(_ctx.$t("Add")), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(unref(ZBtn), { variant: "outline" }, {
															default: withCtx(() => [createVNode(Icon_default, {
																name: "Plus",
																class: "size-4"
															}), createTextVNode(" " + toDisplayString(_ctx.$t("Add")), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode("div", null, [createVNode(unref(CardTitle), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Plugins")), 1)]),
												_: 1
											}), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("Select the plugins you want to install.")), 1)]), createVNode(DialogTrigger_default, { "as-child": "" }, {
												default: withCtx(() => [createVNode(unref(ZBtn), { variant: "outline" }, {
													default: withCtx(() => [createVNode(Icon_default, {
														name: "Plus",
														class: "size-4"
													}), createTextVNode(" " + toDisplayString(_ctx.$t("Add")), 1)]),
													_: 1
												})]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardContent), { class: "flex flex-col gap-3" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (loading.value) {
													_push(`<div class="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground"${_scopeId}>`);
													_push(ssrRenderComponent(Icon_default, {
														name: "Loader2",
														class: "size-4 animate-spin"
													}, null, _parent, _scopeId));
													_push(` ${ssrInterpolate(_ctx.$t("Loading plugins..."))}</div>`);
												} else if (!selectedItems.value.length) _push(`<div class="rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("No plugins selected."))}</div>`);
												else {
													_push(`<div class="max-h-96 space-y-3 overflow-y-auto pr-2"${_scopeId}><!--[-->`);
													ssrRenderList(selectedItems.value, (item) => {
														_push(`<div class="flex items-center justify-between gap-4 rounded-lg border p-4"${_scopeId}><div class="min-w-0 space-y-1"${_scopeId}><div class="font-medium"${_scopeId}>${ssrInterpolate(pluginName(item))}</div><div class="truncate text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(item.repository_name || item.repository)}</div>`);
														if (item.description) _push(`<div class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(item.description)}</div>`);
														else _push(`<!---->`);
														_push(`</div>`);
														_push(ssrRenderComponent(Switch_default, {
															modelValue: selected[item.repository],
															"onUpdate:modelValue": ($event) => selected[item.repository] = $event,
															"aria-label": _ctx.$t("Install :0", [pluginName(item)])
														}, null, _parent, _scopeId));
														_push(`</div>`);
													});
													_push(`<!--]--></div>`);
												}
											} else return [loading.value ? (openBlock(), createBlock("div", {
												key: 0,
												class: "flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground"
											}, [createVNode(Icon_default, {
												name: "Loader2",
												class: "size-4 animate-spin"
											}), createTextVNode(" " + toDisplayString(_ctx.$t("Loading plugins...")), 1)])) : !selectedItems.value.length ? (openBlock(), createBlock("div", {
												key: 1,
												class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
											}, toDisplayString(_ctx.$t("No plugins selected.")), 1)) : (openBlock(), createBlock("div", {
												key: 2,
												class: "max-h-96 space-y-3 overflow-y-auto pr-2"
											}, [(openBlock(true), createBlock(Fragment, null, renderList(selectedItems.value, (item) => {
												return openBlock(), createBlock("div", {
													key: item.repository,
													class: "flex items-center justify-between gap-4 rounded-lg border p-4"
												}, [createVNode("div", { class: "min-w-0 space-y-1" }, [
													createVNode("div", { class: "font-medium" }, toDisplayString(pluginName(item)), 1),
													createVNode("div", { class: "truncate text-xs text-muted-foreground" }, toDisplayString(item.repository_name || item.repository), 1),
													item.description ? (openBlock(), createBlock("div", {
														key: 0,
														class: "text-sm text-muted-foreground"
													}, toDisplayString(item.description), 1)) : createCommentVNode("v-if", true)
												]), createVNode(Switch_default, {
													modelValue: selected[item.repository],
													"onUpdate:modelValue": ($event) => selected[item.repository] = $event,
													"aria-label": _ctx.$t("Install :0", [pluginName(item)])
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"aria-label"
												])]);
											}), 128))]))];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(DialogContent_default, { class: "max-h-[80vh] overflow-y-auto" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(DialogHeader_default, null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(DialogTitle_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Add plugins"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Add plugins")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(DialogDescription_default, null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Search and select plugins to install."))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Search and select plugins to install.")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [createVNode(DialogTitle_default, null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Add plugins")), 1)]),
															_: 1
														}), createVNode(DialogDescription_default, null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Search and select plugins to install.")), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(Input_default, {
													modelValue: search.value,
													"onUpdate:modelValue": ($event) => search.value = $event,
													placeholder: _ctx.$t("Search plugins..."),
													type: "search"
												}, null, _parent, _scopeId));
												_push(`<div class="flex flex-col gap-2"${_scopeId}>`);
												if (!filteredItems.value.length) _push(`<div class="py-6 text-center text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("No plugins found."))}</div>`);
												else _push(`<!---->`);
												_push(`<!--[-->`);
												ssrRenderList(dialogVisibleItems.value, (item) => {
													_push(`<div class="flex items-center justify-between gap-4 rounded-lg border p-3"${_scopeId}><div class="min-w-0"${_scopeId}><div class="font-medium break-all max-w-sm"${_scopeId}>${ssrInterpolate(pluginName(item))}</div><div class="truncate text-xs text-muted-foreground break-all max-w-sm"${_scopeId}>${ssrInterpolate(item.repository_name || item.repository)}</div>`);
													if (item.error) _push(`<div class="text-xs text-destructive"${_scopeId}>${ssrInterpolate(item.error)}</div>`);
													else _push(`<!---->`);
													_push(`</div>`);
													_push(ssrRenderComponent(Switch_default, {
														modelValue: selected[item.repository],
														"onUpdate:modelValue": ($event) => selected[item.repository] = $event,
														"aria-label": _ctx.$t("Install :0", [pluginName(item)]),
														disabled: Boolean(item.error)
													}, null, _parent, _scopeId));
													_push(`</div>`);
												});
												_push(`<!--]-->`);
												if (filteredItems.value.length > pageSize) {
													_push(`<div class="flex items-center justify-between pt-2"${_scopeId}>`);
													_push(ssrRenderComponent(unref(ZBtn), {
														variant: "outline",
														disabled: dialogPage.value === 1,
														onClick: ($event) => dialogPage.value--
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`${ssrInterpolate(_ctx.$t("Previous"))}`);
															else return [createTextVNode(toDisplayString(_ctx.$t("Previous")), 1)];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`<span class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("Page :0 of :1", [dialogPage.value, dialogPageCount.value]))}</span>`);
													_push(ssrRenderComponent(unref(ZBtn), {
														variant: "outline",
														disabled: dialogPage.value === dialogPageCount.value,
														onClick: ($event) => dialogPage.value++
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`${ssrInterpolate(_ctx.$t("Next"))}`);
															else return [createTextVNode(toDisplayString(_ctx.$t("Next")), 1)];
														}),
														_: 1
													}, _parent, _scopeId));
													_push(`</div>`);
												} else _push(`<!---->`);
												_push(`</div>`);
											} else return [
												createVNode(DialogHeader_default, null, {
													default: withCtx(() => [createVNode(DialogTitle_default, null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Add plugins")), 1)]),
														_: 1
													}), createVNode(DialogDescription_default, null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Search and select plugins to install.")), 1)]),
														_: 1
													})]),
													_: 1
												}),
												createVNode(Input_default, {
													modelValue: search.value,
													"onUpdate:modelValue": ($event) => search.value = $event,
													placeholder: _ctx.$t("Search plugins..."),
													type: "search"
												}, null, 8, [
													"modelValue",
													"onUpdate:modelValue",
													"placeholder"
												]),
												createVNode("div", { class: "flex flex-col gap-2" }, [
													!filteredItems.value.length ? (openBlock(), createBlock("div", {
														key: 0,
														class: "py-6 text-center text-sm text-muted-foreground"
													}, toDisplayString(_ctx.$t("No plugins found.")), 1)) : createCommentVNode("v-if", true),
													(openBlock(true), createBlock(Fragment, null, renderList(dialogVisibleItems.value, (item) => {
														return openBlock(), createBlock("div", {
															key: item.repository,
															class: "flex items-center justify-between gap-4 rounded-lg border p-3"
														}, [createVNode("div", { class: "min-w-0" }, [
															createVNode("div", { class: "font-medium break-all max-w-sm" }, toDisplayString(pluginName(item)), 1),
															createVNode("div", { class: "truncate text-xs text-muted-foreground break-all max-w-sm" }, toDisplayString(item.repository_name || item.repository), 1),
															item.error ? (openBlock(), createBlock("div", {
																key: 0,
																class: "text-xs text-destructive"
															}, toDisplayString(item.error), 1)) : createCommentVNode("v-if", true)
														]), createVNode(Switch_default, {
															modelValue: selected[item.repository],
															"onUpdate:modelValue": ($event) => selected[item.repository] = $event,
															"aria-label": _ctx.$t("Install :0", [pluginName(item)]),
															disabled: Boolean(item.error)
														}, null, 8, [
															"modelValue",
															"onUpdate:modelValue",
															"aria-label",
															"disabled"
														])]);
													}), 128)),
													filteredItems.value.length > pageSize ? (openBlock(), createBlock("div", {
														key: 1,
														class: "flex items-center justify-between pt-2"
													}, [
														createVNode(unref(ZBtn), {
															variant: "outline",
															disabled: dialogPage.value === 1,
															onClick: ($event) => dialogPage.value--
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Previous")), 1)]),
															_: 1
														}, 8, ["disabled", "onClick"]),
														createVNode("span", { class: "text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("Page :0 of :1", [dialogPage.value, dialogPageCount.value])), 1),
														createVNode(unref(ZBtn), {
															variant: "outline",
															disabled: dialogPage.value === dialogPageCount.value,
															onClick: ($event) => dialogPage.value++
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Next")), 1)]),
															_: 1
														}, 8, ["disabled", "onClick"])
													])) : createCommentVNode("v-if", true)
												])
											];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(unref(CardHeader), { class: "flex flex-row items-start justify-between gap-4" }, {
										default: withCtx(() => [createVNode("div", null, [createVNode(unref(CardTitle), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Plugins")), 1)]),
											_: 1
										}), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("Select the plugins you want to install.")), 1)]), createVNode(DialogTrigger_default, { "as-child": "" }, {
											default: withCtx(() => [createVNode(unref(ZBtn), { variant: "outline" }, {
												default: withCtx(() => [createVNode(Icon_default, {
													name: "Plus",
													class: "size-4"
												}), createTextVNode(" " + toDisplayString(_ctx.$t("Add")), 1)]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(unref(CardContent), { class: "flex flex-col gap-3" }, {
										default: withCtx(() => [loading.value ? (openBlock(), createBlock("div", {
											key: 0,
											class: "flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground"
										}, [createVNode(Icon_default, {
											name: "Loader2",
											class: "size-4 animate-spin"
										}), createTextVNode(" " + toDisplayString(_ctx.$t("Loading plugins...")), 1)])) : !selectedItems.value.length ? (openBlock(), createBlock("div", {
											key: 1,
											class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
										}, toDisplayString(_ctx.$t("No plugins selected.")), 1)) : (openBlock(), createBlock("div", {
											key: 2,
											class: "max-h-96 space-y-3 overflow-y-auto pr-2"
										}, [(openBlock(true), createBlock(Fragment, null, renderList(selectedItems.value, (item) => {
											return openBlock(), createBlock("div", {
												key: item.repository,
												class: "flex items-center justify-between gap-4 rounded-lg border p-4"
											}, [createVNode("div", { class: "min-w-0 space-y-1" }, [
												createVNode("div", { class: "font-medium" }, toDisplayString(pluginName(item)), 1),
												createVNode("div", { class: "truncate text-xs text-muted-foreground" }, toDisplayString(item.repository_name || item.repository), 1),
												item.description ? (openBlock(), createBlock("div", {
													key: 0,
													class: "text-sm text-muted-foreground"
												}, toDisplayString(item.description), 1)) : createCommentVNode("v-if", true)
											]), createVNode(Switch_default, {
												modelValue: selected[item.repository],
												"onUpdate:modelValue": ($event) => selected[item.repository] = $event,
												"aria-label": _ctx.$t("Install :0", [pluginName(item)])
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"aria-label"
											])]);
										}), 128))]))]),
										_: 1
									}),
									createVNode(DialogContent_default, { class: "max-h-[80vh] overflow-y-auto" }, {
										default: withCtx(() => [
											createVNode(DialogHeader_default, null, {
												default: withCtx(() => [createVNode(DialogTitle_default, null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Add plugins")), 1)]),
													_: 1
												}), createVNode(DialogDescription_default, null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Search and select plugins to install.")), 1)]),
													_: 1
												})]),
												_: 1
											}),
											createVNode(Input_default, {
												modelValue: search.value,
												"onUpdate:modelValue": ($event) => search.value = $event,
												placeholder: _ctx.$t("Search plugins..."),
												type: "search"
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"placeholder"
											]),
											createVNode("div", { class: "flex flex-col gap-2" }, [
												!filteredItems.value.length ? (openBlock(), createBlock("div", {
													key: 0,
													class: "py-6 text-center text-sm text-muted-foreground"
												}, toDisplayString(_ctx.$t("No plugins found.")), 1)) : createCommentVNode("v-if", true),
												(openBlock(true), createBlock(Fragment, null, renderList(dialogVisibleItems.value, (item) => {
													return openBlock(), createBlock("div", {
														key: item.repository,
														class: "flex items-center justify-between gap-4 rounded-lg border p-3"
													}, [createVNode("div", { class: "min-w-0" }, [
														createVNode("div", { class: "font-medium break-all max-w-sm" }, toDisplayString(pluginName(item)), 1),
														createVNode("div", { class: "truncate text-xs text-muted-foreground break-all max-w-sm" }, toDisplayString(item.repository_name || item.repository), 1),
														item.error ? (openBlock(), createBlock("div", {
															key: 0,
															class: "text-xs text-destructive"
														}, toDisplayString(item.error), 1)) : createCommentVNode("v-if", true)
													]), createVNode(Switch_default, {
														modelValue: selected[item.repository],
														"onUpdate:modelValue": ($event) => selected[item.repository] = $event,
														"aria-label": _ctx.$t("Install :0", [pluginName(item)]),
														disabled: Boolean(item.error)
													}, null, 8, [
														"modelValue",
														"onUpdate:modelValue",
														"aria-label",
														"disabled"
													])]);
												}), 128)),
												filteredItems.value.length > pageSize ? (openBlock(), createBlock("div", {
													key: 1,
													class: "flex items-center justify-between pt-2"
												}, [
													createVNode(unref(ZBtn), {
														variant: "outline",
														disabled: dialogPage.value === 1,
														onClick: ($event) => dialogPage.value--
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Previous")), 1)]),
														_: 1
													}, 8, ["disabled", "onClick"]),
													createVNode("span", { class: "text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("Page :0 of :1", [dialogPage.value, dialogPageCount.value])), 1),
													createVNode(unref(ZBtn), {
														variant: "outline",
														disabled: dialogPage.value === dialogPageCount.value,
														onClick: ($event) => dialogPage.value++
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Next")), 1)]),
														_: 1
													}, 8, ["disabled", "onClick"])
												])) : createCommentVNode("v-if", true)
											])
										]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardFooter), { class: "justify-between gap-3" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(ZBtn), {
										variant: "outline",
										to: "/setup"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Back"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Back")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(ZBtn), {
										loading: installing.value,
										onClick: install
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Continue"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Continue")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(ZBtn), {
									variant: "outline",
									to: "/setup"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Back")), 1)]),
									_: 1
								}), createVNode(unref(ZBtn), {
									loading: installing.value,
									onClick: install
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Continue")), 1)]),
									_: 1
								}, 8, ["loading"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(Dialog_default, {
						open: dialogOpen.value,
						"onUpdate:open": ($event) => dialogOpen.value = $event
					}, {
						default: withCtx(() => [
							createVNode(unref(CardHeader), { class: "flex flex-row items-start justify-between gap-4" }, {
								default: withCtx(() => [createVNode("div", null, [createVNode(unref(CardTitle), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Plugins")), 1)]),
									_: 1
								}), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("Select the plugins you want to install.")), 1)]), createVNode(DialogTrigger_default, { "as-child": "" }, {
									default: withCtx(() => [createVNode(unref(ZBtn), { variant: "outline" }, {
										default: withCtx(() => [createVNode(Icon_default, {
											name: "Plus",
											class: "size-4"
										}), createTextVNode(" " + toDisplayString(_ctx.$t("Add")), 1)]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(unref(CardContent), { class: "flex flex-col gap-3" }, {
								default: withCtx(() => [loading.value ? (openBlock(), createBlock("div", {
									key: 0,
									class: "flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground"
								}, [createVNode(Icon_default, {
									name: "Loader2",
									class: "size-4 animate-spin"
								}), createTextVNode(" " + toDisplayString(_ctx.$t("Loading plugins...")), 1)])) : !selectedItems.value.length ? (openBlock(), createBlock("div", {
									key: 1,
									class: "rounded-md border border-dashed p-6 text-center text-sm text-muted-foreground"
								}, toDisplayString(_ctx.$t("No plugins selected.")), 1)) : (openBlock(), createBlock("div", {
									key: 2,
									class: "max-h-96 space-y-3 overflow-y-auto pr-2"
								}, [(openBlock(true), createBlock(Fragment, null, renderList(selectedItems.value, (item) => {
									return openBlock(), createBlock("div", {
										key: item.repository,
										class: "flex items-center justify-between gap-4 rounded-lg border p-4"
									}, [createVNode("div", { class: "min-w-0 space-y-1" }, [
										createVNode("div", { class: "font-medium" }, toDisplayString(pluginName(item)), 1),
										createVNode("div", { class: "truncate text-xs text-muted-foreground" }, toDisplayString(item.repository_name || item.repository), 1),
										item.description ? (openBlock(), createBlock("div", {
											key: 0,
											class: "text-sm text-muted-foreground"
										}, toDisplayString(item.description), 1)) : createCommentVNode("v-if", true)
									]), createVNode(Switch_default, {
										modelValue: selected[item.repository],
										"onUpdate:modelValue": ($event) => selected[item.repository] = $event,
										"aria-label": _ctx.$t("Install :0", [pluginName(item)])
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"aria-label"
									])]);
								}), 128))]))]),
								_: 1
							}),
							createVNode(DialogContent_default, { class: "max-h-[80vh] overflow-y-auto" }, {
								default: withCtx(() => [
									createVNode(DialogHeader_default, null, {
										default: withCtx(() => [createVNode(DialogTitle_default, null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Add plugins")), 1)]),
											_: 1
										}), createVNode(DialogDescription_default, null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Search and select plugins to install.")), 1)]),
											_: 1
										})]),
										_: 1
									}),
									createVNode(Input_default, {
										modelValue: search.value,
										"onUpdate:modelValue": ($event) => search.value = $event,
										placeholder: _ctx.$t("Search plugins..."),
										type: "search"
									}, null, 8, [
										"modelValue",
										"onUpdate:modelValue",
										"placeholder"
									]),
									createVNode("div", { class: "flex flex-col gap-2" }, [
										!filteredItems.value.length ? (openBlock(), createBlock("div", {
											key: 0,
											class: "py-6 text-center text-sm text-muted-foreground"
										}, toDisplayString(_ctx.$t("No plugins found.")), 1)) : createCommentVNode("v-if", true),
										(openBlock(true), createBlock(Fragment, null, renderList(dialogVisibleItems.value, (item) => {
											return openBlock(), createBlock("div", {
												key: item.repository,
												class: "flex items-center justify-between gap-4 rounded-lg border p-3"
											}, [createVNode("div", { class: "min-w-0" }, [
												createVNode("div", { class: "font-medium break-all max-w-sm" }, toDisplayString(pluginName(item)), 1),
												createVNode("div", { class: "truncate text-xs text-muted-foreground break-all max-w-sm" }, toDisplayString(item.repository_name || item.repository), 1),
												item.error ? (openBlock(), createBlock("div", {
													key: 0,
													class: "text-xs text-destructive"
												}, toDisplayString(item.error), 1)) : createCommentVNode("v-if", true)
											]), createVNode(Switch_default, {
												modelValue: selected[item.repository],
												"onUpdate:modelValue": ($event) => selected[item.repository] = $event,
												"aria-label": _ctx.$t("Install :0", [pluginName(item)]),
												disabled: Boolean(item.error)
											}, null, 8, [
												"modelValue",
												"onUpdate:modelValue",
												"aria-label",
												"disabled"
											])]);
										}), 128)),
										filteredItems.value.length > pageSize ? (openBlock(), createBlock("div", {
											key: 1,
											class: "flex items-center justify-between pt-2"
										}, [
											createVNode(unref(ZBtn), {
												variant: "outline",
												disabled: dialogPage.value === 1,
												onClick: ($event) => dialogPage.value--
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Previous")), 1)]),
												_: 1
											}, 8, ["disabled", "onClick"]),
											createVNode("span", { class: "text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("Page :0 of :1", [dialogPage.value, dialogPageCount.value])), 1),
											createVNode(unref(ZBtn), {
												variant: "outline",
												disabled: dialogPage.value === dialogPageCount.value,
												onClick: ($event) => dialogPage.value++
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Next")), 1)]),
												_: 1
											}, 8, ["disabled", "onClick"])
										])) : createCommentVNode("v-if", true)
									])
								]),
								_: 1
							})
						]),
						_: 1
					}, 8, ["open", "onUpdate:open"]), createVNode(unref(CardFooter), { class: "justify-between gap-3" }, {
						default: withCtx(() => [createVNode(unref(ZBtn), {
							variant: "outline",
							to: "/setup"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Back")), 1)]),
							_: 1
						}), createVNode(unref(ZBtn), {
							loading: installing.value,
							onClick: install
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Continue")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
// src/client/pages/setup/plugins.vue
var _sfc_setup = plugins_vue_vue_type_script_setup_true_lang_default.setup;
plugins_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/setup/plugins.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var plugins_default = plugins_vue_vue_type_script_setup_true_lang_default;
export { plugins_default as default };
