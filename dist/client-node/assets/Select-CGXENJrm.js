import { Fragment, computed, createBlock, createCommentVNode, createSlots, createTextVNode, createVNode, defineComponent, mergeModels, mergeProps, onMounted, openBlock, ref, renderList, renderSlot, toDisplayString, unref, useModel, useSSRContext, watch, withCtx, withKeys, withModifiers } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderSlot, ssrRenderStyle } from "vue/server-renderer";
import { get } from "lodash-es";
import { SelectContent, SelectGroup, SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectLabel, SelectPortal, SelectRoot, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, SelectViewport, useForwardProps, useForwardPropsEmits } from "reka-ui";
import { reactiveOmit } from "@vueuse/core";
import { t as cn$1 } from "./utils-BtFfXn2s.js";
import { Check, ChevronDown, ChevronUp } from "lucide-vue-next";
import { t as Label_default } from "./input-DLDSGtZ-.js";
import { t as Button_default } from "./Button-DhQ05xuy.js";
import { $fetch } from "@sidekick-coder/zenith-kit/client";
import { a as logger_facade_default } from "../entry-node.js";
import { t as Input_default } from "./Input-CkjtkBjA.js";
// src/client/components/ui/select/Select.vue?vue&type=script&setup=true&lang.ts
var Select_vue_vue_type_script_setup_true_lang_default$1 = /*@__PURE__*/ defineComponent({
	__name: "Select",
	__ssrInlineRender: true,
	props: {
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		defaultValue: {},
		modelValue: {},
		nullableValue: {},
		by: { type: [String, Function] },
		dir: {},
		multiple: { type: Boolean },
		autocomplete: {},
		disabled: { type: Boolean },
		name: {},
		required: { type: Boolean }
	},
	emits: ["update:modelValue", "update:open"],
	setup(__props, { emit: __emit }) {
		const forwarded = useForwardPropsEmits(__props, __emit);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(SelectRoot), mergeProps({ "data-slot": "select" }, unref(forwarded), _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/Select.vue
var _sfc_setup$11 = Select_vue_vue_type_script_setup_true_lang_default$1.setup;
Select_vue_vue_type_script_setup_true_lang_default$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/Select.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var Select_default$1 = Select_vue_vue_type_script_setup_true_lang_default$1;
// src/client/components/ui/select/SelectContent.vue?vue&type=script&setup=true&lang.ts
var SelectContent_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "SelectContent",
	__ssrInlineRender: true,
	props: {
		forceMount: { type: Boolean },
		position: { default: "popper" },
		bodyLock: { type: Boolean },
		loop: { type: Boolean },
		memoDependencies: {},
		side: {},
		sideOffset: {},
		sideFlip: { type: Boolean },
		fallbackAxisSideDirection: {},
		align: {},
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		dir: {},
		asChild: { type: Boolean },
		as: {},
		disableOutsidePointerEvents: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"closeAutoFocus",
		"escapeKeyDown",
		"pointerDownOutside"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const delegatedProps = reactiveOmit(props, "class");
		const forwarded = useForwardPropsEmits(delegatedProps, emits);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(SelectPortal), _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(SelectContent), mergeProps({ "data-slot": "select-content" }, {
						...unref(forwarded),
						..._ctx.$attrs
					}, { class: unref(cn$1)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--reka-select-content-available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border shadow-md", __props.position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", props.class) }), {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								ssrRenderSlot(_ctx.$slots, "top", {}, null, _push, _parent, _scopeId);
								_push(ssrRenderComponent(unref(SelectScrollUpButton_default), null, null, _parent, _scopeId));
								_push(ssrRenderComponent(unref(SelectViewport), { class: unref(cn$1)("p-1", __props.position === "popper" && "h-[var(--reka-select-trigger-height)] w-full min-w-[var(--reka-select-trigger-width)] scroll-my-1") }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
										else return [renderSlot(_ctx.$slots, "default")];
									}),
									_: 3
								}, _parent, _scopeId));
								_push(ssrRenderComponent(unref(SelectScrollDownButton_default), null, null, _parent, _scopeId));
								ssrRenderSlot(_ctx.$slots, "bottom", {}, null, _push, _parent, _scopeId);
							} else return [
								renderSlot(_ctx.$slots, "top"),
								createVNode(unref(SelectScrollUpButton_default)),
								createVNode(unref(SelectViewport), { class: unref(cn$1)("p-1", __props.position === "popper" && "h-[var(--reka-select-trigger-height)] w-full min-w-[var(--reka-select-trigger-width)] scroll-my-1") }, {
									default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
									_: 3
								}, 8, ["class"]),
								createVNode(unref(SelectScrollDownButton_default)),
								renderSlot(_ctx.$slots, "bottom")
							];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(unref(SelectContent), mergeProps({ "data-slot": "select-content" }, {
						...unref(forwarded),
						..._ctx.$attrs
					}, { class: unref(cn$1)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--reka-select-content-available-height) min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border shadow-md", __props.position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", props.class) }), {
						default: withCtx(() => [
							renderSlot(_ctx.$slots, "top"),
							createVNode(unref(SelectScrollUpButton_default)),
							createVNode(unref(SelectViewport), { class: unref(cn$1)("p-1", __props.position === "popper" && "h-[var(--reka-select-trigger-height)] w-full min-w-[var(--reka-select-trigger-width)] scroll-my-1") }, {
								default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
								_: 3
							}, 8, ["class"]),
							createVNode(unref(SelectScrollDownButton_default)),
							renderSlot(_ctx.$slots, "bottom")
						]),
						_: 3
					}, 16, ["class"])];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/SelectContent.vue
var _sfc_setup$10 = SelectContent_vue_vue_type_script_setup_true_lang_default.setup;
SelectContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectContent.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var SelectContent_default = SelectContent_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/select/SelectGroup.vue?vue&type=script&setup=true&lang.ts
var SelectGroup_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectGroup",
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
			_push(ssrRenderComponent(unref(SelectGroup), mergeProps({ "data-slot": "select-group" }, props, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/SelectGroup.vue
var _sfc_setup$9 = SelectGroup_vue_vue_type_script_setup_true_lang_default.setup;
SelectGroup_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectGroup.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var SelectGroup_default = SelectGroup_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/select/SelectItem.vue?vue&type=script&setup=true&lang.ts
var SelectItem_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectItem",
	__ssrInlineRender: true,
	props: {
		value: {},
		disabled: { type: Boolean },
		textValue: {},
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
			_push(ssrRenderComponent(unref(SelectItem), mergeProps({ "data-slot": "select-item" }, unref(forwardedProps), { class: unref(cn$1)(`focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2`, props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<span class="absolute right-2 flex size-3.5 items-center justify-center"${_scopeId}>`);
						_push(ssrRenderComponent(unref(SelectItemIndicator), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(Check), { class: "size-4" }, null, _parent, _scopeId));
								else return [createVNode(unref(Check), { class: "size-4" })];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</span>`);
						_push(ssrRenderComponent(unref(SelectItemText), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
								else return [renderSlot(_ctx.$slots, "default")];
							}),
							_: 3
						}, _parent, _scopeId));
					} else return [createVNode("span", { class: "absolute right-2 flex size-3.5 items-center justify-center" }, [createVNode(unref(SelectItemIndicator), null, {
						default: withCtx(() => [createVNode(unref(Check), { class: "size-4" })]),
						_: 1
					})]), createVNode(unref(SelectItemText), null, {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
						_: 3
					})];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/SelectItem.vue
var _sfc_setup$8 = SelectItem_vue_vue_type_script_setup_true_lang_default.setup;
SelectItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectItem.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var SelectItem_default = SelectItem_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/select/SelectItemText.vue?vue&type=script&setup=true&lang.ts
var SelectItemText_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectItemText",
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
			_push(ssrRenderComponent(unref(SelectItemText), mergeProps({ "data-slot": "select-item-text" }, props, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/SelectItemText.vue
var _sfc_setup$7 = SelectItemText_vue_vue_type_script_setup_true_lang_default.setup;
SelectItemText_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectItemText.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// src/client/components/ui/select/SelectLabel.vue?vue&type=script&setup=true&lang.ts
var SelectLabel_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectLabel",
	__ssrInlineRender: true,
	props: {
		for: {},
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
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(SelectLabel), mergeProps({
				"data-slot": "select-label",
				class: unref(cn$1)("px-2 py-1.5 text-sm font-medium", props.class)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/SelectLabel.vue
var _sfc_setup$6 = SelectLabel_vue_vue_type_script_setup_true_lang_default.setup;
SelectLabel_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectLabel.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var SelectLabel_default = SelectLabel_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/select/SelectScrollDownButton.vue?vue&type=script&setup=true&lang.ts
var SelectScrollDownButton_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectScrollDownButton",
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
			_push(ssrRenderComponent(unref(SelectScrollDownButton), mergeProps({ "data-slot": "select-scroll-down-button" }, unref(forwardedProps), { class: unref(cn$1)("flex cursor-default items-center justify-center py-1", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, () => {
						_push(ssrRenderComponent(unref(ChevronDown), { class: "size-4" }, null, _parent, _scopeId));
					}, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default", {}, () => [createVNode(unref(ChevronDown), { class: "size-4" })])];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/SelectScrollDownButton.vue
var _sfc_setup$5 = SelectScrollDownButton_vue_vue_type_script_setup_true_lang_default.setup;
SelectScrollDownButton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectScrollDownButton.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var SelectScrollDownButton_default = SelectScrollDownButton_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/select/SelectScrollUpButton.vue?vue&type=script&setup=true&lang.ts
var SelectScrollUpButton_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectScrollUpButton",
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
			_push(ssrRenderComponent(unref(SelectScrollUpButton), mergeProps({ "data-slot": "select-scroll-up-button" }, unref(forwardedProps), { class: unref(cn$1)("flex cursor-default items-center justify-center py-1", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, () => {
						_push(ssrRenderComponent(unref(ChevronUp), { class: "size-4" }, null, _parent, _scopeId));
					}, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default", {}, () => [createVNode(unref(ChevronUp), { class: "size-4" })])];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/SelectScrollUpButton.vue
var _sfc_setup$4 = SelectScrollUpButton_vue_vue_type_script_setup_true_lang_default.setup;
SelectScrollUpButton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectScrollUpButton.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var SelectScrollUpButton_default = SelectScrollUpButton_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/select/SelectSeparator.vue?vue&type=script&setup=true&lang.ts
var SelectSeparator_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectSeparator",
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
			_push(ssrRenderComponent(unref(SelectSeparator), mergeProps({ "data-slot": "select-separator" }, unref(delegatedProps), { class: unref(cn$1)("bg-border pointer-events-none -mx-1 my-1 h-px", props.class) }, _attrs), null, _parent));
		};
	}
});
// src/client/components/ui/select/SelectSeparator.vue
var _sfc_setup$3 = SelectSeparator_vue_vue_type_script_setup_true_lang_default.setup;
SelectSeparator_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectSeparator.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/client/components/ui/select/SelectTrigger.vue?vue&type=script&setup=true&lang.ts
var SelectTrigger_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectTrigger",
	__ssrInlineRender: true,
	props: {
		disabled: { type: Boolean },
		reference: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		size: { default: "default" }
	},
	setup(__props) {
		const props = __props;
		const delegatedProps = reactiveOmit(props, "class", "size");
		const forwardedProps = useForwardProps(delegatedProps);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(SelectTrigger), mergeProps({
				"data-slot": "select-trigger",
				"data-size": __props.size
			}, unref(forwardedProps), { class: unref(cn$1)(`border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-10 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`, props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
						_push(ssrRenderComponent(unref(SelectIcon), { "as-child": "" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(ChevronDown), { class: "size-4 opacity-50" }, null, _parent, _scopeId));
								else return [createVNode(unref(ChevronDown), { class: "size-4 opacity-50" })];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [renderSlot(_ctx.$slots, "default"), createVNode(unref(SelectIcon), { "as-child": "" }, {
						default: withCtx(() => [createVNode(unref(ChevronDown), { class: "size-4 opacity-50" })]),
						_: 1
					})];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/SelectTrigger.vue
var _sfc_setup$2 = SelectTrigger_vue_vue_type_script_setup_true_lang_default.setup;
SelectTrigger_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectTrigger.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var SelectTrigger_default = SelectTrigger_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/select/SelectValue.vue?vue&type=script&setup=true&lang.ts
var SelectValue_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SelectValue",
	__ssrInlineRender: true,
	props: {
		placeholder: {},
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
			_push(ssrRenderComponent(unref(SelectValue), mergeProps({ "data-slot": "select-value" }, props, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/select/SelectValue.vue
var _sfc_setup$1 = SelectValue_vue_vue_type_script_setup_true_lang_default.setup;
SelectValue_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/select/SelectValue.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var SelectValue_default = SelectValue_vue_vue_type_script_setup_true_lang_default;
// src/client/facades/fetch.facade.ts
/** @deprecated use @sidekick-coder/zenith-kit/client instead */
var fetch_facade_default = $fetch;
// src/client/components/Select.vue?vue&type=script&setup=true&lang.ts
var Select_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Select",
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
		label: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: false
		},
		readonly: {
			type: Boolean,
			default: false
		},
		labelKey: {
			type: String,
			default: "label"
		},
		descriptionKey: {
			type: String,
			default: null
		},
		valueKey: {
			type: String,
			default: "value"
		},
		fetch: {
			type: String,
			default: ""
		},
		fetchOptions: {
			type: Object,
			default: () => ({})
		},
		fetchKey: {
			type: String,
			default: "items"
		},
		labelClass: {
			type: String,
			default: ""
		},
		clearable: {
			type: Boolean,
			default: false
		},
		multiple: {
			type: Boolean,
			default: false
		},
		badge: {
			type: Boolean,
			default: false
		},
		colorKey: {
			type: String,
			default: "color"
		},
		showSearchInput: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": {
			required: true,
			default: null
		},
		"modelModifiers": {},
		"options": {
			type: Array,
			default: () => []
		},
		"optionsModifiers": {}
	}),
	emits: ["update:modelValue", "update:options"],
	setup(__props) {
		const props = __props;
		const model = useModel(__props, "modelValue");
		const search = ref("");
		const formated = computed(() => options.value.map((option) => ({
			label: findLabel(option),
			value: findValue(option),
			description: findDescription(option),
			color: findColor(option)
		})));
		const visibleOptions = computed(() => {
			const term = search.value.trim().toLowerCase();
			if (!term) return formated.value;
			return formated.value.filter((option) => {
				const label = String(option.label || "").toLowerCase();
				const description = String(option.description || "").toLowerCase();
				return label.includes(term) || description.includes(term);
			});
		});
		const options = useModel(__props, "options");
		const selected = computed(() => {
			if (props.multiple) return formated.value.filter((option) => model.value?.includes(option.value));
			return formated.value.find((option) => option.value === model.value) || null;
		});
		function findLabel(option) {
			return get(option, props.labelKey) || option;
		}
		function findValue(option) {
			return get(option, props.valueKey) || option;
		}
		function findDescription(option) {
			if (!props.descriptionKey) return null;
			return get(option, props.descriptionKey);
		}
		function findColor(option) {
			if (!props.colorKey) return null;
			return get(option, props.colorKey);
		}
		function findFetchOptions(response) {
			if (!props.fetchKey) return response;
			return get(response, props.fetchKey);
		}
		async function doFetchOptions() {
			if (!props.fetch) return;
			const [error, response] = await fetch_facade_default.try(props.fetch, props.fetchOptions);
			if (error) {
				logger_facade_default.error("Select fetch error:", error);
				return;
			}
			options.value = findFetchOptions(response);
		}
		function all() {
			model.value = visibleOptions.value.map((option) => option.value);
		}
		function clear() {
			model.value = [];
		}
		onMounted(() => {
			if (!options.value.length && props.fetch) doFetchOptions();
		});
		watch(() => props.showSearchInput, (showSearchInput) => {
			if (!showSearchInput) search.value = "";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (__props.label && __props.variant !== "horizontal") _push(ssrRenderComponent(Label_default, { class: ["text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 block mb-4", __props.labelClass] }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.label)}`);
					else return [createTextVNode(toDisplayString(__props.label), 1)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<div class="flex">`);
			if (__props.variant === "horizontal") _push(ssrRenderComponent(Label_default, { class: ["h-10 flex items-center border px-2 rounded-l bg-secondary text-xs", __props.labelClass] }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.label)}`);
					else return [createTextVNode(toDisplayString(__props.label), 1)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(ssrRenderComponent(unref(Select_default$1), {
				id: __props.id,
				modelValue: model.value,
				"onUpdate:modelValue": ($event) => model.value = $event,
				disabled: __props.disabled,
				multiple: __props.multiple
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(SelectTrigger_default), { class: unref(cn$1)("!h-10", __props.variant === "horizontal" ? "rounded-l-none flex-1" : "w-full", _ctx.$attrs.class) }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (__props.multiple && model.value?.length > 2) _push(`<div class="flex items-center gap-2"${_scopeId}><span class="text-sm"${_scopeId}>${ssrInterpolate(model.value.length)} selected</span></div>`);
									else if (selected.value && !Array.isArray(selected.value)) _push(`<div class="flex flex-col"${_scopeId}><span${_scopeId}>${ssrInterpolate(selected.value.label)}</span></div>`);
									else _push(ssrRenderComponent(unref(SelectValue_default), { placeholder: __props.placeholder }, null, _parent, _scopeId));
								} else return [__props.multiple && model.value?.length > 2 ? (openBlock(), createBlock("div", {
									key: 0,
									class: "flex items-center gap-2"
								}, [createVNode("span", { class: "text-sm" }, toDisplayString(model.value.length) + " selected", 1)])) : selected.value && !Array.isArray(selected.value) ? (openBlock(), createBlock("div", {
									key: 1,
									class: "flex flex-col"
								}, [createVNode("span", null, toDisplayString(selected.value.label), 1)])) : (openBlock(), createBlock(unref(SelectValue_default), {
									key: 2,
									placeholder: __props.placeholder
								}, null, 8, ["placeholder"]))];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(SelectContent_default), { class: "max-h-92" }, createSlots({
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(SelectGroup_default), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											if (!visibleOptions.value.length) _push(ssrRenderComponent(unref(SelectLabel_default), null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(_ctx.$t("No items"))}`);
													else return [createTextVNode(toDisplayString(_ctx.$t("No items")), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											else _push(`<!---->`);
											if (__props.clearable && !__props.multiple) _push(ssrRenderComponent(unref(SelectItem_default), {
												value: null,
												onClick: ($event) => model.value = __props.multiple ? [] : null
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(_ctx.$t("None"))}`);
													else return [createTextVNode(toDisplayString(_ctx.$t("None")), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											else _push(`<!---->`);
											_push(`<!--[-->`);
											ssrRenderList(visibleOptions.value, (o) => {
												_push(ssrRenderComponent(unref(SelectItem_default), {
													key: o.value,
													value: o.value
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															if (__props.badge) _push(`<div class="px-2 py-1 rounded-md text-xs font-medium" style="${ssrRenderStyle({
																backgroundColor: o.color || "#3b82f6",
																color: "white"
															})}"${_scopeId}>${ssrInterpolate(o.label)}</div>`);
															else _push(`<!---->`);
															if (!__props.badge) {
																_push(`<div class="flex flex-col"${_scopeId}><span${_scopeId}>${ssrInterpolate(o.label)}</span>`);
																if (__props.descriptionKey) _push(`<span class="text-xs text-muted-foreground white-space-normal break-words mt-0.5"${_scopeId}>${ssrInterpolate(o.description)}</span>`);
																else _push(`<!---->`);
																_push(`</div>`);
															} else _push(`<!---->`);
														} else return [__props.badge ? (openBlock(), createBlock("div", {
															key: 0,
															class: "px-2 py-1 rounded-md text-xs font-medium",
															style: {
																backgroundColor: o.color || "#3b82f6",
																color: "white"
															}
														}, toDisplayString(o.label), 5)) : createCommentVNode("v-if", true), !__props.badge ? (openBlock(), createBlock("div", {
															key: 1,
															class: "flex flex-col"
														}, [createVNode("span", null, toDisplayString(o.label), 1), __props.descriptionKey ? (openBlock(), createBlock("span", {
															key: 0,
															class: "text-xs text-muted-foreground white-space-normal break-words mt-0.5"
														}, toDisplayString(o.description), 1)) : createCommentVNode("v-if", true)])) : createCommentVNode("v-if", true)];
													}),
													_: 2
												}, _parent, _scopeId));
											});
											_push(`<!--]-->`);
										} else return [
											!visibleOptions.value.length ? (openBlock(), createBlock(unref(SelectLabel_default), { key: 0 }, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("No items")), 1)]),
												_: 1
											})) : createCommentVNode("v-if", true),
											__props.clearable && !__props.multiple ? (openBlock(), createBlock(unref(SelectItem_default), {
												key: 1,
												value: null,
												onClick: ($event) => model.value = __props.multiple ? [] : null
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("None")), 1)]),
												_: 1
											}, 8, ["onClick"])) : createCommentVNode("v-if", true),
											(openBlock(true), createBlock(Fragment, null, renderList(visibleOptions.value, (o) => {
												return openBlock(), createBlock(unref(SelectItem_default), {
													key: o.value,
													value: o.value
												}, {
													default: withCtx(() => [__props.badge ? (openBlock(), createBlock("div", {
														key: 0,
														class: "px-2 py-1 rounded-md text-xs font-medium",
														style: {
															backgroundColor: o.color || "#3b82f6",
															color: "white"
														}
													}, toDisplayString(o.label), 5)) : createCommentVNode("v-if", true), !__props.badge ? (openBlock(), createBlock("div", {
														key: 1,
														class: "flex flex-col"
													}, [createVNode("span", null, toDisplayString(o.label), 1), __props.descriptionKey ? (openBlock(), createBlock("span", {
														key: 0,
														class: "text-xs text-muted-foreground white-space-normal break-words mt-0.5"
													}, toDisplayString(o.description), 1)) : createCommentVNode("v-if", true)])) : createCommentVNode("v-if", true)]),
													_: 2
												}, 1032, ["value"]);
											}), 128))
										];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(SelectGroup_default), null, {
									default: withCtx(() => [
										!visibleOptions.value.length ? (openBlock(), createBlock(unref(SelectLabel_default), { key: 0 }, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("No items")), 1)]),
											_: 1
										})) : createCommentVNode("v-if", true),
										__props.clearable && !__props.multiple ? (openBlock(), createBlock(unref(SelectItem_default), {
											key: 1,
											value: null,
											onClick: ($event) => model.value = __props.multiple ? [] : null
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("None")), 1)]),
											_: 1
										}, 8, ["onClick"])) : createCommentVNode("v-if", true),
										(openBlock(true), createBlock(Fragment, null, renderList(visibleOptions.value, (o) => {
											return openBlock(), createBlock(unref(SelectItem_default), {
												key: o.value,
												value: o.value
											}, {
												default: withCtx(() => [__props.badge ? (openBlock(), createBlock("div", {
													key: 0,
													class: "px-2 py-1 rounded-md text-xs font-medium",
													style: {
														backgroundColor: o.color || "#3b82f6",
														color: "white"
													}
												}, toDisplayString(o.label), 5)) : createCommentVNode("v-if", true), !__props.badge ? (openBlock(), createBlock("div", {
													key: 1,
													class: "flex flex-col"
												}, [createVNode("span", null, toDisplayString(o.label), 1), __props.descriptionKey ? (openBlock(), createBlock("span", {
													key: 0,
													class: "text-xs text-muted-foreground white-space-normal break-words mt-0.5"
												}, toDisplayString(o.description), 1)) : createCommentVNode("v-if", true)])) : createCommentVNode("v-if", true)]),
												_: 2
											}, 1032, ["value"]);
										}), 128))
									]),
									_: 1
								})];
							}),
							_: 2
						}, [__props.showSearchInput ? {
							name: "top",
							fn: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="border-b p-2"${_scopeId}>`);
									_push(ssrRenderComponent(unref(Input_default), {
										modelValue: search.value,
										"onUpdate:modelValue": ($event) => search.value = $event,
										placeholder: _ctx.$t("Search"),
										class: "h-9",
										onKeydown: [() => {}, () => {}],
										onClick: () => {}
									}, null, _parent, _scopeId));
									_push(`</div>`);
								} else return [createVNode("div", { class: "border-b p-2" }, [createVNode(unref(Input_default), {
									modelValue: search.value,
									"onUpdate:modelValue": ($event) => search.value = $event,
									placeholder: _ctx.$t("Search"),
									class: "h-9",
									onKeydown: [withKeys(withModifiers(() => {}, ["stop"]), ["enter"]), withModifiers(() => {}, ["stop"])],
									onClick: withModifiers(() => {}, ["stop"])
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"placeholder",
									"onKeydown",
									"onClick"
								])])];
							}),
							key: "0"
						} : void 0, __props.multiple ? {
							name: "bottom",
							fn: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex space-x-2 p-2 border-t justify-end"${_scopeId}>`);
									_push(ssrRenderComponent(Button_default, {
										variant: "outline",
										size: "sm",
										disabled: options.value.length === model.value?.length,
										onClick: all
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("All"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("All")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									if (__props.clearable) _push(ssrRenderComponent(Button_default, {
										variant: "outline",
										size: "sm",
										disabled: model.value?.length === 0,
										onClick: clear
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Clear"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Clear")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(`<!---->`);
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex space-x-2 p-2 border-t justify-end" }, [createVNode(Button_default, {
									variant: "outline",
									size: "sm",
									disabled: options.value.length === model.value?.length,
									onClick: all
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("All")), 1)]),
									_: 1
								}, 8, ["disabled"]), __props.clearable ? (openBlock(), createBlock(Button_default, {
									key: 0,
									variant: "outline",
									size: "sm",
									disabled: model.value?.length === 0,
									onClick: clear
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Clear")), 1)]),
									_: 1
								}, 8, ["disabled"])) : createCommentVNode("v-if", true)])];
							}),
							key: "1"
						} : void 0]), _parent, _scopeId));
					} else return [createVNode(unref(SelectTrigger_default), { class: unref(cn$1)("!h-10", __props.variant === "horizontal" ? "rounded-l-none flex-1" : "w-full", _ctx.$attrs.class) }, {
						default: withCtx(() => [__props.multiple && model.value?.length > 2 ? (openBlock(), createBlock("div", {
							key: 0,
							class: "flex items-center gap-2"
						}, [createVNode("span", { class: "text-sm" }, toDisplayString(model.value.length) + " selected", 1)])) : selected.value && !Array.isArray(selected.value) ? (openBlock(), createBlock("div", {
							key: 1,
							class: "flex flex-col"
						}, [createVNode("span", null, toDisplayString(selected.value.label), 1)])) : (openBlock(), createBlock(unref(SelectValue_default), {
							key: 2,
							placeholder: __props.placeholder
						}, null, 8, ["placeholder"]))]),
						_: 1
					}, 8, ["class"]), createVNode(unref(SelectContent_default), { class: "max-h-92" }, createSlots({
						default: withCtx(() => [createVNode(unref(SelectGroup_default), null, {
							default: withCtx(() => [
								!visibleOptions.value.length ? (openBlock(), createBlock(unref(SelectLabel_default), { key: 0 }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("No items")), 1)]),
									_: 1
								})) : createCommentVNode("v-if", true),
								__props.clearable && !__props.multiple ? (openBlock(), createBlock(unref(SelectItem_default), {
									key: 1,
									value: null,
									onClick: ($event) => model.value = __props.multiple ? [] : null
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("None")), 1)]),
									_: 1
								}, 8, ["onClick"])) : createCommentVNode("v-if", true),
								(openBlock(true), createBlock(Fragment, null, renderList(visibleOptions.value, (o) => {
									return openBlock(), createBlock(unref(SelectItem_default), {
										key: o.value,
										value: o.value
									}, {
										default: withCtx(() => [__props.badge ? (openBlock(), createBlock("div", {
											key: 0,
											class: "px-2 py-1 rounded-md text-xs font-medium",
											style: {
												backgroundColor: o.color || "#3b82f6",
												color: "white"
											}
										}, toDisplayString(o.label), 5)) : createCommentVNode("v-if", true), !__props.badge ? (openBlock(), createBlock("div", {
											key: 1,
											class: "flex flex-col"
										}, [createVNode("span", null, toDisplayString(o.label), 1), __props.descriptionKey ? (openBlock(), createBlock("span", {
											key: 0,
											class: "text-xs text-muted-foreground white-space-normal break-words mt-0.5"
										}, toDisplayString(o.description), 1)) : createCommentVNode("v-if", true)])) : createCommentVNode("v-if", true)]),
										_: 2
									}, 1032, ["value"]);
								}), 128))
							]),
							_: 1
						})]),
						_: 2
					}, [__props.showSearchInput ? {
						name: "top",
						fn: withCtx(() => [createVNode("div", { class: "border-b p-2" }, [createVNode(unref(Input_default), {
							modelValue: search.value,
							"onUpdate:modelValue": ($event) => search.value = $event,
							placeholder: _ctx.$t("Search"),
							class: "h-9",
							onKeydown: [withKeys(withModifiers(() => {}, ["stop"]), ["enter"]), withModifiers(() => {}, ["stop"])],
							onClick: withModifiers(() => {}, ["stop"])
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"placeholder",
							"onKeydown",
							"onClick"
						])])]),
						key: "0"
					} : void 0, __props.multiple ? {
						name: "bottom",
						fn: withCtx(() => [createVNode("div", { class: "flex space-x-2 p-2 border-t justify-end" }, [createVNode(Button_default, {
							variant: "outline",
							size: "sm",
							disabled: options.value.length === model.value?.length,
							onClick: all
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("All")), 1)]),
							_: 1
						}, 8, ["disabled"]), __props.clearable ? (openBlock(), createBlock(Button_default, {
							key: 0,
							variant: "outline",
							size: "sm",
							disabled: model.value?.length === 0,
							onClick: clear
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Clear")), 1)]),
							_: 1
						}, 8, ["disabled"])) : createCommentVNode("v-if", true)])]),
						key: "1"
					} : void 0]), 1024)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
// src/client/components/Select.vue
var _sfc_setup = Select_vue_vue_type_script_setup_true_lang_default.setup;
Select_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/Select.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Select_default = Select_vue_vue_type_script_setup_true_lang_default;
export { fetch_facade_default as n, Select_default as t };
