import { computed, createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, mergeProps, onMounted, openBlock, ref, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { useRoute } from "vue-router";
import { waitForServer } from "@sidekick-coder/zenith-kit/client";
import { ZButton } from "@sidekick-coder/zenith-kit/components";
import { toast as toast$1 } from "vue-sonner";
import { t as Icon_default } from "./Icon-DEGhzaKD.js";
import { n as PageTitle_default, t as PageSubtitle_default } from "./PageSubtitle-B7mto3nU.js";
import "./card-BCfAjX3T.js";
import { n as Card_default } from "./CardFooter-BBIznYv2.js";
import { t as CardContent_default } from "./CardContent-DTyBQP2Q.js";
import { n as CardHeader_default, t as CardTitle_default } from "./CardTitle-DG7fwWSZ.js";
import { t as Skeleton_default } from "./skeleton-BUeIIsLt.js";
import { t as $fetch$1 } from "./fetcher-yZEzJCFd.js";
// src/client/pages/admin/plugins/marketplace/[pluginId].vue?vue&type=script&setup=true&lang.ts
var _pluginId__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[pluginId]",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const pluginId = computed(() => route.params.pluginId);
		const item = ref();
		const loading = ref(true);
		const installing = ref(false);
		async function load() {
			const [error, response] = await $fetch$1.try(`/api/plugins/marketplace/${pluginId.value}`);
			loading.value = false;
			if (error) return;
			item.value = response;
		}
		async function install() {
			if (!item.value) return;
			installing.value = true;
			const [error] = await $fetch$1.try("/api/plugins/install", {
				method: "POST",
				data: {
					repository: item.value.repository,
					branch: item.value.branch
				}
			});
			if (error) {
				installing.value = false;
				return;
			}
			toast$1.success($t("Installed successfully"));
			await new Promise((resolve) => setTimeout(resolve, 800));
			waitForServer({ redirectTo: "/admin/plugins" });
		}
		onMounted(load);
		return (_ctx, _push, _parent, _attrs) => {
			if (loading.value) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}>`);
				_push(ssrRenderComponent(unref(Skeleton_default), { class: "h-28 w-full" }, null, _parent));
				_push(ssrRenderComponent(unref(Skeleton_default), { class: "h-96 w-full" }, null, _parent));
				_push(`</div>`);
			} else if (item.value) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-start justify-between gap-4"><div class="min-w-0">`);
				_push(ssrRenderComponent(PageTitle_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.value.name || item.value.repository_name || item.value.repository)}`);
						else return [createTextVNode(toDisplayString(item.value.name || item.value.repository_name || item.value.repository), 1)];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(PageSubtitle_default, null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.value.description || _ctx.$t("No description available"))}`);
						else return [createTextVNode(toDisplayString(item.value.description || _ctx.$t("No description available")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex shrink-0 gap-2">`);
				_push(ssrRenderComponent(unref(ZButton), {
					variant: "outline",
					to: "/admin/plugins/marketplace"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(_ctx.$t("Back"))}`);
						else return [createTextVNode(toDisplayString(_ctx.$t("Back")), 1)];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(unref(ZButton), {
					loading: installing.value,
					disabled: Boolean(item.value.error),
					onClick: install
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(Icon_default, { name: "Download" }, null, _parent, _scopeId));
							_push(` ${ssrInterpolate(_ctx.$t("Install"))}`);
						} else return [createVNode(Icon_default, { name: "Download" }), createTextVNode(" " + toDisplayString(_ctx.$t("Install")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</div></div><div class="grid gap-6 lg:grid-cols-[24rem_minmax(0,1fr)]">`);
				_push(ssrRenderComponent(unref(Card_default), null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(CardHeader_default), null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(unref(CardTitle_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Plugin details"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Plugin details")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(unref(CardTitle_default), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Plugin details")), 1)]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(unref(CardContent_default), { class: "space-y-5 text-sm" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<a${ssrRenderAttr("href", item.value.repository)} target="_blank" rel="noreferrer" class="flex items-center gap-2 rounded-md border px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"${_scopeId}>`);
										_push(ssrRenderComponent(Icon_default, {
											name: "Github",
											class: "size-4 shrink-0"
										}, null, _parent, _scopeId));
										_push(`<span class="truncate"${_scopeId}>${ssrInterpolate(item.value.repository_name || item.value.repository)}</span>`);
										_push(ssrRenderComponent(Icon_default, {
											name: "ExternalLink",
											class: "ml-auto size-3.5 shrink-0"
										}, null, _parent, _scopeId));
										_push(`</a><dl class="space-y-4"${_scopeId}><div${_scopeId}><dt class="text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("Branch"))}</dt><dd class="mt-1 font-medium"${_scopeId}>${ssrInterpolate(item.value.branch)}</dd></div><div${_scopeId}><dt class="text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("Version"))}</dt><dd class="mt-1"${_scopeId}>`);
										if (item.value.version) _push(`<span${ssrRenderAttr("title", item.value.version)} class="cursor-help font-mono text-xs font-medium"${_scopeId}>${ssrInterpolate(item.value.version.slice(0, 7))}</span>`);
										else _push(`<span${_scopeId}>-</span>`);
										_push(`</dd></div></dl>`);
										if (item.value.error) _push(`<div class="rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"${_scopeId}>${ssrInterpolate(item.value.error)}</div>`);
										else _push(`<!---->`);
									} else return [
										createVNode("a", {
											href: item.value.repository,
											target: "_blank",
											rel: "noreferrer",
											class: "flex items-center gap-2 rounded-md border px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
										}, [
											createVNode(Icon_default, {
												name: "Github",
												class: "size-4 shrink-0"
											}),
											createVNode("span", { class: "truncate" }, toDisplayString(item.value.repository_name || item.value.repository), 1),
											createVNode(Icon_default, {
												name: "ExternalLink",
												class: "ml-auto size-3.5 shrink-0"
											})
										], 8, ["href"]),
										createVNode("dl", { class: "space-y-4" }, [createVNode("div", null, [createVNode("dt", { class: "text-xs text-muted-foreground" }, toDisplayString(_ctx.$t("Branch")), 1), createVNode("dd", { class: "mt-1 font-medium" }, toDisplayString(item.value.branch), 1)]), createVNode("div", null, [createVNode("dt", { class: "text-xs text-muted-foreground" }, toDisplayString(_ctx.$t("Version")), 1), createVNode("dd", { class: "mt-1" }, [item.value.version ? (openBlock(), createBlock("span", {
											key: 0,
											title: item.value.version,
											class: "cursor-help font-mono text-xs font-medium"
										}, toDisplayString(item.value.version.slice(0, 7)), 9, ["title"])) : (openBlock(), createBlock("span", { key: 1 }, "-"))])])]),
										item.value.error ? (openBlock(), createBlock("div", {
											key: 0,
											class: "rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"
										}, toDisplayString(item.value.error), 1)) : createCommentVNode("v-if", true)
									];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(unref(CardHeader_default), null, {
							default: withCtx(() => [createVNode(unref(CardTitle_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Plugin details")), 1)]),
								_: 1
							})]),
							_: 1
						}), createVNode(unref(CardContent_default), { class: "space-y-5 text-sm" }, {
							default: withCtx(() => [
								createVNode("a", {
									href: item.value.repository,
									target: "_blank",
									rel: "noreferrer",
									class: "flex items-center gap-2 rounded-md border px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
								}, [
									createVNode(Icon_default, {
										name: "Github",
										class: "size-4 shrink-0"
									}),
									createVNode("span", { class: "truncate" }, toDisplayString(item.value.repository_name || item.value.repository), 1),
									createVNode(Icon_default, {
										name: "ExternalLink",
										class: "ml-auto size-3.5 shrink-0"
									})
								], 8, ["href"]),
								createVNode("dl", { class: "space-y-4" }, [createVNode("div", null, [createVNode("dt", { class: "text-xs text-muted-foreground" }, toDisplayString(_ctx.$t("Branch")), 1), createVNode("dd", { class: "mt-1 font-medium" }, toDisplayString(item.value.branch), 1)]), createVNode("div", null, [createVNode("dt", { class: "text-xs text-muted-foreground" }, toDisplayString(_ctx.$t("Version")), 1), createVNode("dd", { class: "mt-1" }, [item.value.version ? (openBlock(), createBlock("span", {
									key: 0,
									title: item.value.version,
									class: "cursor-help font-mono text-xs font-medium"
								}, toDisplayString(item.value.version.slice(0, 7)), 9, ["title"])) : (openBlock(), createBlock("span", { key: 1 }, "-"))])])]),
								item.value.error ? (openBlock(), createBlock("div", {
									key: 0,
									class: "rounded-md border border-destructive/20 bg-destructive/5 p-3 text-xs leading-relaxed text-destructive"
								}, toDisplayString(item.value.error), 1)) : createCommentVNode("v-if", true)
							]),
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
									if (_push) _push(ssrRenderComponent(unref(CardTitle_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("README"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("README")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									else return [createVNode(unref(CardTitle_default), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("README")), 1)]),
										_: 1
									})];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(ssrRenderComponent(unref(CardContent_default), null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										if (item.value.readme_html) _push(`<div class="space-y-4 text-sm leading-6 [&amp;_a]:text-primary [&amp;_a]:underline [&amp;_h1]:text-2xl [&amp;_h1]:font-semibold [&amp;_h2]:text-xl [&amp;_h2]:font-semibold [&amp;_h3]:text-lg [&amp;_h3]:font-semibold [&amp;_li]:ml-5 [&amp;_li]:list-disc [&amp;_ol]:space-y-1 [&amp;_p]:text-foreground [&amp;_ul]:space-y-1"${_scopeId}>${item.value.readme_html ?? ""}</div>`);
										else _push(`<p class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("No README available"))}</p>`);
									} else return [item.value.readme_html ? (openBlock(), createBlock("div", {
										key: 0,
										class: "space-y-4 text-sm leading-6 [&_a]:text-primary [&_a]:underline [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_ol]:space-y-1 [&_p]:text-foreground [&_ul]:space-y-1",
										innerHTML: item.value.readme_html
									}, null, 8, ["innerHTML"])) : (openBlock(), createBlock("p", {
										key: 1,
										class: "text-sm text-muted-foreground"
									}, toDisplayString(_ctx.$t("No README available")), 1))];
								}),
								_: 1
							}, _parent, _scopeId));
						} else return [createVNode(unref(CardHeader_default), null, {
							default: withCtx(() => [createVNode(unref(CardTitle_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("README")), 1)]),
								_: 1
							})]),
							_: 1
						}), createVNode(unref(CardContent_default), null, {
							default: withCtx(() => [item.value.readme_html ? (openBlock(), createBlock("div", {
								key: 0,
								class: "space-y-4 text-sm leading-6 [&_a]:text-primary [&_a]:underline [&_h1]:text-2xl [&_h1]:font-semibold [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_ol]:space-y-1 [&_p]:text-foreground [&_ul]:space-y-1",
								innerHTML: item.value.readme_html
							}, null, 8, ["innerHTML"])) : (openBlock(), createBlock("p", {
								key: 1,
								class: "text-sm text-muted-foreground"
							}, toDisplayString(_ctx.$t("No README available")), 1))]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				_push(`</div></div>`);
			} else _push(`<!---->`);
		};
	}
});
// src/client/pages/admin/plugins/marketplace/[pluginId].vue
var _sfc_setup = _pluginId__vue_vue_type_script_setup_true_lang_default.setup;
_pluginId__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/plugins/marketplace/[pluginId].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _pluginId__default = _pluginId__vue_vue_type_script_setup_true_lang_default;
export { _pluginId__default as default };
