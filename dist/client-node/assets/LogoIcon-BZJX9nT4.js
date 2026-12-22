import { defineComponent, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs } from "vue/server-renderer";
// src/client/components/LogoIcon.vue?vue&type=script&setup=true&lang.ts
var LogoIcon_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "LogoIcon",
	__ssrInlineRender: true,
	props: { className: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 40 42",
				class: __props.className
			}, _ctx.$attrs, _attrs), "svg")}><path d="M8 9
                                  L31 9
                                  L8 33
                                  L31 33" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg>`);
		};
	}
});
// src/client/components/LogoIcon.vue
var _sfc_setup = LogoIcon_vue_vue_type_script_setup_true_lang_default.setup;
LogoIcon_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/LogoIcon.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var LogoIcon_default = LogoIcon_vue_vue_type_script_setup_true_lang_default;
export { LogoIcon_default as t };
