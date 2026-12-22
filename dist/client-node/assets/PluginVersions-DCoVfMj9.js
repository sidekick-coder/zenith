import { Fragment, computed, createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, onMounted, openBlock, ref, renderList, toDisplayString, unref, useSSRContext, watch, withCtx } from "vue";
import { ssrInterpolate, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { Check, Download, GitBranch, GitCommit, GitPullRequest, RefreshCw } from "lucide-vue-next";
import { Badge, ZButton, ZPagination } from "@sidekick-coder/zenith-kit/components";
import { waitForServer } from "@sidekick-coder/zenith-kit/client";
import { t as $fetch$1 } from "./fetcher-yZEzJCFd.js";
import "./card-BCfAjX3T.js";
import { n as Card_default } from "./CardFooter-BBIznYv2.js";
import { t as CardContent_default } from "./CardContent-DTyBQP2Q.js";
import { n as CardHeader_default, r as CardDescription_default, t as CardTitle_default } from "./CardTitle-DG7fwWSZ.js";
import { t as AlertButton_default } from "./AlertButton-BBgG7k8e.js";
// src/client/components/PluginVersions.vue?vue&type=script&setup=true&lang.ts
var PluginVersions_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "PluginVersions",
	__ssrInlineRender: true,
	props: { plugin: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const props = __props;
		const branches = computed(() => props.plugin.branches.filter((b) => !!b.branch));
		const version = ref(null);
		const selected = ref();
		const fetching = ref(false);
		const limit = ref(10);
		const offset = ref(0);
		const total = ref(0);
		const page = ref(1);
		const totalPages = ref(0);
		const commits = ref([]);
		const loading = ref(false);
		function isCurrentCommit(c) {
			return c.hash === version.value?.git_commit_hash || c.short_hash === version.value?.git_commit_hash;
		}
		async function loadVersion() {
			const main = branches.value.find((b) => b.main);
			if (main) selected.value = main.branch;
			if (!main && branches.value.length > 0) selected.value = branches.value[0].branch;
			const [error, response] = await $fetch$1.try(`/api/plugins/${props.plugin.id}/version`);
			if (error) return;
			version.value = response;
		}
		async function loadCommits() {
			if (!selected.value) return;
			loading.value = true;
			commits.value = [];
			const query = {
				limit: limit.value,
				offset: offset.value,
				branch: selected.value
			};
			const [error, response] = await $fetch$1.try(`/api/plugins/${props.plugin.id}/git/commits`, { query });
			if (error) {
				loading.value = false;
				return;
			}
			commits.value = response.items;
			page.value = Math.floor(offset.value / limit.value) + 1;
			total.value = response.total;
			totalPages.value = Math.ceil(total.value / limit.value);
			loading.value = false;
		}
		function goToPage(p) {
			page.value = p;
			offset.value = (p - 1) * limit.value;
			loadCommits();
		}
		async function checkout(commit) {
			const [error] = await $fetch$1.try(`/api/plugins/${props.plugin.id}/checkout`, {
				method: "POST",
				data: {
					commit_hash: commit.hash,
					version_channel: selected.value
				}
			});
			if (error) return;
			waitForServer();
		}
		watch(selected, () => {
			offset.value = 0;
			loadCommits();
		});
		onMounted(async () => {
			await loadVersion();
			loadCommits();
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Card_default), _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader_default), { class: "flex items-center justify-between" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex items-center gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(unref(GitCommit), { class: "size-5" }, null, _parent, _scopeId));
									_push(`<div${_scopeId}>`);
									_push(ssrRenderComponent(unref(CardTitle_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Versions"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Versions")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Manage plugin version and channel"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Manage plugin version and channel")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div></div><div class="flex items-center gap-2"${_scopeId}>`);
									_push(ssrRenderComponent(unref(ZButton), {
										variant: "outline",
										size: "icon",
										class: "size-9",
										disabled: loading.value,
										onClick: loadCommits
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(unref(RefreshCw), { class: ["size-4", loading.value ? "animate-spin" : ""] }, null, _parent, _scopeId));
											else return [createVNode(unref(RefreshCw), { class: ["size-4", loading.value ? "animate-spin" : ""] }, null, 8, ["class"])];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(ZButton), {
										variant: "outline",
										disabled: fetching.value,
										to: `/admin/plugins/${props.plugin.id}/update`
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(Download), { class: ["size-4", fetching.value ? "animate-pulse" : ""] }, null, _parent, _scopeId));
												_push(` ${ssrInterpolate(_ctx.$t("Update"))}`);
											} else return [createVNode(unref(Download), { class: ["size-4", fetching.value ? "animate-pulse" : ""] }, null, 8, ["class"]), createTextVNode(" " + toDisplayString(_ctx.$t("Update")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(GitCommit), { class: "size-5" }), createVNode("div", null, [createVNode(unref(CardTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Versions")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Manage plugin version and channel")), 1)]),
									_: 1
								})])]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(ZButton), {
									variant: "outline",
									size: "icon",
									class: "size-9",
									disabled: loading.value,
									onClick: loadCommits
								}, {
									default: withCtx(() => [createVNode(unref(RefreshCw), { class: ["size-4", loading.value ? "animate-spin" : ""] }, null, 8, ["class"])]),
									_: 1
								}, 8, ["disabled"]), createVNode(unref(ZButton), {
									variant: "outline",
									disabled: fetching.value,
									to: `/admin/plugins/${props.plugin.id}/update`
								}, {
									default: withCtx(() => [createVNode(unref(Download), { class: ["size-4", fetching.value ? "animate-pulse" : ""] }, null, 8, ["class"]), createTextVNode(" " + toDisplayString(_ctx.$t("Update")), 1)]),
									_: 1
								}, 8, ["disabled", "to"])])];
							}),
							_: 1
						}, _parent, _scopeId));
						if (!branches.value.length) _push(ssrRenderComponent(unref(CardContent_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<div class="px-4 py-6 text-center text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("No branches declared for this plugin"))}</div>`);
								else return [createVNode("div", { class: "px-4 py-6 text-center text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("No branches declared for this plugin")), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(ssrRenderComponent(unref(CardContent_default), { class: "space-y-4" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex flex-wrap gap-2"${_scopeId}><!--[-->`);
									ssrRenderList(branches.value, (b) => {
										_push(ssrRenderComponent(unref(ZButton), {
											key: b.branch,
											variant: selected.value === b.branch ? "default" : "outline",
											size: "sm",
											onClick: ($event) => selected.value = b.branch
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(GitBranch), { class: "size-3.5" }, null, _parent, _scopeId));
													_push(` ${ssrInterpolate(b.label || b.branch)}`);
												} else return [createVNode(unref(GitBranch), { class: "size-3.5" }), createTextVNode(" " + toDisplayString(b.label || b.branch), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]--></div><div class="rounded-md border divide-y"${_scopeId}>`);
									if (loading.value) _push(`<div class="px-4 py-6 text-center text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("Loading..."))}</div>`);
									else {
										_push(`<!--[-->`);
										if (commits.value.length === 0) _push(`<div class="px-4 py-6 text-center text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("No commits found"))}</div>`);
										else {
											_push(`<!--[-->`);
											ssrRenderList(commits.value, (commit) => {
												_push(`<div class="${ssrRenderClass([isCurrentCommit(commit) ? "bg-primary/5" : "hover:bg-muted/50", "flex items-center justify-between gap-4 px-4 py-3 transition-colors"])}"${_scopeId}><div class="flex items-center gap-3 min-w-0"${_scopeId}><div class="${ssrRenderClass([isCurrentCommit(commit) ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30", "flex items-center justify-center size-5 rounded-full border-2 shrink-0 transition-colors"])}"${_scopeId}>`);
												if (isCurrentCommit(commit)) _push(ssrRenderComponent(unref(Check), { class: "size-3" }, null, _parent, _scopeId));
												else _push(`<!---->`);
												_push(`</div><div class="min-w-0"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
												_push(ssrRenderComponent(unref(Badge), {
													variant: "outline",
													class: "font-mono text-xs shrink-0"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(commit.short_hash)}`);
														else return [createTextVNode(toDisplayString(commit.short_hash), 1)];
													}),
													_: 2
												}, _parent, _scopeId));
												_push(`<span class="text-sm truncate"${_scopeId}>${ssrInterpolate(commit.message)}</span></div><p class="text-xs text-muted-foreground mt-0.5"${_scopeId}>${ssrInterpolate(commit.author_name)} · ${ssrInterpolate(_ctx.$dt(commit.date))}</p></div></div><div class="flex items-center gap-2 shrink-0"${_scopeId}>`);
												if (isCurrentCommit(commit)) _push(ssrRenderComponent(unref(Badge), { variant: "secondary" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(_ctx.$t("Current"))}`);
														else return [createTextVNode(toDisplayString(_ctx.$t("Current")), 1)];
													}),
													_: 2
												}, _parent, _scopeId));
												else _push(`<!---->`);
												if (!isCurrentCommit(commit)) _push(ssrRenderComponent(AlertButton_default, {
													variant: "outline",
													size: "sm",
													title: _ctx.$t("Change version"),
													description: _ctx.$t("Are you sure you want to switch to version :0?", [commit.short_hash]),
													"toast-on-success": "",
													onConfirm: ($event) => checkout(commit)
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(unref(GitPullRequest), { class: "size-3.5" }, null, _parent, _scopeId));
															_push(` ${ssrInterpolate(_ctx.$t("Checkout"))}`);
														} else return [createVNode(unref(GitPullRequest), { class: "size-3.5" }), createTextVNode(" " + toDisplayString(_ctx.$t("Checkout")), 1)];
													}),
													_: 2
												}, _parent, _scopeId));
												else _push(`<!---->`);
												_push(`</div></div>`);
											});
											_push(`<!--]-->`);
										}
										if (totalPages.value > 1) _push(ssrRenderComponent(unref(ZPagination), {
											page: page.value,
											"total-pages": totalPages.value,
											class: "my-4",
											"onUpdate:page": goToPage
										}, null, _parent, _scopeId));
										else _push(`<!---->`);
										_push(`<!--]-->`);
									}
									_push(`</div>`);
								} else return [createVNode("div", { class: "flex flex-wrap gap-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(branches.value, (b) => {
									return openBlock(), createBlock(unref(ZButton), {
										key: b.branch,
										variant: selected.value === b.branch ? "default" : "outline",
										size: "sm",
										onClick: ($event) => selected.value = b.branch
									}, {
										default: withCtx(() => [createVNode(unref(GitBranch), { class: "size-3.5" }), createTextVNode(" " + toDisplayString(b.label || b.branch), 1)]),
										_: 2
									}, 1032, ["variant", "onClick"]);
								}), 128))]), createVNode("div", { class: "rounded-md border divide-y" }, [loading.value ? (openBlock(), createBlock("div", {
									key: 0,
									class: "px-4 py-6 text-center text-sm text-muted-foreground"
								}, toDisplayString(_ctx.$t("Loading...")), 1)) : (openBlock(), createBlock(Fragment, { key: 1 }, [commits.value.length === 0 ? (openBlock(), createBlock("div", {
									key: 0,
									class: "px-4 py-6 text-center text-sm text-muted-foreground"
								}, toDisplayString(_ctx.$t("No commits found")), 1)) : (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(commits.value, (commit) => {
									return openBlock(), createBlock("div", {
										key: commit.hash,
										class: ["flex items-center justify-between gap-4 px-4 py-3 transition-colors", isCurrentCommit(commit) ? "bg-primary/5" : "hover:bg-muted/50"]
									}, [createVNode("div", { class: "flex items-center gap-3 min-w-0" }, [createVNode("div", { class: ["flex items-center justify-center size-5 rounded-full border-2 shrink-0 transition-colors", isCurrentCommit(commit) ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"] }, [isCurrentCommit(commit) ? (openBlock(), createBlock(unref(Check), {
										key: 0,
										class: "size-3"
									})) : createCommentVNode("v-if", true)], 2), createVNode("div", { class: "min-w-0" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Badge), {
										variant: "outline",
										class: "font-mono text-xs shrink-0"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(commit.short_hash), 1)]),
										_: 2
									}, 1024), createVNode("span", { class: "text-sm truncate" }, toDisplayString(commit.message), 1)]), createVNode("p", { class: "text-xs text-muted-foreground mt-0.5" }, toDisplayString(commit.author_name) + " · " + toDisplayString(_ctx.$dt(commit.date)), 1)])]), createVNode("div", { class: "flex items-center gap-2 shrink-0" }, [isCurrentCommit(commit) ? (openBlock(), createBlock(unref(Badge), {
										key: 0,
										variant: "secondary"
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Current")), 1)]),
										_: 1
									})) : createCommentVNode("v-if", true), !isCurrentCommit(commit) ? (openBlock(), createBlock(AlertButton_default, {
										key: 1,
										variant: "outline",
										size: "sm",
										title: _ctx.$t("Change version"),
										description: _ctx.$t("Are you sure you want to switch to version :0?", [commit.short_hash]),
										"toast-on-success": "",
										onConfirm: ($event) => checkout(commit)
									}, {
										default: withCtx(() => [createVNode(unref(GitPullRequest), { class: "size-3.5" }), createTextVNode(" " + toDisplayString(_ctx.$t("Checkout")), 1)]),
										_: 1
									}, 8, [
										"title",
										"description",
										"onConfirm"
									])) : createCommentVNode("v-if", true)])], 2);
								}), 128)), totalPages.value > 1 ? (openBlock(), createBlock(unref(ZPagination), {
									key: 2,
									page: page.value,
									"total-pages": totalPages.value,
									class: "my-4",
									"onUpdate:page": goToPage
								}, null, 8, ["page", "total-pages"])) : createCommentVNode("v-if", true)], 64))])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader_default), { class: "flex items-center justify-between" }, {
						default: withCtx(() => [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(GitCommit), { class: "size-5" }), createVNode("div", null, [createVNode(unref(CardTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Versions")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Manage plugin version and channel")), 1)]),
							_: 1
						})])]), createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(ZButton), {
							variant: "outline",
							size: "icon",
							class: "size-9",
							disabled: loading.value,
							onClick: loadCommits
						}, {
							default: withCtx(() => [createVNode(unref(RefreshCw), { class: ["size-4", loading.value ? "animate-spin" : ""] }, null, 8, ["class"])]),
							_: 1
						}, 8, ["disabled"]), createVNode(unref(ZButton), {
							variant: "outline",
							disabled: fetching.value,
							to: `/admin/plugins/${props.plugin.id}/update`
						}, {
							default: withCtx(() => [createVNode(unref(Download), { class: ["size-4", fetching.value ? "animate-pulse" : ""] }, null, 8, ["class"]), createTextVNode(" " + toDisplayString(_ctx.$t("Update")), 1)]),
							_: 1
						}, 8, ["disabled", "to"])])]),
						_: 1
					}), !branches.value.length ? (openBlock(), createBlock(unref(CardContent_default), { key: 0 }, {
						default: withCtx(() => [createVNode("div", { class: "px-4 py-6 text-center text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("No branches declared for this plugin")), 1)]),
						_: 1
					})) : (openBlock(), createBlock(unref(CardContent_default), {
						key: 1,
						class: "space-y-4"
					}, {
						default: withCtx(() => [createVNode("div", { class: "flex flex-wrap gap-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(branches.value, (b) => {
							return openBlock(), createBlock(unref(ZButton), {
								key: b.branch,
								variant: selected.value === b.branch ? "default" : "outline",
								size: "sm",
								onClick: ($event) => selected.value = b.branch
							}, {
								default: withCtx(() => [createVNode(unref(GitBranch), { class: "size-3.5" }), createTextVNode(" " + toDisplayString(b.label || b.branch), 1)]),
								_: 2
							}, 1032, ["variant", "onClick"]);
						}), 128))]), createVNode("div", { class: "rounded-md border divide-y" }, [loading.value ? (openBlock(), createBlock("div", {
							key: 0,
							class: "px-4 py-6 text-center text-sm text-muted-foreground"
						}, toDisplayString(_ctx.$t("Loading...")), 1)) : (openBlock(), createBlock(Fragment, { key: 1 }, [commits.value.length === 0 ? (openBlock(), createBlock("div", {
							key: 0,
							class: "px-4 py-6 text-center text-sm text-muted-foreground"
						}, toDisplayString(_ctx.$t("No commits found")), 1)) : (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(commits.value, (commit) => {
							return openBlock(), createBlock("div", {
								key: commit.hash,
								class: ["flex items-center justify-between gap-4 px-4 py-3 transition-colors", isCurrentCommit(commit) ? "bg-primary/5" : "hover:bg-muted/50"]
							}, [createVNode("div", { class: "flex items-center gap-3 min-w-0" }, [createVNode("div", { class: ["flex items-center justify-center size-5 rounded-full border-2 shrink-0 transition-colors", isCurrentCommit(commit) ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30"] }, [isCurrentCommit(commit) ? (openBlock(), createBlock(unref(Check), {
								key: 0,
								class: "size-3"
							})) : createCommentVNode("v-if", true)], 2), createVNode("div", { class: "min-w-0" }, [createVNode("div", { class: "flex items-center gap-2" }, [createVNode(unref(Badge), {
								variant: "outline",
								class: "font-mono text-xs shrink-0"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(commit.short_hash), 1)]),
								_: 2
							}, 1024), createVNode("span", { class: "text-sm truncate" }, toDisplayString(commit.message), 1)]), createVNode("p", { class: "text-xs text-muted-foreground mt-0.5" }, toDisplayString(commit.author_name) + " · " + toDisplayString(_ctx.$dt(commit.date)), 1)])]), createVNode("div", { class: "flex items-center gap-2 shrink-0" }, [isCurrentCommit(commit) ? (openBlock(), createBlock(unref(Badge), {
								key: 0,
								variant: "secondary"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Current")), 1)]),
								_: 1
							})) : createCommentVNode("v-if", true), !isCurrentCommit(commit) ? (openBlock(), createBlock(AlertButton_default, {
								key: 1,
								variant: "outline",
								size: "sm",
								title: _ctx.$t("Change version"),
								description: _ctx.$t("Are you sure you want to switch to version :0?", [commit.short_hash]),
								"toast-on-success": "",
								onConfirm: ($event) => checkout(commit)
							}, {
								default: withCtx(() => [createVNode(unref(GitPullRequest), { class: "size-3.5" }), createTextVNode(" " + toDisplayString(_ctx.$t("Checkout")), 1)]),
								_: 1
							}, 8, [
								"title",
								"description",
								"onConfirm"
							])) : createCommentVNode("v-if", true)])], 2);
						}), 128)), totalPages.value > 1 ? (openBlock(), createBlock(unref(ZPagination), {
							key: 2,
							page: page.value,
							"total-pages": totalPages.value,
							class: "my-4",
							"onUpdate:page": goToPage
						}, null, 8, ["page", "total-pages"])) : createCommentVNode("v-if", true)], 64))])]),
						_: 1
					}))];
				}),
				_: 1
			}, _parent));
		};
	}
});
// src/client/components/PluginVersions.vue
var _sfc_setup = PluginVersions_vue_vue_type_script_setup_true_lang_default.setup;
PluginVersions_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/PluginVersions.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PluginVersions_default = PluginVersions_vue_vue_type_script_setup_true_lang_default;
export { PluginVersions_default as default };
