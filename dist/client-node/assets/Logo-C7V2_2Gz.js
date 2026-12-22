import { defineComponent, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { cn, config } from "@sidekick-coder/zenith-kit/client";
import { t as LogoIcon_default } from "./LogoIcon-BZJX9nT4.js";
// src/client/facades/config.facade.ts
/** @deprecated use @sidekick-coder/zenith-kit/client instead */
var config_facade_default = config;
// src/client/components/Logo.vue?vue&type=script&setup=true&lang.ts
var Logo_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Logo",
	__ssrInlineRender: true,
	props: {
		class: {
			type: String,
			default: ""
		},
		classIcon: {
			type: String,
			default: ""
		}
	},
	setup(__props) {
		const logoFileId = config_facade_default.get("branding.logoFileId", null);
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			if (unref(logoFileId)) _push(`<img${ssrRenderAttrs(mergeProps({
				src: `/api/files/${unref(logoFileId)}/stream`,
				alt: "Logo",
				class: unref(cn)("size-8 rounded-md", props.class)
			}, _attrs))}>`);
			else {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: ["", unref(cn)("flex shrink-0 aspect-square size-8 items-center justify-center rounded-md bg-primary text-primary-foreground", props.class)] }, _attrs))}>`);
				_push(ssrRenderComponent(LogoIcon_default, { class: unref(cn)("size-5", props.classIcon) }, null, _parent));
				_push(`</div>`);
			}
		};
	}
});
// src/client/components/Logo.vue
var _sfc_setup = Logo_vue_vue_type_script_setup_true_lang_default.setup;
Logo_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/Logo.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Logo_default = Logo_vue_vue_type_script_setup_true_lang_default;
export { Logo_default as t };
