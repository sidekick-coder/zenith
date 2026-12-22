import { createTextVNode, createVNode, defineComponent, mergeProps, ref, toDisplayString, unref, useModel, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { toast, waitForServer } from "@sidekick-coder/zenith-kit/client";
import { DialogForm } from "@sidekick-coder/zenith-kit/components";
import { t as $fetch$1 } from "./fetcher-yZEzJCFd.js";
import "./card-BCfAjX3T.js";
import { n as Card_default } from "./CardFooter-BBIznYv2.js";
import { t as CardContent_default } from "./CardContent-DTyBQP2Q.js";
import { n as CardHeader_default, r as CardDescription_default, t as CardTitle_default } from "./CardTitle-DG7fwWSZ.js";
import { t as AlertButton_default } from "./AlertButton-BBgG7k8e.js";
import { t as Button_default } from "./Button-DhQ05xuy.js";
// src/client/components/PluginAdvanced.vue?vue&type=script&setup=true&lang.ts
var PluginAdvanced_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "PluginAdvanced",
	__ssrInlineRender: true,
	props: {
		"plugin": {
			type: Object,
			required: true
		},
		"pluginModifiers": {}
	},
	emits: ["update:plugin"],
	setup(__props) {
		const plugin = useModel(__props, "plugin");
		const isInstalling = ref(false);
		const isBuilding = ref(false);
		async function install() {
			if (isInstalling.value) return;
			isInstalling.value = true;
			const [error] = await $fetch$1.try(`/api/plugins/${plugin.value.id}/npm-install`, { method: "POST" });
			if (error) {
				isInstalling.value = false;
				return;
			}
			setTimeout(() => {
				isInstalling.value = false;
				toast.success($t("Dependencies installed"));
			}, 500);
		}
		async function uninstall(data) {
			const [error] = await $fetch$1.try(`/api/plugins/${plugin.value.id}/uninstall`, {
				method: "DELETE",
				data
			});
			if (error) return;
			await new Promise((resolve) => setTimeout(resolve, 500));
			waitForServer({ redirectTo: "/admin/plugins" });
		}
		async function build() {
			if (isBuilding.value) return;
			isBuilding.value = true;
			const [error] = await $fetch$1.try(`/api/plugins/${plugin.value.id}/npm-build`, { method: "POST" });
			if (error) {
				isBuilding.value = false;
				return;
			}
			setTimeout(() => {
				isBuilding.value = false;
				toast.success($t("Builded successfully"));
			}, 500);
		}
		async function developmentMode() {
			const [error] = await $fetch$1.try(`/api/plugins/${plugin.value.id}/configure`, {
				method: "POST",
				data: { development_mode: !plugin.value.developmentMode }
			});
			if (error) return;
			plugin.value.developmentMode = !plugin.value.developmentMode;
			setTimeout(() => {
				toast.success($t("Development mode updated"));
			}, 500);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}>`);
			_push(ssrRenderComponent(unref(Card_default), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardTitle_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Development mode"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Development mode")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("load plugin in development mode. This is used for plugin development"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("load plugin in development mode. This is used for plugin development")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(CardTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Development mode")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("load plugin in development mode. This is used for plugin development")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardContent_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(AlertButton_default, {
										disabled: isInstalling.value,
										loading: isInstalling.value,
										title: plugin.value.developmentMode ? _ctx.$t("Disable") : _ctx.$t("Enable"),
										description: _ctx.$t("This may take some time. Are you sure you want to proceed?"),
										variant: plugin.value.developmentMode ? "destructive" : "default",
										onConfirm: developmentMode
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(plugin.value.developmentMode ? _ctx.$t("Disable") : _ctx.$t("Enable"))}`);
											else return [createTextVNode(toDisplayString(plugin.value.developmentMode ? _ctx.$t("Disable") : _ctx.$t("Enable")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(AlertButton_default, {
									disabled: isInstalling.value,
									loading: isInstalling.value,
									title: plugin.value.developmentMode ? _ctx.$t("Disable") : _ctx.$t("Enable"),
									description: _ctx.$t("This may take some time. Are you sure you want to proceed?"),
									variant: plugin.value.developmentMode ? "destructive" : "default",
									onConfirm: developmentMode
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(plugin.value.developmentMode ? _ctx.$t("Disable") : _ctx.$t("Enable")), 1)]),
									_: 1
								}, 8, [
									"disabled",
									"loading",
									"title",
									"description",
									"variant"
								])])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader_default), null, {
						default: withCtx(() => [createVNode(unref(CardTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Development mode")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("load plugin in development mode. This is used for plugin development")), 1)]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(CardContent_default), null, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(AlertButton_default, {
							disabled: isInstalling.value,
							loading: isInstalling.value,
							title: plugin.value.developmentMode ? _ctx.$t("Disable") : _ctx.$t("Enable"),
							description: _ctx.$t("This may take some time. Are you sure you want to proceed?"),
							variant: plugin.value.developmentMode ? "destructive" : "default",
							onConfirm: developmentMode
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(plugin.value.developmentMode ? _ctx.$t("Disable") : _ctx.$t("Enable")), 1)]),
							_: 1
						}, 8, [
							"disabled",
							"loading",
							"title",
							"description",
							"variant"
						])])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Card_default), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardTitle_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Dependencies"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Dependencies")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Install/update the module dependencies"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Install/update the module dependencies")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(CardTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Dependencies")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Install/update the module dependencies")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardContent_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(AlertButton_default, {
									disabled: isInstalling.value,
									loading: isInstalling.value,
									title: _ctx.$t("Install"),
									description: _ctx.$t("This may take some time. Are you sure you want to proceed?"),
									onConfirm: install
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(_ctx.$t("Install"))}`);
										else return [createTextVNode(toDisplayString(_ctx.$t("Install")), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(AlertButton_default, {
									disabled: isInstalling.value,
									loading: isInstalling.value,
									title: _ctx.$t("Install"),
									description: _ctx.$t("This may take some time. Are you sure you want to proceed?"),
									onConfirm: install
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Install")), 1)]),
									_: 1
								}, 8, [
									"disabled",
									"loading",
									"title",
									"description"
								])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader_default), null, {
						default: withCtx(() => [createVNode(unref(CardTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Dependencies")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Install/update the module dependencies")), 1)]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(CardContent_default), null, {
						default: withCtx(() => [createVNode(AlertButton_default, {
							disabled: isInstalling.value,
							loading: isInstalling.value,
							title: _ctx.$t("Install"),
							description: _ctx.$t("This may take some time. Are you sure you want to proceed?"),
							onConfirm: install
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Install")), 1)]),
							_: 1
						}, 8, [
							"disabled",
							"loading",
							"title",
							"description"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Card_default), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardTitle_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Update"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Update")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Update plugin"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Update plugin")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(CardTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update plugin")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardContent_default), { class: "flex gap-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(Button_default, {
										disabled: isBuilding.value,
										loading: isBuilding.value,
										to: `/admin/plugins/${plugin.value.id}/update-git`
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` GIT `);
											else return [createTextVNode(" GIT ")];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(Button_default, {
										disabled: isBuilding.value,
										loading: isBuilding.value,
										to: `/admin/plugins/${plugin.value.id}/update-bundle`
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(` Bundle `);
											else return [createTextVNode(" Bundle ")];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(Button_default, {
									disabled: isBuilding.value,
									loading: isBuilding.value,
									to: `/admin/plugins/${plugin.value.id}/update-git`
								}, {
									default: withCtx(() => [createTextVNode(" GIT ")]),
									_: 1
								}, 8, [
									"disabled",
									"loading",
									"to"
								]), createVNode(Button_default, {
									disabled: isBuilding.value,
									loading: isBuilding.value,
									to: `/admin/plugins/${plugin.value.id}/update-bundle`
								}, {
									default: withCtx(() => [createTextVNode(" Bundle ")]),
									_: 1
								}, 8, [
									"disabled",
									"loading",
									"to"
								])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader_default), null, {
						default: withCtx(() => [createVNode(unref(CardTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Update plugin")), 1)]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(CardContent_default), { class: "flex gap-4" }, {
						default: withCtx(() => [createVNode(Button_default, {
							disabled: isBuilding.value,
							loading: isBuilding.value,
							to: `/admin/plugins/${plugin.value.id}/update-git`
						}, {
							default: withCtx(() => [createTextVNode(" GIT ")]),
							_: 1
						}, 8, [
							"disabled",
							"loading",
							"to"
						]), createVNode(Button_default, {
							disabled: isBuilding.value,
							loading: isBuilding.value,
							to: `/admin/plugins/${plugin.value.id}/update-bundle`
						}, {
							default: withCtx(() => [createTextVNode(" Bundle ")]),
							_: 1
						}, 8, [
							"disabled",
							"loading",
							"to"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Card_default), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardTitle_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Build"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Build")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Build the plugin. This is an expensive operation that may take several minutes."))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Build the plugin. This is an expensive operation that may take several minutes.")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(CardTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Build")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Build the plugin. This is an expensive operation that may take several minutes.")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardContent_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(AlertButton_default, {
									variant: "destructive",
									disabled: isBuilding.value,
									title: _ctx.$t("Build"),
									description: _ctx.$t("This may take some time. Are you sure you want to proceed?"),
									loading: isBuilding.value,
									onConfirm: build
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(_ctx.$t("Build"))}`);
										else return [createTextVNode(toDisplayString(_ctx.$t("Build")), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(AlertButton_default, {
									variant: "destructive",
									disabled: isBuilding.value,
									title: _ctx.$t("Build"),
									description: _ctx.$t("This may take some time. Are you sure you want to proceed?"),
									loading: isBuilding.value,
									onConfirm: build
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Build")), 1)]),
									_: 1
								}, 8, [
									"disabled",
									"title",
									"description",
									"loading"
								])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader_default), null, {
						default: withCtx(() => [createVNode(unref(CardTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Build")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Build the plugin. This is an expensive operation that may take several minutes.")), 1)]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(CardContent_default), null, {
						default: withCtx(() => [createVNode(AlertButton_default, {
							variant: "destructive",
							disabled: isBuilding.value,
							title: _ctx.$t("Build"),
							description: _ctx.$t("This may take some time. Are you sure you want to proceed?"),
							loading: isBuilding.value,
							onConfirm: build
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Build")), 1)]),
							_: 1
						}, 8, [
							"disabled",
							"title",
							"description",
							"loading"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (!plugin.value.enabled) _push(ssrRenderComponent(unref(Card_default), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardTitle_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Uninstall"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Uninstall")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Permanently remove this module and optionally rollback its migrations."))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Permanently remove this module and optionally rollback its migrations.")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(CardTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Uninstall")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Permanently remove this module and optionally rollback its migrations.")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardContent_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(DialogForm), {
									title: _ctx.$t("Uninstall"),
									description: _ctx.$t(`Are you sure you want to uninstall \":0\"?`, [plugin.value.name]),
									"submit-text": _ctx.$t("Confirm"),
									handle: (data) => uninstall(data),
									fields: {}
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(Button_default, { variant: "destructive" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(_ctx.$t("Uninstall"))}`);
												else return [createTextVNode(toDisplayString(_ctx.$t("Uninstall")), 1)];
											}),
											_: 1
										}, _parent, _scopeId));
										else return [createVNode(Button_default, { variant: "destructive" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Uninstall")), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(DialogForm), {
									title: _ctx.$t("Uninstall"),
									description: _ctx.$t(`Are you sure you want to uninstall \":0\"?`, [plugin.value.name]),
									"submit-text": _ctx.$t("Confirm"),
									handle: (data) => uninstall(data),
									fields: {}
								}, {
									default: withCtx(() => [createVNode(Button_default, { variant: "destructive" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Uninstall")), 1)]),
										_: 1
									})]),
									_: 1
								}, 8, [
									"title",
									"description",
									"submit-text",
									"handle"
								])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader_default), null, {
						default: withCtx(() => [createVNode(unref(CardTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Uninstall")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Permanently remove this module and optionally rollback its migrations.")), 1)]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(CardContent_default), null, {
						default: withCtx(() => [createVNode(unref(DialogForm), {
							title: _ctx.$t("Uninstall"),
							description: _ctx.$t(`Are you sure you want to uninstall \":0\"?`, [plugin.value.name]),
							"submit-text": _ctx.$t("Confirm"),
							handle: (data) => uninstall(data),
							fields: {}
						}, {
							default: withCtx(() => [createVNode(Button_default, { variant: "destructive" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Uninstall")), 1)]),
								_: 1
							})]),
							_: 1
						}, 8, [
							"title",
							"description",
							"submit-text",
							"handle"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// src/client/components/PluginAdvanced.vue
var _sfc_setup = PluginAdvanced_vue_vue_type_script_setup_true_lang_default.setup;
PluginAdvanced_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/PluginAdvanced.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PluginAdvanced_default = PluginAdvanced_vue_vue_type_script_setup_true_lang_default;
export { PluginAdvanced_default as default };
