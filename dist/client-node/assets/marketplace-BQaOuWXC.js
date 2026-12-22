import { createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, onMounted, openBlock, ref, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, ZButton } from "@sidekick-coder/zenith-kit/components";
import { t as Icon_default } from "./Icon-DEGhzaKD.js";
import { n as PageTitle_default, t as PageSubtitle_default } from "./PageSubtitle-B7mto3nU.js";
import { t as Badge_default } from "./Badge-DnUIUEjg.js";
import { t as $fetch } from "./fetcher-yZEzJCFd.js";
// src/client/pages/admin/plugins/marketplace.vue?vue&type=script&setup=true&lang.ts
var marketplace_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "marketplace",
	__ssrInlineRender: true,
	setup(__props) {
		const items = ref([]);
		const loading = ref(false);
		function pluginPath(item) {
			const id = item.zenithConfig?.id || item.name || item.repository_name || item.repository;
			return `/admin/plugins/marketplace/${encodeURIComponent(id)}`;
		}
		async function load() {
			loading.value = true;
			const [error, response] = await $fetch.try("/api/plugins/marketplace");
			loading.value = false;
			if (error) return;
			items.value = response.items;
		}
		onMounted(load);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="mb-6 flex items-center justify-between"><div>`);
			_push(ssrRenderComponent(PageTitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Plugin marketplace"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Plugin marketplace")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(PageSubtitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Browse plugins available from the marketplace."))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Browse plugins available from the marketplace.")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(unref(ZButton), {
				variant: "outline",
				size: "icon",
				disabled: loading.value,
				onClick: load
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(Icon_default, {
						name: "RotateCcw",
						class: { "animate-spin": loading.value }
					}, null, _parent, _scopeId));
					else return [createVNode(Icon_default, {
						name: "RotateCcw",
						class: { "animate-spin": loading.value }
					}, null, 8, ["class"])];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><!--[-->`);
			ssrRenderList(items.value, (item) => {
				_push(ssrRenderComponent(unref(Card), {
					key: `${item.repository}:${item.branch}`,
					class: "flex flex-col border-muted/80 transition-shadow hover:shadow-md"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(unref(CardHeader), { class: "flex" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="flex flex-1 min-w-0 items-center gap-3"${_scopeId}><div class="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted"${_scopeId}>`);
										_push(ssrRenderComponent(Icon_default, {
											name: "Puzzle",
											class: "size-4 text-muted-foreground"
										}, null, _parent, _scopeId));
										_push(`</div><div class="flex flex-col min-w-0 gap-1"${_scopeId}>`);
										_push(ssrRenderComponent(unref(CardTitle), { class: "truncate" }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(item.name || item.repository_name || item.repository)}`);
												else return [createTextVNode(toDisplayString(item.name || item.repository_name || item.repository), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`<a${ssrRenderAttr("href", item.repository)} target="_blank" rel="noreferrer" class="text-xs text-muted-foreground truncate"${_scopeId}>${ssrInterpolate(item.repository_name || item.repository)}</a></div></div>`);
										_push(ssrRenderComponent(Badge_default, {
											variant: "outline",
											size: "xs",
											class: "h-full"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(item.hash?.slice(0, 7) || "-")}`);
												else return [createTextVNode(toDisplayString(item.hash?.slice(0, 7) || "-"), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
									} else return [createVNode("div", { class: "flex flex-1 min-w-0 items-center gap-3" }, [createVNode("div", { class: "flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted" }, [createVNode(Icon_default, {
										name: "Puzzle",
										class: "size-4 text-muted-foreground"
									})]), createVNode("div", { class: "flex flex-col min-w-0 gap-1" }, [createVNode(unref(CardTitle), { class: "truncate" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(item.name || item.repository_name || item.repository), 1)]),
										_: 2
									}, 1024), createVNode("a", {
										href: item.repository,
										target: "_blank",
										rel: "noreferrer",
										class: "text-xs text-muted-foreground truncate"
									}, toDisplayString(item.repository_name || item.repository), 9, ["href"])])]), createVNode(Badge_default, {
										variant: "outline",
										size: "xs",
										class: "h-full"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(item.hash?.slice(0, 7) || "-"), 1)]),
										_: 2
									}, 1024)];
								}),
								_: 2
							}, _parent, _scopeId));
							_push(ssrRenderComponent(unref(CardContent), null, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div${_scopeId}>${ssrInterpolate(item.description || _ctx.$t("No description available"))}</div>`);
										if (item.error) {
											_push(`<div class="flex gap-2 rounded-md border border-destructive/20 bg-destructive/5 p-2 text-xs leading-relaxed text-destructive"${_scopeId}>`);
											_push(ssrRenderComponent(Icon_default, {
												name: "CircleAlert",
												class: "mt-0.5 size-4 shrink-0"
											}, null, _parent, _scopeId));
											_push(` ${ssrInterpolate(item.error)}</div>`);
										} else _push(`<!---->`);
									} else return [createVNode("div", null, toDisplayString(item.description || _ctx.$t("No description available")), 1), item.error ? (openBlock(), createBlock("div", {
										key: 0,
										class: "flex gap-2 rounded-md border border-destructive/20 bg-destructive/5 p-2 text-xs leading-relaxed text-destructive"
									}, [createVNode(Icon_default, {
										name: "CircleAlert",
										class: "mt-0.5 size-4 shrink-0"
									}), createTextVNode(" " + toDisplayString(item.error), 1)])) : createCommentVNode("v-if", true)];
								}),
								_: 2
							}, _parent, _scopeId));
							_push(ssrRenderComponent(unref(CardFooter), { class: "flex justify-end gap-2" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(unref(ZButton), {
										variant: "outline",
										sm: "sm",
										to: pluginPath(item)
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(Icon_default, {
													name: "Eye",
													class: "size-3.5 shrink-0"
												}, null, _parent, _scopeId));
												_push(` ${ssrInterpolate(_ctx.$t("View"))}`);
											} else return [createVNode(Icon_default, {
												name: "Eye",
												class: "size-3.5 shrink-0"
											}), createTextVNode(" " + toDisplayString(_ctx.$t("View")), 1)];
										}),
										_: 2
									}, _parent, _scopeId));
									else return [createVNode(unref(ZButton), {
										variant: "outline",
										sm: "sm",
										to: pluginPath(item)
									}, {
										default: withCtx(() => [createVNode(Icon_default, {
											name: "Eye",
											class: "size-3.5 shrink-0"
										}), createTextVNode(" " + toDisplayString(_ctx.$t("View")), 1)]),
										_: 1
									}, 8, ["to"])];
								}),
								_: 2
							}, _parent, _scopeId));
						} else return [
							createVNode(unref(CardHeader), { class: "flex" }, {
								default: withCtx(() => [createVNode("div", { class: "flex flex-1 min-w-0 items-center gap-3" }, [createVNode("div", { class: "flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted" }, [createVNode(Icon_default, {
									name: "Puzzle",
									class: "size-4 text-muted-foreground"
								})]), createVNode("div", { class: "flex flex-col min-w-0 gap-1" }, [createVNode(unref(CardTitle), { class: "truncate" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(item.name || item.repository_name || item.repository), 1)]),
									_: 2
								}, 1024), createVNode("a", {
									href: item.repository,
									target: "_blank",
									rel: "noreferrer",
									class: "text-xs text-muted-foreground truncate"
								}, toDisplayString(item.repository_name || item.repository), 9, ["href"])])]), createVNode(Badge_default, {
									variant: "outline",
									size: "xs",
									class: "h-full"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(item.hash?.slice(0, 7) || "-"), 1)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024),
							createVNode(unref(CardContent), null, {
								default: withCtx(() => [createVNode("div", null, toDisplayString(item.description || _ctx.$t("No description available")), 1), item.error ? (openBlock(), createBlock("div", {
									key: 0,
									class: "flex gap-2 rounded-md border border-destructive/20 bg-destructive/5 p-2 text-xs leading-relaxed text-destructive"
								}, [createVNode(Icon_default, {
									name: "CircleAlert",
									class: "mt-0.5 size-4 shrink-0"
								}), createTextVNode(" " + toDisplayString(item.error), 1)])) : createCommentVNode("v-if", true)]),
								_: 2
							}, 1024),
							createVNode(unref(CardFooter), { class: "flex justify-end gap-2" }, {
								default: withCtx(() => [createVNode(unref(ZButton), {
									variant: "outline",
									sm: "sm",
									to: pluginPath(item)
								}, {
									default: withCtx(() => [createVNode(Icon_default, {
										name: "Eye",
										class: "size-3.5 shrink-0"
									}), createTextVNode(" " + toDisplayString(_ctx.$t("View")), 1)]),
									_: 1
								}, 8, ["to"])]),
								_: 2
							}, 1024)
						];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div><!--]-->`);
		};
	}
});
// src/client/pages/admin/plugins/marketplace.vue
var _sfc_setup = marketplace_vue_vue_type_script_setup_true_lang_default.setup;
marketplace_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/plugins/marketplace.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var marketplace_default = marketplace_vue_vue_type_script_setup_true_lang_default;
export { marketplace_default as default };
