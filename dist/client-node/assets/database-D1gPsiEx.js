import { Fragment, createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, mergeModels, mergeProps, openBlock, ref, toDisplayString, unref, useModel, useSSRContext, watch, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { validator } from "@sidekick-coder/zenith-kit/shared";
import { fetcher, toast, useForm } from "@sidekick-coder/zenith-kit/client";
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, FormTextField } from "@sidekick-coder/zenith-kit/components";
import { useRouter } from "vue-router";
import { a as FormDescription_default, i as FormItem_default, n as FormMessage_default, r as FormLabel_default, t as FormField$1 } from "./form-BkZWHzmZ.js";
import { t as Select_default } from "./Select-CGXENJrm.js";
// src/client/components/FormSelect.vue?vue&type=script&setup=true&lang.ts
var FormSelect_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FormSelect",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		name: {
			type: String,
			required: true
		},
		label: {
			type: String,
			required: true
		},
		hint: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: false
		},
		readonly: {
			type: Boolean,
			default: false
		}
	}, {
		"options": {
			type: Array,
			default: () => []
		},
		"optionsModifiers": {}
	}),
	emits: ["update:options"],
	setup(__props) {
		const options = useModel(__props, "options");
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(FormField$1), mergeProps({
				name: __props.name,
				disabled: __props.disabled,
				readonly: __props.readonly
			}, _attrs), {
				default: withCtx(({ componentField }, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(FormItem_default, null, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(FormLabel_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(__props.label)}`);
										else return [createTextVNode(toDisplayString(__props.label), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(ssrRenderComponent(Select_default, mergeProps({
									options: options.value,
									"onUpdate:options": ($event) => options.value = $event,
									"model-value": componentField.modelValue
								}, _ctx.$attrs, {
									onBlur: componentField.onBlur,
									"onUpdate:modelValue": componentField["onUpdate:modelValue"]
								}), null, _parent, _scopeId));
								if (__props.hint) _push(ssrRenderComponent(FormDescription_default, null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(__props.hint)}`);
										else return [createTextVNode(toDisplayString(__props.hint), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								else _push(`<!---->`);
								_push(ssrRenderComponent(FormMessage_default, null, null, _parent, _scopeId));
							} else return [
								createVNode(FormLabel_default, null, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.label), 1)]),
									_: 1
								}),
								createVNode(Select_default, mergeProps({
									options: options.value,
									"onUpdate:options": ($event) => options.value = $event,
									"model-value": componentField.modelValue
								}, _ctx.$attrs, {
									onBlur: componentField.onBlur,
									"onUpdate:modelValue": componentField["onUpdate:modelValue"]
								}), null, 16, [
									"options",
									"onUpdate:options",
									"model-value",
									"onBlur",
									"onUpdate:modelValue"
								]),
								__props.hint ? (openBlock(), createBlock(FormDescription_default, { key: 0 }, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.hint), 1)]),
									_: 1
								})) : createCommentVNode("v-if", true),
								createVNode(FormMessage_default)
							];
						}),
						_: 2
					}, _parent, _scopeId));
					else return [createVNode(FormItem_default, null, {
						default: withCtx(() => [
							createVNode(FormLabel_default, null, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.label), 1)]),
								_: 1
							}),
							createVNode(Select_default, mergeProps({
								options: options.value,
								"onUpdate:options": ($event) => options.value = $event,
								"model-value": componentField.modelValue
							}, _ctx.$attrs, {
								onBlur: componentField.onBlur,
								"onUpdate:modelValue": componentField["onUpdate:modelValue"]
							}), null, 16, [
								"options",
								"onUpdate:options",
								"model-value",
								"onBlur",
								"onUpdate:modelValue"
							]),
							__props.hint ? (openBlock(), createBlock(FormDescription_default, { key: 0 }, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.hint), 1)]),
								_: 1
							})) : createCommentVNode("v-if", true),
							createVNode(FormMessage_default)
						]),
						_: 2
					}, 1024)];
				}),
				_: 1
			}, _parent));
		};
	}
});
// src/client/components/FormSelect.vue
var _sfc_setup$1 = FormSelect_vue_vue_type_script_setup_true_lang_default.setup;
FormSelect_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/FormSelect.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FormSelect_default = FormSelect_vue_vue_type_script_setup_true_lang_default;
// src/client/pages/setup/database.vue?vue&type=script&setup=true&lang.ts
var database_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "database",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		const isLoading = ref(false);
		const isTestLoading = ref(false);
		const types = [
			{
				value: "sqlite",
				label: $t("SQLite")
			},
			{
				value: "mysql",
				label: $t("MySQL")
			},
			{
				value: "postgresql",
				label: $t("PostgreSQL")
			}
		];
		const schema = validator.create((v) => v.object({
			type: v.picklist(types.map((t) => t.value), $t("Database Type")),
			options: v.any()
		}));
		const { handleSubmit, values, setFieldValue } = useForm(schema);
		const onTestConnection = handleSubmit(async (data) => {
			isTestLoading.value = true;
			const [error, response] = await fetcher.try("/api/setup/database/test", {
				method: "POST",
				data
			});
			isTestLoading.value = false;
			if (error) return;
			toast.success(response.message || $t("Database connection test successful"));
		});
		handleSubmit(async (data) => {
			isLoading.value = true;
			const [error] = await fetcher.try("/api/setup/database", {
				method: "POST",
				data
			});
			if (error) {
				isLoading.value = false;
				return;
			}
			toast.success("Database setup completed successfully!");
			await new Promise((resolve) => setTimeout(resolve, 800));
			router.push("/setup/plugins");
		});
		function loadDefaults() {
			if (values.type === "sqlite") setFieldValue("options.database", "${{ data_path }}/zenith.db");
			if (values.type === "mysql") {
				setFieldValue("options.host", "localhost");
				setFieldValue("options.port", 3306);
				setFieldValue("options.database", "");
				setFieldValue("options.user", "");
				setFieldValue("options.password", "");
			}
			if (values.type === "postgresql") {
				setFieldValue("options.host", "localhost");
				setFieldValue("options.port", 5432);
				setFieldValue("options.database", "");
				setFieldValue("options.user", "");
				setFieldValue("options.password", "");
			}
		}
		watch(() => values.type, loadDefaults, { immediate: true });
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "h-dvh w-dvw flex items-center justify-center" }, _attrs))}>`);
			_push(ssrRenderComponent(unref(Card), { class: "w-full max-w-md" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(CardTitle), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Database"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Database")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Configure your database settings below."))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Configure your database settings below.")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(CardTitle), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Database")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Configure your database settings below.")), 1)]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardContent), { class: "flex flex-col gap-6" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(FormSelect_default, {
										name: "type",
										label: _ctx.$t("Database Type"),
										options: types,
										"label-key": "label",
										"value-key": "value"
									}, null, _parent, _scopeId));
									if (unref(values).type === "sqlite") _push(ssrRenderComponent(unref(FormTextField), {
										name: "options.database",
										type: "text",
										label: _ctx.$t("SQLite Database Path"),
										placeholder: "/path/to/database.sqlite",
										autocomplete: "off"
									}, null, _parent, _scopeId));
									else _push(`<!---->`);
									if (unref(values).type === "mysql") {
										_push(`<!--[-->`);
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.host",
											type: "text",
											label: _ctx.$t("Host"),
											placeholder: "localhost",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.port",
											type: "number",
											label: _ctx.$t("Port"),
											placeholder: "3306",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.database",
											type: "text",
											label: _ctx.$t("Database Name"),
											placeholder: "my_database",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.user",
											type: "text",
											label: _ctx.$t("User"),
											placeholder: "root",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.password",
											type: "password",
											label: _ctx.$t("Password"),
											placeholder: "••••••••",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(`<!--]-->`);
									} else _push(`<!---->`);
									if (unref(values).type === "postgresql") {
										_push(`<!--[-->`);
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.host",
											type: "text",
											label: _ctx.$t("Host"),
											placeholder: "localhost",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.port",
											type: "number",
											label: _ctx.$t("Port"),
											placeholder: "5432",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.database",
											type: "text",
											label: _ctx.$t("Database Name"),
											placeholder: "my_database",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.user",
											type: "text",
											label: _ctx.$t("User"),
											placeholder: "postgres",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(ssrRenderComponent(unref(FormTextField), {
											name: "options.password",
											type: "password",
											label: _ctx.$t("Password"),
											placeholder: "••••••••",
											autocomplete: "off"
										}, null, _parent, _scopeId));
										_push(`<!--]-->`);
									} else _push(`<!---->`);
								} else return [
									createVNode(FormSelect_default, {
										name: "type",
										label: _ctx.$t("Database Type"),
										options: types,
										"label-key": "label",
										"value-key": "value"
									}, null, 8, ["label"]),
									unref(values).type === "sqlite" ? (openBlock(), createBlock(unref(FormTextField), {
										key: 0,
										name: "options.database",
										type: "text",
										label: _ctx.$t("SQLite Database Path"),
										placeholder: "/path/to/database.sqlite",
										autocomplete: "off"
									}, null, 8, ["label"])) : createCommentVNode("v-if", true),
									unref(values).type === "mysql" ? (openBlock(), createBlock(Fragment, { key: 1 }, [
										createVNode(unref(FormTextField), {
											name: "options.host",
											type: "text",
											label: _ctx.$t("Host"),
											placeholder: "localhost",
											autocomplete: "off"
										}, null, 8, ["label"]),
										createVNode(unref(FormTextField), {
											name: "options.port",
											type: "number",
											label: _ctx.$t("Port"),
											placeholder: "3306",
											autocomplete: "off"
										}, null, 8, ["label"]),
										createVNode(unref(FormTextField), {
											name: "options.database",
											type: "text",
											label: _ctx.$t("Database Name"),
											placeholder: "my_database",
											autocomplete: "off"
										}, null, 8, ["label"]),
										createVNode(unref(FormTextField), {
											name: "options.user",
											type: "text",
											label: _ctx.$t("User"),
											placeholder: "root",
											autocomplete: "off"
										}, null, 8, ["label"]),
										createVNode(unref(FormTextField), {
											name: "options.password",
											type: "password",
											label: _ctx.$t("Password"),
											placeholder: "••••••••",
											autocomplete: "off"
										}, null, 8, ["label"])
									], 64)) : createCommentVNode("v-if", true),
									unref(values).type === "postgresql" ? (openBlock(), createBlock(Fragment, { key: 2 }, [
										createVNode(unref(FormTextField), {
											name: "options.host",
											type: "text",
											label: _ctx.$t("Host"),
											placeholder: "localhost",
											autocomplete: "off"
										}, null, 8, ["label"]),
										createVNode(unref(FormTextField), {
											name: "options.port",
											type: "number",
											label: _ctx.$t("Port"),
											placeholder: "5432",
											autocomplete: "off"
										}, null, 8, ["label"]),
										createVNode(unref(FormTextField), {
											name: "options.database",
											type: "text",
											label: _ctx.$t("Database Name"),
											placeholder: "my_database",
											autocomplete: "off"
										}, null, 8, ["label"]),
										createVNode(unref(FormTextField), {
											name: "options.user",
											type: "text",
											label: _ctx.$t("User"),
											placeholder: "postgres",
											autocomplete: "off"
										}, null, 8, ["label"]),
										createVNode(unref(FormTextField), {
											name: "options.password",
											type: "password",
											label: _ctx.$t("Password"),
											placeholder: "••••••••",
											autocomplete: "off"
										}, null, 8, ["label"])
									], 64)) : createCommentVNode("v-if", true)
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardFooter), { class: "flex gap-3 mt-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(Button), {
										type: "button",
										variant: "outline",
										class: "flex-1",
										disabled: isLoading.value || isTestLoading.value,
										loading: isTestLoading.value,
										onClick: unref(onTestConnection)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Test Connection"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Test Connection")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(Button), {
										type: "submit",
										class: "flex-1",
										disabled: isLoading.value || isTestLoading.value,
										loading: isLoading.value,
										tabindex: 4
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Submit"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Submit")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode(unref(Button), {
									type: "button",
									variant: "outline",
									class: "flex-1",
									disabled: isLoading.value || isTestLoading.value,
									loading: isTestLoading.value,
									onClick: unref(onTestConnection)
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Test Connection")), 1)]),
									_: 1
								}, 8, [
									"disabled",
									"loading",
									"onClick"
								]), createVNode(unref(Button), {
									type: "submit",
									class: "flex-1",
									disabled: isLoading.value || isTestLoading.value,
									loading: isLoading.value,
									tabindex: 4
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Submit")), 1)]),
									_: 1
								}, 8, ["disabled", "loading"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(unref(CardHeader), null, {
							default: withCtx(() => [createVNode(unref(CardTitle), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Database")), 1)]),
								_: 1
							}), createVNode(unref(CardDescription), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Configure your database settings below.")), 1)]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(unref(CardContent), { class: "flex flex-col gap-6" }, {
							default: withCtx(() => [
								createVNode(FormSelect_default, {
									name: "type",
									label: _ctx.$t("Database Type"),
									options: types,
									"label-key": "label",
									"value-key": "value"
								}, null, 8, ["label"]),
								unref(values).type === "sqlite" ? (openBlock(), createBlock(unref(FormTextField), {
									key: 0,
									name: "options.database",
									type: "text",
									label: _ctx.$t("SQLite Database Path"),
									placeholder: "/path/to/database.sqlite",
									autocomplete: "off"
								}, null, 8, ["label"])) : createCommentVNode("v-if", true),
								unref(values).type === "mysql" ? (openBlock(), createBlock(Fragment, { key: 1 }, [
									createVNode(unref(FormTextField), {
										name: "options.host",
										type: "text",
										label: _ctx.$t("Host"),
										placeholder: "localhost",
										autocomplete: "off"
									}, null, 8, ["label"]),
									createVNode(unref(FormTextField), {
										name: "options.port",
										type: "number",
										label: _ctx.$t("Port"),
										placeholder: "3306",
										autocomplete: "off"
									}, null, 8, ["label"]),
									createVNode(unref(FormTextField), {
										name: "options.database",
										type: "text",
										label: _ctx.$t("Database Name"),
										placeholder: "my_database",
										autocomplete: "off"
									}, null, 8, ["label"]),
									createVNode(unref(FormTextField), {
										name: "options.user",
										type: "text",
										label: _ctx.$t("User"),
										placeholder: "root",
										autocomplete: "off"
									}, null, 8, ["label"]),
									createVNode(unref(FormTextField), {
										name: "options.password",
										type: "password",
										label: _ctx.$t("Password"),
										placeholder: "••••••••",
										autocomplete: "off"
									}, null, 8, ["label"])
								], 64)) : createCommentVNode("v-if", true),
								unref(values).type === "postgresql" ? (openBlock(), createBlock(Fragment, { key: 2 }, [
									createVNode(unref(FormTextField), {
										name: "options.host",
										type: "text",
										label: _ctx.$t("Host"),
										placeholder: "localhost",
										autocomplete: "off"
									}, null, 8, ["label"]),
									createVNode(unref(FormTextField), {
										name: "options.port",
										type: "number",
										label: _ctx.$t("Port"),
										placeholder: "5432",
										autocomplete: "off"
									}, null, 8, ["label"]),
									createVNode(unref(FormTextField), {
										name: "options.database",
										type: "text",
										label: _ctx.$t("Database Name"),
										placeholder: "my_database",
										autocomplete: "off"
									}, null, 8, ["label"]),
									createVNode(unref(FormTextField), {
										name: "options.user",
										type: "text",
										label: _ctx.$t("User"),
										placeholder: "postgres",
										autocomplete: "off"
									}, null, 8, ["label"]),
									createVNode(unref(FormTextField), {
										name: "options.password",
										type: "password",
										label: _ctx.$t("Password"),
										placeholder: "••••••••",
										autocomplete: "off"
									}, null, 8, ["label"])
								], 64)) : createCommentVNode("v-if", true)
							]),
							_: 1
						}),
						createVNode(unref(CardFooter), { class: "flex gap-3 mt-4" }, {
							default: withCtx(() => [createVNode(unref(Button), {
								type: "button",
								variant: "outline",
								class: "flex-1",
								disabled: isLoading.value || isTestLoading.value,
								loading: isTestLoading.value,
								onClick: unref(onTestConnection)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Test Connection")), 1)]),
								_: 1
							}, 8, [
								"disabled",
								"loading",
								"onClick"
							]), createVNode(unref(Button), {
								type: "submit",
								class: "flex-1",
								disabled: isLoading.value || isTestLoading.value,
								loading: isLoading.value,
								tabindex: 4
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Submit")), 1)]),
								_: 1
							}, 8, ["disabled", "loading"])]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`</form>`);
		};
	}
});
// src/client/pages/setup/database.vue
var _sfc_setup = database_vue_vue_type_script_setup_true_lang_default.setup;
database_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/setup/database.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var database_default = database_vue_vue_type_script_setup_true_lang_default;
export { database_default as default };
