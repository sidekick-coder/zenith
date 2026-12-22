import { ssrRenderSlot, ssrRenderVNode } from "vue/server-renderer";
import { createVNode, defineComponent, mergeProps, renderSlot, resolveDynamicComponent, useSSRContext, withCtx } from "vue";
// src/client/components/PageTitle.vue?vue&type=script&setup=true&lang.ts
var PageTitle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PageTitle",
	__ssrInlineRender: true,
	props: { tag: {
		type: String,
		default: "h1"
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderVNode(_push, createVNode(resolveDynamicComponent(__props.tag), mergeProps({ class: "text-2xl font-bold" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}), _parent);
		};
	}
});
// src/client/components/PageTitle.vue
var _sfc_setup$1 = PageTitle_vue_vue_type_script_setup_true_lang_default.setup;
PageTitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/PageTitle.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var PageTitle_default = PageTitle_vue_vue_type_script_setup_true_lang_default;
// src/client/components/PageSubtitle.vue?vue&type=script&setup=true&lang.ts
var PageSubtitle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PageSubtitle",
	__ssrInlineRender: true,
	props: { tag: {
		type: String,
		default: "h2"
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderVNode(_push, createVNode(resolveDynamicComponent(__props.tag), mergeProps({ class: "text-muted-foreground text-base" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}), _parent);
		};
	}
});
// src/client/components/PageSubtitle.vue
var _sfc_setup = PageSubtitle_vue_vue_type_script_setup_true_lang_default.setup;
PageSubtitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/PageSubtitle.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PageSubtitle_default = PageSubtitle_vue_vue_type_script_setup_true_lang_default;
export { PageTitle_default as n, PageSubtitle_default as t };
