import { createTextVNode, createVNode, defineComponent, mergeProps, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle, ZButton } from "@sidekick-coder/zenith-kit/components";
import { useRoute } from "vue-router";
import { n as PageTitle_default, t as PageSubtitle_default } from "./PageSubtitle-B7mto3nU.js";
// src/client/pages/admin/plugins/[pluginId]/update.vue?vue&type=script&setup=true&lang.ts
var update_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "update",
	__ssrInlineRender: true,
	setup(__props) {
		const pluginId = useRoute().params.pluginId;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-4 py-2" }, _attrs))}><div class="flex-1">`);
			_push(ssrRenderComponent(PageTitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Update plugin"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Update plugin")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(PageSubtitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Update plugin"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Update plugin")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="flex flex-col gap-4">`);
			_push(ssrRenderComponent(unref(Card), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardTitle), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Remote repository"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Remote repository")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Update plugin from git remote repository"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Update plugin from git remote repository")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(CardTitle), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Remote repository")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update plugin from git remote repository")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardFooter), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(ZButton), {
									type: "submit",
									to: `/admin/plugins/${unref(pluginId)}/update-git`
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(_ctx.$t("Update"))}`);
										else return [createTextVNode(toDisplayString(_ctx.$t("Update")), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(ZButton), {
									type: "submit",
									to: `/admin/plugins/${unref(pluginId)}/update-git`
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update")), 1)]),
									_: 1
								}, 8, ["to"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader), null, {
						default: withCtx(() => [createVNode(unref(CardTitle), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Remote repository")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update plugin from git remote repository")), 1)]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(CardFooter), null, {
						default: withCtx(() => [createVNode(unref(ZButton), {
							type: "submit",
							to: `/admin/plugins/${unref(pluginId)}/update-git`
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update")), 1)]),
							_: 1
						}, 8, ["to"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Card), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardTitle), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Bundle"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Bundle")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Update plugin from bundle file"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Update plugin from bundle file")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(CardTitle), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Bundle")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update plugin from bundle file")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardFooter), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(ZButton), {
									type: "submit",
									to: `/admin/plugins/${unref(pluginId)}/update-bundle`
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(_ctx.$t("Update"))}`);
										else return [createTextVNode(toDisplayString(_ctx.$t("Update")), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(ZButton), {
									type: "submit",
									to: `/admin/plugins/${unref(pluginId)}/update-bundle`
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update")), 1)]),
									_: 1
								}, 8, ["to"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader), null, {
						default: withCtx(() => [createVNode(unref(CardTitle), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Bundle")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update plugin from bundle file")), 1)]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(CardFooter), null, {
						default: withCtx(() => [createVNode(unref(ZButton), {
							type: "submit",
							to: `/admin/plugins/${unref(pluginId)}/update-bundle`
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update")), 1)]),
							_: 1
						}, 8, ["to"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></form>`);
		};
	}
});
// src/client/pages/admin/plugins/[pluginId]/update.vue
var _sfc_setup = update_vue_vue_type_script_setup_true_lang_default.setup;
update_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/plugins/[pluginId]/update.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var update_default = update_vue_vue_type_script_setup_true_lang_default;
export { update_default as default };
