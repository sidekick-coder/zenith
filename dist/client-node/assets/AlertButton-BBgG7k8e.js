import { createTextVNode, createVNode, defineComponent, mergeModels, mergeProps, onMounted, ref, renderSlot, toDisplayString, unref, useModel, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { toast } from "vue-sonner";
import { ZButton } from "@sidekick-coder/zenith-kit/components";
import { tryCatch } from "@sidekick-coder/zenith-kit/shared/utils/tryCatch";
import { AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogOverlay, AlertDialogPortal, AlertDialogRoot, AlertDialogTitle, AlertDialogTrigger, useForwardPropsEmits } from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import { t as cn } from "./utils-BtFfXn2s.js";
import { t as buttonVariants } from "./button-CH1TwiDn.js";
import { t as $fetch } from "./fetcher-yZEzJCFd.js";
// src/client/components/ClientOnly.vue?vue&type=script&setup=true&lang.ts
var ClientOnly_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ClientOnly",
	__ssrInlineRender: true,
	setup(__props) {
		const show = ref(false);
		onMounted(() => {
			show.value = true;
		});
		return (_ctx, _push, _parent, _attrs) => {
			if (show.value) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			else ssrRenderSlot(_ctx.$slots, "fallback", {}, null, _push, _parent);
		};
	}
});
// src/client/components/ClientOnly.vue
var _sfc_setup$10 = ClientOnly_vue_vue_type_script_setup_true_lang_default.setup;
ClientOnly_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ClientOnly.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var ClientOnly_default = ClientOnly_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/alert-dialog/AlertDialog.vue?vue&type=script&setup=true&lang.ts
var AlertDialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDialog",
	__ssrInlineRender: true,
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		unmountOnHide: { type: Boolean }
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const forwarded = useForwardPropsEmits(__props, __emit);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(AlertDialogRoot), mergeProps({ "data-slot": "alert-dialog" }, unref(forwarded), _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/alert-dialog/AlertDialog.vue
var _sfc_setup$9 = AlertDialog_vue_vue_type_script_setup_true_lang_default.setup;
AlertDialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/alert-dialog/AlertDialog.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var AlertDialog_default = AlertDialog_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/alert-dialog/AlertDialogAction.vue?vue&type=script&setup=true&lang.ts
var AlertDialogAction_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDialogAction",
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
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(AlertDialogAction), mergeProps(unref(delegatedProps), { class: unref(cn)(unref(buttonVariants)(), props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/alert-dialog/AlertDialogAction.vue
var _sfc_setup$8 = AlertDialogAction_vue_vue_type_script_setup_true_lang_default.setup;
AlertDialogAction_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/alert-dialog/AlertDialogAction.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var AlertDialogAction_default = AlertDialogAction_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/alert-dialog/AlertDialogCancel.vue?vue&type=script&setup=true&lang.ts
var AlertDialogCancel_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDialogCancel",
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
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(AlertDialogCancel), mergeProps(unref(delegatedProps), { class: unref(cn)(unref(buttonVariants)({ variant: "outline" }), "mt-2 sm:mt-0", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/alert-dialog/AlertDialogCancel.vue
var _sfc_setup$7 = AlertDialogCancel_vue_vue_type_script_setup_true_lang_default.setup;
AlertDialogCancel_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/alert-dialog/AlertDialogCancel.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var AlertDialogCancel_default = AlertDialogCancel_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/alert-dialog/AlertDialogContent.vue?vue&type=script&setup=true&lang.ts
var AlertDialogContent_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDialogContent",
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
		] }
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
			_push(ssrRenderComponent(unref(AlertDialogPortal), _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(AlertDialogOverlay), {
							"data-slot": "alert-dialog-overlay",
							class: "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(unref(AlertDialogContent), mergeProps({ "data-slot": "alert-dialog-content" }, unref(forwarded), { class: unref(cn)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg", props.class) }), {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
								else return [renderSlot(_ctx.$slots, "default")];
							}),
							_: 3
						}, _parent, _scopeId));
					} else return [createVNode(unref(AlertDialogOverlay), {
						"data-slot": "alert-dialog-overlay",
						class: "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80"
					}), createVNode(unref(AlertDialogContent), mergeProps({ "data-slot": "alert-dialog-content" }, unref(forwarded), { class: unref(cn)("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg", props.class) }), {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
						_: 3
					}, 16, ["class"])];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/alert-dialog/AlertDialogContent.vue
var _sfc_setup$6 = AlertDialogContent_vue_vue_type_script_setup_true_lang_default.setup;
AlertDialogContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/alert-dialog/AlertDialogContent.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var AlertDialogContent_default = AlertDialogContent_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/alert-dialog/AlertDialogDescription.vue?vue&type=script&setup=true&lang.ts
var AlertDialogDescription_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDialogDescription",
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
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(AlertDialogDescription), mergeProps({ "data-slot": "alert-dialog-description" }, unref(delegatedProps), { class: unref(cn)("text-muted-foreground text-sm", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/alert-dialog/AlertDialogDescription.vue
var _sfc_setup$5 = AlertDialogDescription_vue_vue_type_script_setup_true_lang_default.setup;
AlertDialogDescription_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/alert-dialog/AlertDialogDescription.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var AlertDialogDescription_default = AlertDialogDescription_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/alert-dialog/AlertDialogFooter.vue?vue&type=script&setup=true&lang.ts
var AlertDialogFooter_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDialogFooter",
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
				"data-slot": "alert-dialog-footer",
				class: unref(cn)("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
// src/client/components/ui/alert-dialog/AlertDialogFooter.vue
var _sfc_setup$4 = AlertDialogFooter_vue_vue_type_script_setup_true_lang_default.setup;
AlertDialogFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/alert-dialog/AlertDialogFooter.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var AlertDialogFooter_default = AlertDialogFooter_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/alert-dialog/AlertDialogHeader.vue?vue&type=script&setup=true&lang.ts
var AlertDialogHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDialogHeader",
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
				"data-slot": "alert-dialog-header",
				class: unref(cn)("flex flex-col gap-2 text-center sm:text-left", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
// src/client/components/ui/alert-dialog/AlertDialogHeader.vue
var _sfc_setup$3 = AlertDialogHeader_vue_vue_type_script_setup_true_lang_default.setup;
AlertDialogHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/alert-dialog/AlertDialogHeader.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var AlertDialogHeader_default = AlertDialogHeader_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/alert-dialog/AlertDialogTitle.vue?vue&type=script&setup=true&lang.ts
var AlertDialogTitle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDialogTitle",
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
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(AlertDialogTitle), mergeProps({ "data-slot": "alert-dialog-title" }, unref(delegatedProps), { class: unref(cn)("text-lg font-semibold", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/alert-dialog/AlertDialogTitle.vue
var _sfc_setup$2 = AlertDialogTitle_vue_vue_type_script_setup_true_lang_default.setup;
AlertDialogTitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/alert-dialog/AlertDialogTitle.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var AlertDialogTitle_default = AlertDialogTitle_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/alert-dialog/AlertDialogTrigger.vue?vue&type=script&setup=true&lang.ts
var AlertDialogTrigger_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AlertDialogTrigger",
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
			_push(ssrRenderComponent(unref(AlertDialogTrigger), mergeProps({ "data-slot": "alert-dialog-trigger" }, props, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/alert-dialog/AlertDialogTrigger.vue
var _sfc_setup$1 = AlertDialogTrigger_vue_vue_type_script_setup_true_lang_default.setup;
AlertDialogTrigger_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/alert-dialog/AlertDialogTrigger.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AlertDialogTrigger_default = AlertDialogTrigger_vue_vue_type_script_setup_true_lang_default;
// src/client/components/AlertButton.vue?vue&type=script&setup=true&lang.ts
var AlertButton_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "AlertButton",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		title: {
			type: String,
			default: $t("Are you sure?")
		},
		description: {
			type: String,
			default: $t("This action cannot be undone.")
		},
		fetch: {
			type: [String, Function],
			required: false,
			default: void 0
		},
		fetchMethod: {
			type: String,
			default: "DELETE"
		},
		toastOnSuccess: {
			type: String,
			default: $t("Deleted successfully.")
		}
	}, {
		"loading": {
			type: Boolean,
			default: false
		},
		"loadingModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["confirm", "fetched"], ["update:loading"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const loading = useModel(__props, "loading");
		const emit = __emit;
		async function doFetch() {
			if (!props.fetch) return;
			loading.value = true;
			const [error, response] = await tryCatch(() => {
				if (typeof props.fetch === "string") return $fetch(props.fetch, { method: props.fetchMethod });
				if (typeof props.fetch === "function") return props.fetch();
			});
			if (error) {
				loading.value = false;
				return;
			}
			setTimeout(() => {
				loading.value = false;
				if (props.toastOnSuccess) toast.success(props.toastOnSuccess);
				emit("fetched", response);
			}, 500);
		}
		function onConfirm() {
			if (props.fetch) return doFetch();
			emit("confirm");
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(ClientOnly_default, _attrs, {
				fallback: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(ZButton), mergeProps(_ctx.$attrs, { loading: loading.value }), {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
							else return [renderSlot(_ctx.$slots, "default")];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(unref(ZButton), mergeProps(_ctx.$attrs, { loading: loading.value }), {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
						_: 3
					}, 16, ["loading"])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(AlertDialog_default), null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(AlertDialogTrigger_default), { "as-child": "" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(unref(ZButton), mergeProps(_ctx.$attrs, { loading: loading.value }), {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
												else return [renderSlot(_ctx.$slots, "default")];
											}),
											_: 3
										}, _parent, _scopeId));
										else return [createVNode(unref(ZButton), mergeProps(_ctx.$attrs, { loading: loading.value }), {
											default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
											_: 3
										}, 16, ["loading"])];
									}),
									_: 3
								}, _parent, _scopeId));
								_push(ssrRenderComponent(unref(AlertDialogContent_default), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(AlertDialogHeader_default), null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(unref(AlertDialogTitle_default), null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(__props.title)}`);
																else return [createTextVNode(toDisplayString(__props.title), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(unref(AlertDialogDescription_default), null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(__props.description)}`);
																else return [createTextVNode(toDisplayString(__props.description), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(unref(AlertDialogTitle_default), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
														_: 1
													}), createVNode(unref(AlertDialogDescription_default), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(unref(AlertDialogFooter_default), null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(unref(AlertDialogCancel_default), { disabled: loading.value }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(_ctx.$t("Cancel"))}`);
																else return [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(unref(AlertDialogAction_default), {
															disabled: loading.value,
															onClick: onConfirm
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(_ctx.$t("Confirm"))}`);
																else return [createTextVNode(toDisplayString(_ctx.$t("Confirm")), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(unref(AlertDialogCancel_default), { disabled: loading.value }, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)]),
														_: 1
													}, 8, ["disabled"]), createVNode(unref(AlertDialogAction_default), {
														disabled: loading.value,
														onClick: onConfirm
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Confirm")), 1)]),
														_: 1
													}, 8, ["disabled"])];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(unref(AlertDialogHeader_default), null, {
											default: withCtx(() => [createVNode(unref(AlertDialogTitle_default), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
												_: 1
											}), createVNode(unref(AlertDialogDescription_default), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(AlertDialogFooter_default), null, {
											default: withCtx(() => [createVNode(unref(AlertDialogCancel_default), { disabled: loading.value }, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)]),
												_: 1
											}, 8, ["disabled"]), createVNode(unref(AlertDialogAction_default), {
												disabled: loading.value,
												onClick: onConfirm
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Confirm")), 1)]),
												_: 1
											}, 8, ["disabled"])]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [createVNode(unref(AlertDialogTrigger_default), { "as-child": "" }, {
								default: withCtx(() => [createVNode(unref(ZButton), mergeProps(_ctx.$attrs, { loading: loading.value }), {
									default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
									_: 3
								}, 16, ["loading"])]),
								_: 3
							}), createVNode(unref(AlertDialogContent_default), null, {
								default: withCtx(() => [createVNode(unref(AlertDialogHeader_default), null, {
									default: withCtx(() => [createVNode(unref(AlertDialogTitle_default), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
										_: 1
									}), createVNode(unref(AlertDialogDescription_default), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
										_: 1
									})]),
									_: 1
								}), createVNode(unref(AlertDialogFooter_default), null, {
									default: withCtx(() => [createVNode(unref(AlertDialogCancel_default), { disabled: loading.value }, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)]),
										_: 1
									}, 8, ["disabled"]), createVNode(unref(AlertDialogAction_default), {
										disabled: loading.value,
										onClick: onConfirm
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Confirm")), 1)]),
										_: 1
									}, 8, ["disabled"])]),
									_: 1
								})]),
								_: 1
							})];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(unref(AlertDialog_default), null, {
						default: withCtx(() => [createVNode(unref(AlertDialogTrigger_default), { "as-child": "" }, {
							default: withCtx(() => [createVNode(unref(ZButton), mergeProps(_ctx.$attrs, { loading: loading.value }), {
								default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
								_: 3
							}, 16, ["loading"])]),
							_: 3
						}), createVNode(unref(AlertDialogContent_default), null, {
							default: withCtx(() => [createVNode(unref(AlertDialogHeader_default), null, {
								default: withCtx(() => [createVNode(unref(AlertDialogTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
									_: 1
								}), createVNode(unref(AlertDialogDescription_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.description), 1)]),
									_: 1
								})]),
								_: 1
							}), createVNode(unref(AlertDialogFooter_default), null, {
								default: withCtx(() => [createVNode(unref(AlertDialogCancel_default), { disabled: loading.value }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)]),
									_: 1
								}, 8, ["disabled"]), createVNode(unref(AlertDialogAction_default), {
									disabled: loading.value,
									onClick: onConfirm
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Confirm")), 1)]),
									_: 1
								}, 8, ["disabled"])]),
								_: 1
							})]),
							_: 1
						})]),
						_: 3
					})];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/AlertButton.vue
var _sfc_setup = AlertButton_vue_vue_type_script_setup_true_lang_default.setup;
AlertButton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/AlertButton.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AlertButton_default = AlertButton_vue_vue_type_script_setup_true_lang_default;
export { AlertButton_default as t };
