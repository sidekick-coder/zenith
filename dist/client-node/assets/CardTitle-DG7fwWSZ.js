import { t as cn } from "./utils-BtFfXn2s.js";
import { ssrRenderAttrs, ssrRenderSlot } from "vue/server-renderer";
import { defineComponent, mergeProps, unref, useSSRContext } from "vue";
// src/client/components/ui/card/CardDescription.vue?vue&type=script&setup=true&lang.ts
var CardDescription_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CardDescription",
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
			_push(`<p${ssrRenderAttrs(mergeProps({
				"data-slot": "card-description",
				class: unref(cn)("text-muted-foreground text-sm", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</p>`);
		};
	}
});
// src/client/components/ui/card/CardDescription.vue
var _sfc_setup$2 = CardDescription_vue_vue_type_script_setup_true_lang_default.setup;
CardDescription_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/card/CardDescription.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var CardDescription_default = CardDescription_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/card/CardHeader.vue?vue&type=script&setup=true&lang.ts
var CardHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CardHeader",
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
				"data-slot": "card-header",
				class: unref(cn)("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
// src/client/components/ui/card/CardHeader.vue
var _sfc_setup$1 = CardHeader_vue_vue_type_script_setup_true_lang_default.setup;
CardHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/card/CardHeader.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var CardHeader_default = CardHeader_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/card/CardTitle.vue?vue&type=script&setup=true&lang.ts
var CardTitle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CardTitle",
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
			_push(`<h3${ssrRenderAttrs(mergeProps({
				"data-slot": "card-title",
				class: unref(cn)("leading-none font-semibold", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</h3>`);
		};
	}
});
// src/client/components/ui/card/CardTitle.vue
var _sfc_setup = CardTitle_vue_vue_type_script_setup_true_lang_default.setup;
CardTitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/card/CardTitle.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CardTitle_default = CardTitle_vue_vue_type_script_setup_true_lang_default;
export { CardHeader_default as n, CardDescription_default as r, CardTitle_default as t };
