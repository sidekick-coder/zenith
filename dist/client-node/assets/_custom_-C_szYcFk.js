import { computed, createTextVNode, defineComponent, mergeProps, toDisplayString, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { useRoute } from "vue-router";
import { t as Button_default } from "./Button-DhQ05xuy.js";
import { t as Icon_default } from "./Icon-DEGhzaKD.js";
// src/client/pages/errors/[custom].vue?vue&type=script&setup=true&lang.ts
var _custom__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[custom]",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const message = computed(() => {
			const msg = route.query.message;
			return Array.isArray(msg) ? msg[0] : msg || "No message provided";
		});
		const title = computed(() => {
			const t = route.query.title;
			return Array.isArray(t) ? t[0] : t || "Message";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex items-center justify-center h-screen text-2xl font-bold text-gray-500" }, _attrs))}><div class="flex flex-col items-center gap-4">`);
			_push(ssrRenderComponent(Icon_default, {
				name: "ShieldAlert",
				class: "size-20"
			}, null, _parent));
			_push(`<div>${ssrInterpolate(title.value)}</div><div>${ssrInterpolate(message.value)}</div>`);
			_push(ssrRenderComponent(Button_default, {
				variant: "outline",
				size: "lg",
				to: "/"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Go to Home"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Go to Home")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
// src/client/pages/errors/[custom].vue
var _sfc_setup = _custom__vue_vue_type_script_setup_true_lang_default.setup;
_custom__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/errors/[custom].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _custom__default = _custom__vue_vue_type_script_setup_true_lang_default;
export { _custom__default as default };
