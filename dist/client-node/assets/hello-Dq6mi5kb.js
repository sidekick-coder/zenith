import { createCommentVNode, defineComponent, mergeProps, unref, useSSRContext, withCtx } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { ZComponent } from "@sidekick-coder/zenith-kit/components";
import { t as Logo_default } from "./Logo-C7V2_2Gz.js";
// src/client/pages/hello.vue?vue&type=script&setup=true&lang.ts
var hello_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "hello",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "dark min-h-screen bg-background flex items-center justify-center overflow-hidden relative" }, _attrs))} data-v-e8ce22e5><!-- Parallax Stars Background --><div class="absolute inset-0 overflow-hidden pointer-events-none" data-v-e8ce22e5><div class="stars-layer-1" data-v-e8ce22e5></div><div class="stars-layer-2" data-v-e8ce22e5></div><div class="stars-layer-3" data-v-e8ce22e5></div></div><div class="max-w-2xl w-full mx-auto text-center space-y-8 px-4 relative z-10" data-v-e8ce22e5><!-- Header with fade-in animation --><div class="space-y-6 animate-in fade-in slide-in-from-top-4 duration-700" data-v-e8ce22e5><!-- Icon decoration --><div class="flex justify-center" data-v-e8ce22e5>`);
			_push(ssrRenderComponent(Logo_default, {
				class: "size-10",
				"class-icon": "size-6"
			}, null, _parent));
			_push(`</div><div class="inline-block" data-v-e8ce22e5><h1 class="text-6xl md:text-7xl font-bold text-foreground bg-clip-text text-transparent bg-gradient-to-r from-foreground via-primary to-foreground animate-in fade-in zoom-in duration-500" data-v-e8ce22e5> Zenith </h1><div class="h-1 w-0 bg-gradient-to-r from-primary via-accent to-primary rounded-full animate-[expand_1s_ease-out_0.5s_forwards]" data-v-e8ce22e5></div></div><p class="text-xl text-muted-foreground animate-in fade-in slide-in-from-top-2 duration-700 delay-300 max-w-lg mx-auto" data-v-e8ce22e5> Welcome to Zenith, the ultimate engine to build apps </p></div><!-- Decorative dots --><div class="flex justify-center gap-2 animate-in fade-in zoom-in duration-500 delay-500" data-v-e8ce22e5><div class="w-3 h-3 rounded-full bg-primary animate-bounce" data-v-e8ce22e5></div><div class="w-3 h-3 rounded-full bg-primary animate-bounce" style="animation-delay:0.1s;" data-v-e8ce22e5></div><div class="w-3 h-3 rounded-full bg-primary animate-bounce" style="animation-delay:0.2s;" data-v-e8ce22e5></div></div><!-- Call-to-action buttons --><div class="flex justify-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-700 delay-500" data-v-e8ce22e5>`);
			_push(ssrRenderComponent(unref(ZComponent), { area: "hello.buttons" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<!-- <template #fallback> --><!--     <z-btn --><!--         to="/admin" --><!--     > --><!--         Get Started --><!--     </z-btn> --><!-- </template> -->`);
					else return [
						createCommentVNode(" <template #fallback> "),
						createCommentVNode("     <z-btn "),
						createCommentVNode("         to=\"/admin\" "),
						createCommentVNode("     > "),
						createCommentVNode("         Get Started "),
						createCommentVNode("     </z-btn> "),
						createCommentVNode(" </template> ")
					];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div>`);
		};
	}
});
// \0plugin-vue:export-helper
var _plugin_vue_export_helper_default = (sfc, props) => {
	const target = sfc.__vccOpts || sfc;
	for (const [key, val] of props) target[key] = val;
	return target;
};
// src/client/pages/hello.vue
var _sfc_setup = hello_vue_vue_type_script_setup_true_lang_default.setup;
hello_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/hello.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var hello_default = /*#__PURE__*/ _plugin_vue_export_helper_default(hello_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e8ce22e5"]]);
export { hello_default as default };
