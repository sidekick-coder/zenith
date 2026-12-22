import { computed, createBlock, defineComponent, mergeModels, mergeProps, openBlock, renderSlot, toDisplayString, useModel, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { RouterLink } from "vue-router";
import { t as Icon_default } from "./Icon-DEGhzaKD.js";
import { n as Button_default$1 } from "./button-CH1TwiDn.js";
// src/client/components/Button.vue?vue&type=script&setup=true&lang.ts
var Button_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "Button",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		label: { default: null },
		type: { default: "button" },
		disabled: {
			type: Boolean,
			default: false
		},
		href: { default: void 0 },
		to: { default: null },
		tooltip: { default: null },
		tooltipSide: { default: "top" }
	}, {
		"loading": {
			type: Boolean,
			type: Boolean,
			default: false
		},
		"loadingModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["click"], ["update:loading"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const loading = useModel(__props, "loading");
		const emit = __emit;
		function onClick(e) {
			if (props.href) return;
			emit("click", e);
		}
		const as = computed(() => {
			if (props.to) return RouterLink;
			if (props.href) return "a";
			return "button";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Button_default$1, mergeProps(_ctx.$attrs, {
				disabled: __props.disabled || loading.value,
				as: as.value,
				href: __props.to ? __props.to : __props.href,
				to: __props.to,
				type: __props.type,
				onClick
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (loading.value) _push(ssrRenderComponent(Icon_default, {
							name: "Loader2",
							class: "animate-spin"
						}, null, _parent, _scopeId));
						else if (__props.label) _push(`<span class="text-sm"${_scopeId}>${ssrInterpolate(__props.label)}</span>`);
						else ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					} else return [loading.value ? (openBlock(), createBlock(Icon_default, {
						key: 0,
						name: "Loader2",
						class: "animate-spin"
					})) : __props.label ? (openBlock(), createBlock("span", {
						key: 1,
						class: "text-sm"
					}, toDisplayString(__props.label), 1)) : renderSlot(_ctx.$slots, "default", {}, void 0, void 0, 2)];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/Button.vue
var _sfc_setup = Button_vue_vue_type_script_setup_true_lang_default.setup;
Button_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/Button.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Button_default = Button_vue_vue_type_script_setup_true_lang_default;
export { Button_default as t };
