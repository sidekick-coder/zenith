import { Icon } from "@sidekick-coder/zenith-kit/components";
import { useSSRContext } from "vue";
// src/client/components/Icon.vue?vue&type=script&lang.ts
/** @deprecated Use ZIcon instead */
var Icon_vue_vue_type_script_lang_default = Icon;
// src/client/components/Icon.vue
var _sfc_setup = Icon_vue_vue_type_script_lang_default.setup;
Icon_vue_vue_type_script_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/Icon.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Icon_default = Icon_vue_vue_type_script_lang_default;
export { Icon_default as t };
