import { Fragment, createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, mergeProps, onMounted, openBlock, ref, renderList, renderSlot, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderSlot } from "vue/server-renderer";
import { toast } from "vue-sonner";
import { fetcher, useForm } from "@sidekick-coder/zenith-kit/client";
import { FormImageUploader } from "@sidekick-coder/zenith-kit/components";
import { t as Icon_default } from "./Icon-DEGhzaKD.js";
import { a as FormDescription_default, i as FormItem_default, n as FormMessage_default, o as FormControl_default, r as FormLabel_default, t as FormField$1 } from "./form-BkZWHzmZ.js";
import "./input-DLDSGtZ-.js";
import { n as Button_default } from "./button-CH1TwiDn.js";
import { i as DropdownMenu_default, n as DropdownMenuItem_default, r as DropdownMenuContent_default, t as DropdownMenuTrigger_default } from "./dropdown-menu--bIx12hm.js";
import { t as Button_default$1 } from "./Button-DhQ05xuy.js";
import { t as Input_default } from "./Input-CkjtkBjA.js";
import { n as Card_default, t as CardFooter_default } from "./CardFooter-BBIznYv2.js";
import { t as CardContent_default } from "./CardContent-DTyBQP2Q.js";
import { t as validator_service_default } from "./validator.service-B0ZQ_pmY.js";
import { n as PageTitle_default, t as PageSubtitle_default } from "./PageSubtitle-B7mto3nU.js";
// src/client/components/FormTextField.vue?vue&type=script&setup=true&lang.ts
var FormTextField_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FormTextField",
	__ssrInlineRender: true,
	props: {
		name: {
			type: String,
			required: true
		},
		type: {
			type: String,
			default: "text"
		},
		step: {
			type: [String, Number],
			default: null
		},
		label: {
			type: String,
			required: true
		},
		hint: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: null
		},
		disabled: {
			type: Boolean,
			default: false
		},
		readonly: {
			type: Boolean,
			default: false
		},
		autocomplete: {
			type: String,
			default: "off"
		},
		autofocus: {
			type: Boolean,
			default: false
		},
		presets: {
			type: Array,
			default: () => []
		}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(FormField$1), mergeProps({
				name: __props.name,
				"validate-on-blur": false
			}, _attrs), {
				default: withCtx(({ componentField }, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(FormItem_default), null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(FormLabel_default), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(__props.label)}`);
										else return [createTextVNode(toDisplayString(__props.label), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(ssrRenderComponent(unref(FormControl_default), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<div class="flex gap-2"${_scopeId}>`);
											_push(ssrRenderComponent(unref(Input_default), mergeProps({
												type: __props.type,
												placeholder: __props.placeholder,
												disabled: __props.disabled,
												autocomplete: __props.autocomplete,
												readonly: __props.readonly,
												autofocus: __props.autofocus,
												step: __props.step,
												class: "h-10 flex-1 read-only:bg-muted read-only:text-muted-foreground"
											}, componentField), null, _parent, _scopeId));
											if (__props.presets.length > 0) _push(ssrRenderComponent(unref(DropdownMenu_default), null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(unref(Button_default), {
																	variant: "outline",
																	size: "sm",
																	type: "button",
																	class: "h-10"
																}, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(Icon_default, {
																			name: "chevron-down",
																			class: "w-4 h-4"
																		}, null, _parent, _scopeId));
																		else return [createVNode(Icon_default, {
																			name: "chevron-down",
																			class: "w-4 h-4"
																		})];
																	}),
																	_: 2
																}, _parent, _scopeId));
																else return [createVNode(unref(Button_default), {
																	variant: "outline",
																	size: "sm",
																	type: "button",
																	class: "h-10"
																}, {
																	default: withCtx(() => [createVNode(Icon_default, {
																		name: "chevron-down",
																		class: "w-4 h-4"
																	})]),
																	_: 1
																})];
															}),
															_: 2
														}, _parent, _scopeId));
														_push(ssrRenderComponent(unref(DropdownMenuContent_default), { align: "end" }, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) {
																	_push(`<!--[-->`);
																	ssrRenderList(__props.presets, (preset) => {
																		_push(ssrRenderComponent(unref(DropdownMenuItem_default), {
																			key: preset.value,
																			onClick: ($event) => componentField.onChange(preset.value)
																		}, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`${ssrInterpolate(preset.label)}`);
																				else return [createTextVNode(toDisplayString(preset.label), 1)];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																	});
																	_push(`<!--]-->`);
																} else return [(openBlock(true), createBlock(Fragment, null, renderList(__props.presets, (preset) => {
																	return openBlock(), createBlock(unref(DropdownMenuItem_default), {
																		key: preset.value,
																		onClick: ($event) => componentField.onChange(preset.value)
																	}, {
																		default: withCtx(() => [createTextVNode(toDisplayString(preset.label), 1)]),
																		_: 2
																	}, 1032, ["onClick"]);
																}), 128))];
															}),
															_: 2
														}, _parent, _scopeId));
													} else return [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
														default: withCtx(() => [createVNode(unref(Button_default), {
															variant: "outline",
															size: "sm",
															type: "button",
															class: "h-10"
														}, {
															default: withCtx(() => [createVNode(Icon_default, {
																name: "chevron-down",
																class: "w-4 h-4"
															})]),
															_: 1
														})]),
														_: 1
													}), createVNode(unref(DropdownMenuContent_default), { align: "end" }, {
														default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(__props.presets, (preset) => {
															return openBlock(), createBlock(unref(DropdownMenuItem_default), {
																key: preset.value,
																onClick: ($event) => componentField.onChange(preset.value)
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(preset.label), 1)]),
																_: 2
															}, 1032, ["onClick"]);
														}), 128))]),
														_: 2
													}, 1024)];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											ssrRenderSlot(_ctx.$slots, "append", {}, null, _push, _parent, _scopeId);
											_push(`</div>`);
										} else return [createVNode("div", { class: "flex gap-2" }, [
											createVNode(unref(Input_default), mergeProps({
												type: __props.type,
												placeholder: __props.placeholder,
												disabled: __props.disabled,
												autocomplete: __props.autocomplete,
												readonly: __props.readonly,
												autofocus: __props.autofocus,
												step: __props.step,
												class: "h-10 flex-1 read-only:bg-muted read-only:text-muted-foreground"
											}, componentField), null, 16, [
												"type",
												"placeholder",
												"disabled",
												"autocomplete",
												"readonly",
												"autofocus",
												"step"
											]),
											__props.presets.length > 0 ? (openBlock(), createBlock(unref(DropdownMenu_default), { key: 0 }, {
												default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
													default: withCtx(() => [createVNode(unref(Button_default), {
														variant: "outline",
														size: "sm",
														type: "button",
														class: "h-10"
													}, {
														default: withCtx(() => [createVNode(Icon_default, {
															name: "chevron-down",
															class: "w-4 h-4"
														})]),
														_: 1
													})]),
													_: 1
												}), createVNode(unref(DropdownMenuContent_default), { align: "end" }, {
													default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(__props.presets, (preset) => {
														return openBlock(), createBlock(unref(DropdownMenuItem_default), {
															key: preset.value,
															onClick: ($event) => componentField.onChange(preset.value)
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(preset.label), 1)]),
															_: 2
														}, 1032, ["onClick"]);
													}), 128))]),
													_: 2
												}, 1024)]),
												_: 2
											}, 1024)) : createCommentVNode("v-if", true),
											renderSlot(_ctx.$slots, "append")
										])];
									}),
									_: 2
								}, _parent, _scopeId));
								if (__props.hint) _push(ssrRenderComponent(unref(FormDescription_default), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(__props.hint)}`);
										else return [createTextVNode(toDisplayString(__props.hint), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								else _push(`<!---->`);
								_push(ssrRenderComponent(unref(FormMessage_default), null, null, _parent, _scopeId));
							} else return [
								createVNode(unref(FormLabel_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.label), 1)]),
									_: 1
								}),
								createVNode(unref(FormControl_default), null, {
									default: withCtx(() => [createVNode("div", { class: "flex gap-2" }, [
										createVNode(unref(Input_default), mergeProps({
											type: __props.type,
											placeholder: __props.placeholder,
											disabled: __props.disabled,
											autocomplete: __props.autocomplete,
											readonly: __props.readonly,
											autofocus: __props.autofocus,
											step: __props.step,
											class: "h-10 flex-1 read-only:bg-muted read-only:text-muted-foreground"
										}, componentField), null, 16, [
											"type",
											"placeholder",
											"disabled",
											"autocomplete",
											"readonly",
											"autofocus",
											"step"
										]),
										__props.presets.length > 0 ? (openBlock(), createBlock(unref(DropdownMenu_default), { key: 0 }, {
											default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
												default: withCtx(() => [createVNode(unref(Button_default), {
													variant: "outline",
													size: "sm",
													type: "button",
													class: "h-10"
												}, {
													default: withCtx(() => [createVNode(Icon_default, {
														name: "chevron-down",
														class: "w-4 h-4"
													})]),
													_: 1
												})]),
												_: 1
											}), createVNode(unref(DropdownMenuContent_default), { align: "end" }, {
												default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(__props.presets, (preset) => {
													return openBlock(), createBlock(unref(DropdownMenuItem_default), {
														key: preset.value,
														onClick: ($event) => componentField.onChange(preset.value)
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(preset.label), 1)]),
														_: 2
													}, 1032, ["onClick"]);
												}), 128))]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024)) : createCommentVNode("v-if", true),
										renderSlot(_ctx.$slots, "append")
									])]),
									_: 2
								}, 1024),
								__props.hint ? (openBlock(), createBlock(unref(FormDescription_default), { key: 0 }, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.hint), 1)]),
									_: 1
								})) : createCommentVNode("v-if", true),
								createVNode(unref(FormMessage_default))
							];
						}),
						_: 2
					}, _parent, _scopeId));
					else return [createVNode(unref(FormItem_default), null, {
						default: withCtx(() => [
							createVNode(unref(FormLabel_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.label), 1)]),
								_: 1
							}),
							createVNode(unref(FormControl_default), null, {
								default: withCtx(() => [createVNode("div", { class: "flex gap-2" }, [
									createVNode(unref(Input_default), mergeProps({
										type: __props.type,
										placeholder: __props.placeholder,
										disabled: __props.disabled,
										autocomplete: __props.autocomplete,
										readonly: __props.readonly,
										autofocus: __props.autofocus,
										step: __props.step,
										class: "h-10 flex-1 read-only:bg-muted read-only:text-muted-foreground"
									}, componentField), null, 16, [
										"type",
										"placeholder",
										"disabled",
										"autocomplete",
										"readonly",
										"autofocus",
										"step"
									]),
									__props.presets.length > 0 ? (openBlock(), createBlock(unref(DropdownMenu_default), { key: 0 }, {
										default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
											default: withCtx(() => [createVNode(unref(Button_default), {
												variant: "outline",
												size: "sm",
												type: "button",
												class: "h-10"
											}, {
												default: withCtx(() => [createVNode(Icon_default, {
													name: "chevron-down",
													class: "w-4 h-4"
												})]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(DropdownMenuContent_default), { align: "end" }, {
											default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(__props.presets, (preset) => {
												return openBlock(), createBlock(unref(DropdownMenuItem_default), {
													key: preset.value,
													onClick: ($event) => componentField.onChange(preset.value)
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(preset.label), 1)]),
													_: 2
												}, 1032, ["onClick"]);
											}), 128))]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1024)) : createCommentVNode("v-if", true),
									renderSlot(_ctx.$slots, "append")
								])]),
								_: 2
							}, 1024),
							__props.hint ? (openBlock(), createBlock(unref(FormDescription_default), { key: 0 }, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.hint), 1)]),
								_: 1
							})) : createCommentVNode("v-if", true),
							createVNode(unref(FormMessage_default))
						]),
						_: 2
					}, 1024)];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/FormTextField.vue
var _sfc_setup$1 = FormTextField_vue_vue_type_script_setup_true_lang_default.setup;
FormTextField_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/FormTextField.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FormTextField_default = FormTextField_vue_vue_type_script_setup_true_lang_default;
// src/shared/schemas/siteSchema.ts
function siteSchema() {
	return validator_service_default.create((v) => v.object({
		name: v.nullish(v.string()),
		support_email: v.nullish(v.string()),
		favicon_image_id: v.nullish(v.number()),
		home_path: v.nullish(v.string()),
		home_redirect_path: v.nullish(v.string())
	}));
}
// src/client/pages/admin/settings/site/general.vue?vue&type=script&setup=true&lang.ts
var general_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "general",
	__ssrInlineRender: true,
	setup(__props) {
		const loading = ref(false);
		const saving = ref(false);
		const setting = ref({});
		const { handleSubmit, setValues } = useForm(siteSchema());
		handleSubmit(async (form) => {
			saving.value = true;
			const [error] = await fetcher.try("/api/config/site", {
				method: "PUT",
				data: form
			});
			if (error) {
				saving.value = false;
				return;
			}
			setTimeout(() => {
				saving.value = false;
				toast.success($t("Updated successfully"));
			}, 1e3);
		});
		async function load() {
			loading.value = true;
			const [error, response] = await fetcher.try("/api/config/site");
			if (error) return;
			setValues(response);
			setting.value = response;
			await new Promise((resolve) => setTimeout(resolve, 800));
			loading.value = false;
		}
		onMounted(load);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-4 py-2" }, _attrs))}><div class="flex-1">`);
			_push(ssrRenderComponent(PageTitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("General"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("General")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(PageSubtitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Configure your general settings"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Configure your general settings")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(Card_default, { loading: loading.value }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-6" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(FormTextField_default, {
										name: "name",
										label: _ctx.$t("Name")
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(FormTextField_default, {
										name: "support_email",
										label: _ctx.$t("Support Email")
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(unref(FormImageUploader), {
										name: "favicon_image_id",
										label: _ctx.$t("Favicon"),
										purpose: "favicon",
										public: true,
										"max-size": 1048576,
										"file-url": setting.value.favicon_url || "/api/favicon"
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(FormTextField_default, {
										name: "home_path",
										clearable: "",
										label: _ctx.$t("Home path")
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(FormTextField_default, {
										name: "home_redirect_path",
										clearable: "",
										label: _ctx.$t("Home redirect path")
									}, null, _parent, _scopeId));
								} else return [
									createVNode(FormTextField_default, {
										name: "name",
										label: _ctx.$t("Name")
									}, null, 8, ["label"]),
									createVNode(FormTextField_default, {
										name: "support_email",
										label: _ctx.$t("Support Email")
									}, null, 8, ["label"]),
									createVNode(unref(FormImageUploader), {
										name: "favicon_image_id",
										label: _ctx.$t("Favicon"),
										purpose: "favicon",
										public: true,
										"max-size": 1048576,
										"file-url": setting.value.favicon_url || "/api/favicon"
									}, null, 8, ["label", "file-url"]),
									createVNode(FormTextField_default, {
										name: "home_path",
										clearable: "",
										label: _ctx.$t("Home path")
									}, null, 8, ["label"]),
									createVNode(FormTextField_default, {
										name: "home_redirect_path",
										clearable: "",
										label: _ctx.$t("Home redirect path")
									}, null, 8, ["label"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardFooter_default, { class: "justify-end" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Button_default$1, {
									type: "submit",
									loading: saving.value
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(_ctx.$t("Save"))}`);
										else return [createTextVNode(toDisplayString(_ctx.$t("Save")), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Button_default$1, {
									type: "submit",
									loading: saving.value
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Save")), 1)]),
									_: 1
								}, 8, ["loading"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardContent_default, { class: "space-y-6" }, {
						default: withCtx(() => [
							createVNode(FormTextField_default, {
								name: "name",
								label: _ctx.$t("Name")
							}, null, 8, ["label"]),
							createVNode(FormTextField_default, {
								name: "support_email",
								label: _ctx.$t("Support Email")
							}, null, 8, ["label"]),
							createVNode(unref(FormImageUploader), {
								name: "favicon_image_id",
								label: _ctx.$t("Favicon"),
								purpose: "favicon",
								public: true,
								"max-size": 1048576,
								"file-url": setting.value.favicon_url || "/api/favicon"
							}, null, 8, ["label", "file-url"]),
							createVNode(FormTextField_default, {
								name: "home_path",
								clearable: "",
								label: _ctx.$t("Home path")
							}, null, 8, ["label"]),
							createVNode(FormTextField_default, {
								name: "home_redirect_path",
								clearable: "",
								label: _ctx.$t("Home redirect path")
							}, null, 8, ["label"])
						]),
						_: 1
					}), createVNode(CardFooter_default, { class: "justify-end" }, {
						default: withCtx(() => [createVNode(Button_default$1, {
							type: "submit",
							loading: saving.value
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Save")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</form>`);
		};
	}
});
// src/client/pages/admin/settings/site/general.vue
var _sfc_setup = general_vue_vue_type_script_setup_true_lang_default.setup;
general_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/settings/site/general.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var general_default = general_vue_vue_type_script_setup_true_lang_default;
export { general_default as default };
