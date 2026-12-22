import { createTextVNode, createVNode, defineComponent, mergeProps, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, TextField } from "@sidekick-coder/zenith-kit/components";
// src/client/components/PluginAbout.vue?vue&type=script&setup=true&lang.ts
var PluginAbout_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "PluginAbout",
	__ssrInlineRender: true,
	props: { plugin: {
		type: Object,
		required: true
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}>`);
			_push(ssrRenderComponent(unref(Card), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardTitle), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Details"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Details")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Plugin general information"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Plugin general information")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(CardTitle), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Details")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Plugin general information")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardContent), { class: "space-y-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(TextField), {
										label: _ctx.$t("ID"),
										"model-value": __props.plugin.id,
										readonly: true
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(unref(TextField), {
										label: _ctx.$t("Name"),
										"model-value": __props.plugin.name,
										readonly: true
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(unref(TextField), {
										label: _ctx.$t("Version"),
										"model-value": __props.plugin.version || "-",
										readonly: true
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(unref(TextField), {
										label: _ctx.$t("Directory"),
										"model-value": __props.plugin.directory,
										readonly: true
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(unref(TextField), {
										label: _ctx.$t("Status"),
										"model-value": __props.plugin.enabled ? _ctx.$t("Enabled") : _ctx.$t("Disabled"),
										readonly: true
									}, null, _parent, _scopeId));
								} else return [
									createVNode(unref(TextField), {
										label: _ctx.$t("ID"),
										"model-value": __props.plugin.id,
										readonly: true
									}, null, 8, ["label", "model-value"]),
									createVNode(unref(TextField), {
										label: _ctx.$t("Name"),
										"model-value": __props.plugin.name,
										readonly: true
									}, null, 8, ["label", "model-value"]),
									createVNode(unref(TextField), {
										label: _ctx.$t("Version"),
										"model-value": __props.plugin.version || "-",
										readonly: true
									}, null, 8, ["label", "model-value"]),
									createVNode(unref(TextField), {
										label: _ctx.$t("Directory"),
										"model-value": __props.plugin.directory,
										readonly: true
									}, null, 8, ["label", "model-value"]),
									createVNode(unref(TextField), {
										label: _ctx.$t("Status"),
										"model-value": __props.plugin.enabled ? _ctx.$t("Enabled") : _ctx.$t("Disabled"),
										readonly: true
									}, null, 8, ["label", "model-value"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader), null, {
						default: withCtx(() => [createVNode(unref(CardTitle), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Details")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Plugin general information")), 1)]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(CardContent), { class: "space-y-4" }, {
						default: withCtx(() => [
							createVNode(unref(TextField), {
								label: _ctx.$t("ID"),
								"model-value": __props.plugin.id,
								readonly: true
							}, null, 8, ["label", "model-value"]),
							createVNode(unref(TextField), {
								label: _ctx.$t("Name"),
								"model-value": __props.plugin.name,
								readonly: true
							}, null, 8, ["label", "model-value"]),
							createVNode(unref(TextField), {
								label: _ctx.$t("Version"),
								"model-value": __props.plugin.version || "-",
								readonly: true
							}, null, 8, ["label", "model-value"]),
							createVNode(unref(TextField), {
								label: _ctx.$t("Directory"),
								"model-value": __props.plugin.directory,
								readonly: true
							}, null, 8, ["label", "model-value"]),
							createVNode(unref(TextField), {
								label: _ctx.$t("Status"),
								"model-value": __props.plugin.enabled ? _ctx.$t("Enabled") : _ctx.$t("Disabled"),
								readonly: true
							}, null, 8, ["label", "model-value"])
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
// src/client/components/PluginAbout.vue
var _sfc_setup = PluginAbout_vue_vue_type_script_setup_true_lang_default.setup;
PluginAbout_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/PluginAbout.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PluginAbout_default = PluginAbout_vue_vue_type_script_setup_true_lang_default;
export { PluginAbout_default as default };
