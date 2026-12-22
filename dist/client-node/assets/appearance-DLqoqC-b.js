import { Fragment, createBlock, createTextVNode, createVNode, defineComponent, mergeProps, onMounted, onUnmounted, openBlock, ref, renderList, toDisplayString, unref, useSSRContext, watch, withCtx } from "vue";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { toast } from "vue-sonner";
import { Card, CardContent, FormField, FormImageUploader, FormItem, FormLabel, FormMessage, FormSelect, Icon, ZButton } from "@sidekick-coder/zenith-kit/components";
import { cn, themeToCss, useForm } from "@sidekick-coder/zenith-kit/client";
import { t as $fetch$1 } from "./fetcher-yZEzJCFd.js";
import { n as PageTitle_default, t as PageSubtitle_default } from "./PageSubtitle-B7mto3nU.js";
import { n as useFonts, r as useThemes, t as useRadii } from "../entry-node.js";
import { t as validator_service_default } from "./validator.service-B0ZQ_pmY.js";
// src/client/components/ThemePreview.vue?vue&type=script&setup=true&lang.ts
var ThemePreview_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ThemePreview",
	__ssrInlineRender: true,
	props: { colors: {
		type: Object,
		required: true
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				viewBox: "0 0 400 225",
				preserveAspectRatio: "xMidYMid meet",
				"aria-hidden": "true"
			}, _attrs), "svg")}><rect width="400" height="225"${ssrRenderAttr("fill", __props.colors.background)}></rect><rect width="400" height="24"${ssrRenderAttr("fill", __props.colors.card)}></rect><rect y="23" width="400" height="1"${ssrRenderAttr("fill", __props.colors.border)}></rect><rect x="14" y="7" width="10" height="10" rx="2"${ssrRenderAttr("fill", __props.colors.primary)}></rect><text x="32" y="13"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="6" font-weight="700">Acme Inc.</text><text x="32" y="19"${ssrRenderAttr("fill", __props.colors["muted-foreground"])} font-size="4">Dashboard</text><rect x="14" y="38" width="82" height="42" rx="4"${ssrRenderAttr("fill", __props.colors.card)}${ssrRenderAttr("stroke", __props.colors.border)}></rect><rect x="106" y="38" width="82" height="42" rx="4"${ssrRenderAttr("fill", __props.colors.card)}${ssrRenderAttr("stroke", __props.colors.border)}></rect><rect x="198" y="38" width="82" height="42" rx="4"${ssrRenderAttr("fill", __props.colors.card)}${ssrRenderAttr("stroke", __props.colors.border)}></rect><rect x="290" y="38" width="96" height="42" rx="4"${ssrRenderAttr("fill", __props.colors.card)}${ssrRenderAttr("stroke", __props.colors.border)}></rect><text x="23" y="51"${ssrRenderAttr("fill", __props.colors["muted-foreground"])} font-size="4">REVENUE</text><text x="23" y="66"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="9" font-weight="700">\$45,231</text><text x="115" y="51"${ssrRenderAttr("fill", __props.colors["muted-foreground"])} font-size="4">USERS</text><text x="115" y="66"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="9" font-weight="700">2,350</text><text x="207" y="51"${ssrRenderAttr("fill", __props.colors["muted-foreground"])} font-size="4">SALES</text><text x="207" y="66"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="9" font-weight="700">12,234</text><text x="299" y="51"${ssrRenderAttr("fill", __props.colors["muted-foreground"])} font-size="4">ACTIVE</text><text x="299" y="66"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="9" font-weight="700">573</text><rect x="14" y="92" width="232" height="119" rx="5"${ssrRenderAttr("fill", __props.colors.card)}${ssrRenderAttr("stroke", __props.colors.border)}></rect><rect x="256" y="92" width="130" height="119" rx="5"${ssrRenderAttr("fill", __props.colors.card)}${ssrRenderAttr("stroke", __props.colors.border)}></rect><text x="24" y="108"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="6" font-weight="700">Overview</text><text x="24" y="115"${ssrRenderAttr("fill", __props.colors["muted-foreground"])} font-size="4">Monthly revenue</text><path d="M28 190 C50 170 59 159 78 169 S106 148 126 161 S151 183 170 145 S199 135 228 121" fill="none"${ssrRenderAttr("stroke", __props.colors.primary)} stroke-width="3" stroke-linecap="round"></path><text x="267" y="108"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="6" font-weight="700">Recent sales</text><circle cx="275" cy="130" r="7"${ssrRenderAttr("fill", __props.colors.primary)}></circle><text x="288" y="132"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="5">Olivia Martin</text><circle cx="275" cy="153" r="7"${ssrRenderAttr("fill", __props.colors.accent)}></circle><text x="288" y="155"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="5">Jackson Lee</text><circle cx="275" cy="176" r="7"${ssrRenderAttr("fill", __props.colors.primary)}></circle><text x="288" y="178"${ssrRenderAttr("fill", __props.colors.foreground)} font-size="5">Isabella Nguyen</text></svg>`);
		};
	}
});
// src/client/components/ThemePreview.vue
var _sfc_setup$1 = ThemePreview_vue_vue_type_script_setup_true_lang_default.setup;
ThemePreview_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ThemePreview.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ThemePreview_default = ThemePreview_vue_vue_type_script_setup_true_lang_default;
// src/shared/schemas/brandingSchema.ts
function brandingSchema() {
	return validator_service_default.create((v) => v.object({
		logoFileId: v.nullish(v.union([v.string(), v.number()])),
		theme: v.optional(v.string()),
		radius: v.optional(v.picklist([
			"none",
			"sm",
			"md",
			"xl",
			"2xl"
		])),
		fontFamily: v.optional(v.picklist([
			"roboto",
			"inter",
			"open-sans",
			"jetbrains-mono",
			"poppins",
			"montserrat",
			"lato",
			"nunito",
			"source-sans-3",
			"merriweather",
			"playfair-display",
			"dm-sans",
			"manrope",
			"fira-code"
		]))
	}));
}
brandingSchema.update = () => validator_service_default.create((v) => v.partial(brandingSchema()));
// src/client/pages/admin/settings/site/appearance.vue?vue&type=script&setup=true&lang.ts
var appearance_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "appearance",
	__ssrInlineRender: true,
	setup(__props) {
		const loading = ref(false);
		const saving = ref(false);
		const logoUploading = ref(false);
		const logoUrl = ref(null);
		const themes = useThemes();
		const fonts = useFonts();
		const radii = useRadii();
		const fontOptions = fonts.map((font) => ({
			label: font.name,
			value: font.id
		}));
		const radiusOptions = radii.map((radius) => ({
			label: radius.id,
			value: radius.id
		}));
		const styleRef = ref();
		const { handleSubmit, values, resetForm } = useForm(brandingSchema.update());
		function setPreview() {
			if (!styleRef.value) return;
			const theme = themes.find((theme) => theme.id === values.theme) || themes.find((theme) => theme.id === "default");
			const font = fonts.find((font) => font.id === values.fontFamily) || fonts.find((font) => font.id === "inter");
			const radius = radii.find((radius) => radius.id === values.radius) || radii.find((radius) => radius.id === "md");
			styleRef.value.innerHTML = `${themeToCss(theme)}\n:root { --radius: ${radius.value}; --font-sans: ${font.family}; }`;
		}
		async function load() {
			loading.value = true;
			const [error, response] = await $fetch$1.try("/api/config/branding");
			if (error) {
				loading.value = false;
				return;
			}
			resetForm({ values: {
				...response,
				theme: response.theme || "default",
				radius: radii.find((radius) => radius.id === response.radius || radius.value === response.radius)?.id || "md",
				fontFamily: response.fontFamily || "inter"
			} });
			if (response.logoFileId) logoUrl.value = `/api/files/${response.logoFileId}/stream`;
			setTimeout(() => {
				loading.value = false;
			}, 500);
		}
		handleSubmit(async (data) => {
			saving.value = true;
			const [error] = await $fetch$1.try("/api/config/branding", {
				method: "PUT",
				data
			});
			if (error) {
				saving.value = false;
				return;
			}
			toast.success($t("Updated branding settings successfully!"));
			setTimeout(() => {
				window.location.reload();
			}, 500);
		});
		watch([
			() => values.theme,
			() => values.radius,
			() => values.fontFamily
		], setPreview);
		onMounted(() => {
			styleRef.value = document.createElement("style");
			styleRef.value.id = "theme-preview";
			document.head.appendChild(styleRef.value);
			setPreview();
		});
		onUnmounted(() => {
			styleRef.value?.remove();
		});
		onMounted(load);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(_attrs)}><div class="mb-6 flex"><div class="flex-1">`);
			_push(ssrRenderComponent(PageTitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Branding"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Branding")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(PageSubtitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Configure your branding settings"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Configure your branding settings")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="flex justify-end gap-2">`);
			_push(ssrRenderComponent(unref(ZButton), {
				variant: "outline",
				size: "icon",
				disabled: loading.value,
				onClick: load
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(Icon), {
						name: "RotateCcw",
						class: { "animate-spin": loading.value }
					}, null, _parent, _scopeId));
					else return [createVNode(unref(Icon), {
						name: "RotateCcw",
						class: { "animate-spin": loading.value }
					}, null, 8, ["class"])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(ZButton), {
				type: "submit",
				loading: saving.value,
				disabled: loading.value
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Save"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Save")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(unref(Card), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(CardContent), { class: "flex flex-col space-y-4" }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(unref(FormImageUploader), {
									"file-url": logoUrl.value,
									"onUpdate:fileUrl": ($event) => logoUrl.value = $event,
									loading: logoUploading.value,
									"onUpdate:loading": ($event) => logoUploading.value = $event,
									name: "logoFileId",
									label: _ctx.$t("Logo"),
									disabled: loading.value || saving.value,
									purpose: "branding",
									public: true
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(unref(FormSelect), {
									name: "radius",
									label: _ctx.$t("Border radius"),
									disabled: loading.value || saving.value,
									options: unref(radiusOptions)
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(unref(FormSelect), {
									name: "fontFamily",
									label: _ctx.$t("Font family"),
									disabled: loading.value || saving.value,
									options: unref(fontOptions)
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(unref(FormField), { name: "theme" }, {
									default: withCtx(({ value, setValue }, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(unref(FormItem), null, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(FormLabel), null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`${ssrInterpolate(_ctx.$t("Theme"))}`);
															else return [createTextVNode(toDisplayString(_ctx.$t("Theme")), 1)];
														}),
														_: 2
													}, _parent, _scopeId));
													_push(`<div class="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"${ssrIncludeBooleanAttr(loading.value || saving.value) ? " disabled" : ""}${_scopeId}><!--[-->`);
													ssrRenderList(unref(themes), (theme) => {
														_push(`<button type="button"${ssrIncludeBooleanAttr(loading.value || saving.value) ? " disabled" : ""} class="${ssrRenderClass(unref(cn)("group cursor-pointer overflow-hidden rounded-lg border-2 bg-card text-left transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-50", value === theme.id ? "border-primary" : "border-border"))}"${_scopeId}>`);
														_push(ssrRenderComponent(ThemePreview_default, {
															colors: theme.light,
															class: "aspect-video w-full"
														}, null, _parent, _scopeId));
														_push(`<span class="block border-t px-4 py-4 text-sm font-medium font-bold"${_scopeId}>${ssrInterpolate(theme.id)}</span></button>`);
													});
													_push(`<!--]--></div>`);
													_push(ssrRenderComponent(unref(FormMessage), null, null, _parent, _scopeId));
												} else return [
													createVNode(unref(FormLabel), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Theme")), 1)]),
														_: 1
													}),
													createVNode("div", {
														class: "grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6",
														disabled: loading.value || saving.value
													}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(themes), (theme) => {
														return openBlock(), createBlock("button", {
															key: theme.id,
															type: "button",
															disabled: loading.value || saving.value,
															class: unref(cn)("group cursor-pointer overflow-hidden rounded-lg border-2 bg-card text-left transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-50", value === theme.id ? "border-primary" : "border-border"),
															onClick: ($event) => setValue(theme.id)
														}, [createVNode(ThemePreview_default, {
															colors: theme.light,
															class: "aspect-video w-full"
														}, null, 8, ["colors"]), createVNode("span", { class: "block border-t px-4 py-4 text-sm font-medium font-bold" }, toDisplayString(theme.id), 1)], 10, ["disabled", "onClick"]);
													}), 128))], 8, ["disabled"]),
													createVNode(unref(FormMessage))
												];
											}),
											_: 2
										}, _parent, _scopeId));
										else return [createVNode(unref(FormItem), null, {
											default: withCtx(() => [
												createVNode(unref(FormLabel), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Theme")), 1)]),
													_: 1
												}),
												createVNode("div", {
													class: "grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6",
													disabled: loading.value || saving.value
												}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(themes), (theme) => {
													return openBlock(), createBlock("button", {
														key: theme.id,
														type: "button",
														disabled: loading.value || saving.value,
														class: unref(cn)("group cursor-pointer overflow-hidden rounded-lg border-2 bg-card text-left transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-50", value === theme.id ? "border-primary" : "border-border"),
														onClick: ($event) => setValue(theme.id)
													}, [createVNode(ThemePreview_default, {
														colors: theme.light,
														class: "aspect-video w-full"
													}, null, 8, ["colors"]), createVNode("span", { class: "block border-t px-4 py-4 text-sm font-medium font-bold" }, toDisplayString(theme.id), 1)], 10, ["disabled", "onClick"]);
												}), 128))], 8, ["disabled"]),
												createVNode(unref(FormMessage))
											]),
											_: 2
										}, 1024)];
									}),
									_: 1
								}, _parent, _scopeId));
							} else return [
								createVNode(unref(FormImageUploader), {
									"file-url": logoUrl.value,
									"onUpdate:fileUrl": ($event) => logoUrl.value = $event,
									loading: logoUploading.value,
									"onUpdate:loading": ($event) => logoUploading.value = $event,
									name: "logoFileId",
									label: _ctx.$t("Logo"),
									disabled: loading.value || saving.value,
									purpose: "branding",
									public: true
								}, null, 8, [
									"file-url",
									"onUpdate:fileUrl",
									"loading",
									"onUpdate:loading",
									"label",
									"disabled"
								]),
								createVNode(unref(FormSelect), {
									name: "radius",
									label: _ctx.$t("Border radius"),
									disabled: loading.value || saving.value,
									options: unref(radiusOptions)
								}, null, 8, [
									"label",
									"disabled",
									"options"
								]),
								createVNode(unref(FormSelect), {
									name: "fontFamily",
									label: _ctx.$t("Font family"),
									disabled: loading.value || saving.value,
									options: unref(fontOptions)
								}, null, 8, [
									"label",
									"disabled",
									"options"
								]),
								createVNode(unref(FormField), { name: "theme" }, {
									default: withCtx(({ value, setValue }) => [createVNode(unref(FormItem), null, {
										default: withCtx(() => [
											createVNode(unref(FormLabel), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Theme")), 1)]),
												_: 1
											}),
											createVNode("div", {
												class: "grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6",
												disabled: loading.value || saving.value
											}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(themes), (theme) => {
												return openBlock(), createBlock("button", {
													key: theme.id,
													type: "button",
													disabled: loading.value || saving.value,
													class: unref(cn)("group cursor-pointer overflow-hidden rounded-lg border-2 bg-card text-left transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-50", value === theme.id ? "border-primary" : "border-border"),
													onClick: ($event) => setValue(theme.id)
												}, [createVNode(ThemePreview_default, {
													colors: theme.light,
													class: "aspect-video w-full"
												}, null, 8, ["colors"]), createVNode("span", { class: "block border-t px-4 py-4 text-sm font-medium font-bold" }, toDisplayString(theme.id), 1)], 10, ["disabled", "onClick"]);
											}), 128))], 8, ["disabled"]),
											createVNode(unref(FormMessage))
										]),
										_: 2
									}, 1024)]),
									_: 1
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(unref(CardContent), { class: "flex flex-col space-y-4" }, {
						default: withCtx(() => [
							createVNode(unref(FormImageUploader), {
								"file-url": logoUrl.value,
								"onUpdate:fileUrl": ($event) => logoUrl.value = $event,
								loading: logoUploading.value,
								"onUpdate:loading": ($event) => logoUploading.value = $event,
								name: "logoFileId",
								label: _ctx.$t("Logo"),
								disabled: loading.value || saving.value,
								purpose: "branding",
								public: true
							}, null, 8, [
								"file-url",
								"onUpdate:fileUrl",
								"loading",
								"onUpdate:loading",
								"label",
								"disabled"
							]),
							createVNode(unref(FormSelect), {
								name: "radius",
								label: _ctx.$t("Border radius"),
								disabled: loading.value || saving.value,
								options: unref(radiusOptions)
							}, null, 8, [
								"label",
								"disabled",
								"options"
							]),
							createVNode(unref(FormSelect), {
								name: "fontFamily",
								label: _ctx.$t("Font family"),
								disabled: loading.value || saving.value,
								options: unref(fontOptions)
							}, null, 8, [
								"label",
								"disabled",
								"options"
							]),
							createVNode(unref(FormField), { name: "theme" }, {
								default: withCtx(({ value, setValue }) => [createVNode(unref(FormItem), null, {
									default: withCtx(() => [
										createVNode(unref(FormLabel), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Theme")), 1)]),
											_: 1
										}),
										createVNode("div", {
											class: "grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6",
											disabled: loading.value || saving.value
										}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(themes), (theme) => {
											return openBlock(), createBlock("button", {
												key: theme.id,
												type: "button",
												disabled: loading.value || saving.value,
												class: unref(cn)("group cursor-pointer overflow-hidden rounded-lg border-2 bg-card text-left transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-50", value === theme.id ? "border-primary" : "border-border"),
												onClick: ($event) => setValue(theme.id)
											}, [createVNode(ThemePreview_default, {
												colors: theme.light,
												class: "aspect-video w-full"
											}, null, 8, ["colors"]), createVNode("span", { class: "block border-t px-4 py-4 text-sm font-medium font-bold" }, toDisplayString(theme.id), 1)], 10, ["disabled", "onClick"]);
										}), 128))], 8, ["disabled"]),
										createVNode(unref(FormMessage))
									]),
									_: 2
								}, 1024)]),
								_: 1
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</form>`);
		};
	}
});
// src/client/pages/admin/settings/site/appearance.vue
var _sfc_setup = appearance_vue_vue_type_script_setup_true_lang_default.setup;
appearance_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/settings/site/appearance.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var appearance_default = appearance_vue_vue_type_script_setup_true_lang_default;
export { appearance_default as default };
