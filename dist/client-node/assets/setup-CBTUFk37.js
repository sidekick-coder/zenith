import { createTextVNode, createVNode, defineComponent, mergeProps, toDisplayString, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { t as Button_default } from "./Button-DhQ05xuy.js";
import { t as LogoIcon_default } from "./LogoIcon-BZJX9nT4.js";
import { n as Card_default, t as CardFooter_default } from "./CardFooter-BBIznYv2.js";
import { n as CardHeader_default, r as CardDescription_default, t as CardTitle_default } from "./CardTitle-DG7fwWSZ.js";
// src/client/pages/setup/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "h-dvh w-dvw flex items-center justify-center" }, _attrs))}>`);
			_push(ssrRenderComponent(Card_default, { class: "w-full max-w-md" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardHeader_default, { class: "text-center" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex aspect-square size-20 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground mx-auto mb-5"${_scopeId}>`);
									_push(ssrRenderComponent(LogoIcon_default, { class: "size-10 fill-current text-white dark:text-black" }, null, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(CardTitle_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Setup"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Setup")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(CardDescription_default, null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Let's get started with the setup process."))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Let's get started with the setup process.")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "flex aspect-square size-20 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground mx-auto mb-5" }, [createVNode(LogoIcon_default, { class: "size-10 fill-current text-white dark:text-black" })]),
									createVNode(CardTitle_default, null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Setup")), 1)]),
										_: 1
									}),
									createVNode(CardDescription_default, null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Let's get started with the setup process.")), 1)]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardFooter_default, { class: "flex justify-center" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Button_default, { to: "/setup/database" }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(_ctx.$t("Start"))}`);
										else return [createTextVNode(toDisplayString(_ctx.$t("Start")), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Button_default, { to: "/setup/database" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Start")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardHeader_default, { class: "text-center" }, {
						default: withCtx(() => [
							createVNode("div", { class: "flex aspect-square size-20 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground mx-auto mb-5" }, [createVNode(LogoIcon_default, { class: "size-10 fill-current text-white dark:text-black" })]),
							createVNode(CardTitle_default, null, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Setup")), 1)]),
								_: 1
							}),
							createVNode(CardDescription_default, null, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Let's get started with the setup process.")), 1)]),
								_: 1
							})
						]),
						_: 1
					}), createVNode(CardFooter_default, { class: "flex justify-center" }, {
						default: withCtx(() => [createVNode(Button_default, { to: "/setup/database" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Start")), 1)]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
// src/client/pages/setup/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/setup/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var setup_default = index_vue_vue_type_script_setup_true_lang_default;
export { setup_default as default };
