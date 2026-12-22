import "./CardFooter-BBIznYv2.js";
import { defineComponent, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderSlot } from "vue/server-renderer";
import { t as cn } from "./utils-BtFfXn2s.js";
import "./CardContent-DTyBQP2Q.js";
import "./CardTitle-DG7fwWSZ.js";
// src/client/components/ui/card/CardAction.vue?vue&type=script&setup=true&lang.ts
var CardAction_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CardAction",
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
				"data-slot": "card-action",
				class: unref(cn)("col-start-2 row-span-2 row-start-1 self-start justify-self-end", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
// src/client/components/ui/card/CardAction.vue
var _sfc_setup = CardAction_vue_vue_type_script_setup_true_lang_default.setup;
CardAction_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/card/CardAction.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {};
