import { defineComponent, useSSRContext } from "vue";
import { ssrRenderSlot } from "vue/server-renderer";
import { defineLink } from "@sidekick-coder/zenith-kit/client";
import { i as styles_default } from "../entry-node.js";
// src/client/layouts/DefaultLayout.vue?vue&type=script&setup=true&lang.ts
var DefaultLayout_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "DefaultLayout",
	__ssrInlineRender: true,
	setup(__props) {
		defineLink({
			id: "zenith-styles",
			rel: "stylesheet",
			href: styles_default
		});
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
		};
	}
});
// src/client/layouts/DefaultLayout.vue
var _sfc_setup = DefaultLayout_vue_vue_type_script_setup_true_lang_default.setup;
DefaultLayout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/layouts/DefaultLayout.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var DefaultLayout_default = DefaultLayout_vue_vue_type_script_setup_true_lang_default;
export { DefaultLayout_default as default };
