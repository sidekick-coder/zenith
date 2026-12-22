import { Fragment, createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, onMounted, openBlock, ref, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { toast } from "vue-sonner";
import { EllipsisVertical } from "lucide-vue-next";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger, Input, PageSubtitle, PageTitle, ZAlert, ZBtn, ZIcon } from "@sidekick-coder/zenith-kit/components";
import { fetcher } from "@sidekick-coder/zenith-kit/client";
import { t as $fetch$1 } from "./fetcher-yZEzJCFd.js";
import { n as defineColumns$1, t as DataTable_default } from "./DataTable-ChR9grG1.js";
import { t as Button_default } from "./Button-DhQ05xuy.js";
import { t as Badge_default } from "./Badge-DnUIUEjg.js";
// src/client/pages/admin/migrations/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const migrations = ref([]);
		const loading = ref(false);
		const source = ref("");
		const operation = ref(null);
		const alertProps = ref({
			open: false,
			title: "",
			description: "",
			handler: () => {}
		});
		const columns = defineColumns$1([
			{
				field: "name",
				label: $t("Name")
			},
			{
				field: "source",
				label: $t("Source")
			},
			{
				id: "status",
				label: $t("Status")
			},
			{
				id: "executedAt",
				label: $t("Executed At"),
				field: (row) => row.executedAt ? $dt(row.executedAt) : $t("N/A"),
				width: 200
			},
			{
				id: "actions",
				label: "",
				width: 150
			}
		]);
		async function load() {
			loading.value = true;
			const query = source.value ? `?source=${encodeURIComponent(source.value)}` : "";
			const [error, data] = await $fetch$1.try(`/api/migrations${query}`);
			if (error) {
				toast.error($t("Failed to load migrations"));
				return;
			}
			const items = Array.isArray(data) ? data : [];
			items.sort((a, b) => {
				if (a.status === "pending" && b.status !== "pending") return -1;
				if (a.status !== "pending" && b.status === "pending") return 1;
				const aDate = a.executedAt ? new Date(a.executedAt).getTime() : 0;
				const bDate = b.executedAt ? new Date(b.executedAt).getTime() : 0;
				if (aDate !== bDate) return bDate - aDate;
				return b.name.localeCompare(a.name);
			});
			migrations.value = items;
			await new Promise((resolve) => setTimeout(resolve, 500));
			loading.value = false;
		}
		async function migrate(data) {
			const [error] = await fetcher.try("/api/migrations/migrate", {
				method: "POST",
				data
			});
			if (error) return;
			await new Promise((resolve) => setTimeout(resolve, 500));
			toast.success($t("Migration applied successfully"));
			load();
		}
		async function rollback(data) {
			const [error] = await $fetch$1.try("/api/migrations/rollback", {
				method: "POST",
				data
			});
			if (error) return;
			await new Promise((resolve) => setTimeout(resolve, 500));
			toast.success($t("Migrations rolled back successfully"));
			load();
		}
		async function fresh(data) {
			const [error] = await $fetch$1.try("/api/migrations/fresh", {
				method: "POST",
				data
			});
			if (error) return;
			await new Promise((resolve) => setTimeout(resolve, 500));
			toast.success($t("Migrations refreshed successfully"));
			load();
		}
		function showAlert(title, description, handler) {
			alertProps.value = {
				open: true,
				title,
				description,
				handler
			};
		}
		onMounted(load);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="mb-6 flex items-center justify-between gap-4"><div>`);
			_push(ssrRenderComponent(unref(PageTitle), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Migrations"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Migrations")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(PageSubtitle), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("View and manage all database migrations"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("View and manage all database migrations")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(unref(ZAlert), {
				open: alertProps.value.open,
				"onUpdate:open": ($event) => alertProps.value.open = $event,
				title: alertProps.value.title,
				description: alertProps.value.description,
				handler: alertProps.value.handler
			}, null, _parent));
			_push(`<div class="flex items-center gap-2">`);
			_push(ssrRenderComponent(unref(Input), {
				modelValue: source.value,
				"onUpdate:modelValue": ($event) => source.value = $event,
				placeholder: _ctx.$t("Filter by source"),
				class: "w-48",
				onKeyup: load
			}, null, _parent));
			_push(ssrRenderComponent(unref(ZBtn), {
				variant: "outline",
				size: "icon",
				disabled: !!operation.value,
				onClick: load
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(ZIcon), {
						name: "RefreshCw",
						class: ["size-4", { "animate-spin": loading.value }]
					}, null, _parent, _scopeId));
					else return [createVNode(unref(ZIcon), {
						name: "RefreshCw",
						class: ["size-4", { "animate-spin": loading.value }]
					}, null, 8, ["class"])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(ZAlert), {
				loading: operation.value === "up",
				disabled: !!operation.value,
				title: _ctx.$t("Apply migration"),
				description: _ctx.$t("This will apply the next pending migration to the database"),
				handler: () => migrate({ limit: 1 })
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(ZBtn), {
						variant: "destructive",
						size: "sm"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(_ctx.$t("up"))}`);
							else return [createTextVNode(toDisplayString(_ctx.$t("up")), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(unref(ZBtn), {
						variant: "destructive",
						size: "sm"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("up")), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(ZAlert), {
				loading: operation.value === "up",
				disabled: !!operation.value,
				title: _ctx.$t("Rollback"),
				description: _ctx.$t("rollback one migration step down. This can potentially lead to data loss"),
				handler: () => rollback({ limit: 1 })
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(ZBtn), {
						variant: "destructive",
						size: "sm"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(_ctx.$t("down"))}`);
							else return [createTextVNode(toDisplayString(_ctx.$t("down")), 1)];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(unref(ZBtn), {
						variant: "destructive",
						size: "sm"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("down")), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(DropdownMenu), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(DropdownMenuTrigger), { "as-child": "" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(Button_default, {
									variant: "outline",
									size: "icon"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(unref(EllipsisVertical), { class: "size-4" }, null, _parent, _scopeId));
										else return [createVNode(unref(EllipsisVertical), { class: "size-4" })];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(Button_default, {
									variant: "outline",
									size: "icon"
								}, {
									default: withCtx(() => [createVNode(unref(EllipsisVertical), { class: "size-4" })]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(DropdownMenuContent), {
							align: "end",
							class: "w-48"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(DropdownMenuGroup), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Migrate all"), _ctx.$t("This will run all pending migrations."), () => migrate()) }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(_ctx.$t("Migrate all"))}`);
													else return [createTextVNode(toDisplayString(_ctx.$t("Migrate all")), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Fresh"), _ctx.$t("This will drop all tables and recreate them. This can potentially lead to data loss"), () => fresh()) }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(_ctx.$t("Fresh all"))}`);
													else return [createTextVNode(toDisplayString(_ctx.$t("Fresh all")), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Rollback"), _ctx.$t("This will drop all tables. This can potentially lead to data loss"), () => rollback()) }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(_ctx.$t("Rollback all"))}`);
													else return [createTextVNode(toDisplayString(_ctx.$t("Rollback all")), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [
											createVNode(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Migrate all"), _ctx.$t("This will run all pending migrations."), () => migrate()) }, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Migrate all")), 1)]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Fresh"), _ctx.$t("This will drop all tables and recreate them. This can potentially lead to data loss"), () => fresh()) }, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Fresh all")), 1)]),
												_: 1
											}, 8, ["onClick"]),
											createVNode(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Rollback"), _ctx.$t("This will drop all tables. This can potentially lead to data loss"), () => rollback()) }, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Rollback all")), 1)]),
												_: 1
											}, 8, ["onClick"])
										];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(DropdownMenuGroup), null, {
									default: withCtx(() => [
										createVNode(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Migrate all"), _ctx.$t("This will run all pending migrations."), () => migrate()) }, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Migrate all")), 1)]),
											_: 1
										}, 8, ["onClick"]),
										createVNode(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Fresh"), _ctx.$t("This will drop all tables and recreate them. This can potentially lead to data loss"), () => fresh()) }, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Fresh all")), 1)]),
											_: 1
										}, 8, ["onClick"]),
										createVNode(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Rollback"), _ctx.$t("This will drop all tables. This can potentially lead to data loss"), () => rollback()) }, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Rollback all")), 1)]),
											_: 1
										}, 8, ["onClick"])
									]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(DropdownMenuTrigger), { "as-child": "" }, {
						default: withCtx(() => [createVNode(Button_default, {
							variant: "outline",
							size: "icon"
						}, {
							default: withCtx(() => [createVNode(unref(EllipsisVertical), { class: "size-4" })]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(DropdownMenuContent), {
						align: "end",
						class: "w-48"
					}, {
						default: withCtx(() => [createVNode(unref(DropdownMenuGroup), null, {
							default: withCtx(() => [
								createVNode(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Migrate all"), _ctx.$t("This will run all pending migrations."), () => migrate()) }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Migrate all")), 1)]),
									_: 1
								}, 8, ["onClick"]),
								createVNode(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Fresh"), _ctx.$t("This will drop all tables and recreate them. This can potentially lead to data loss"), () => fresh()) }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Fresh all")), 1)]),
									_: 1
								}, 8, ["onClick"]),
								createVNode(unref(DropdownMenuItem), { onClick: ($event) => showAlert(_ctx.$t("Rollback"), _ctx.$t("This will drop all tables. This can potentially lead to data loss"), () => rollback()) }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Rollback all")), 1)]),
									_: 1
								}, 8, ["onClick"])
							]),
							_: 1
						})]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(DataTable_default, {
				rows: migrations.value,
				columns: unref(columns),
				loading: loading.value,
				"hide-pagination": ""
			}, {
				"row-status": withCtx(({ row }, _push, _parent, _scopeId) => {
					if (_push) {
						if (row.status === "executed") _push(ssrRenderComponent(Badge_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(row.status)}`);
								else return [createTextVNode(toDisplayString(row.status), 1)];
							}),
							_: 2
						}, _parent, _scopeId));
						else if (row.status === "skipped") _push(ssrRenderComponent(Badge_default, { variant: "outline" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(row.status)}`);
								else return [createTextVNode(toDisplayString(row.status), 1)];
							}),
							_: 2
						}, _parent, _scopeId));
						else _push(ssrRenderComponent(Badge_default, { variant: "secondary" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(row.status)}`);
								else return [createTextVNode(toDisplayString(row.status), 1)];
							}),
							_: 2
						}, _parent, _scopeId));
					} else return [row.status === "executed" ? (openBlock(), createBlock(Badge_default, { key: 0 }, {
						default: withCtx(() => [createTextVNode(toDisplayString(row.status), 1)]),
						_: 2
					}, 1024)) : row.status === "skipped" ? (openBlock(), createBlock(Badge_default, {
						key: 1,
						variant: "outline"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(row.status), 1)]),
						_: 2
					}, 1024)) : (openBlock(), createBlock(Badge_default, {
						key: 2,
						variant: "secondary"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(row.status), 1)]),
						_: 2
					}, 1024))];
				}),
				"row-actions": withCtx(({ row }, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex justify-end"${_scopeId}>`);
						if (row.status === "pending") _push(ssrRenderComponent(unref(ZAlert), {
							title: _ctx.$t("Apply migration"),
							description: _ctx.$t("This will apply this migration to the database"),
							handler: () => migrate({
								name: row.name,
								source: row.source,
								limit: 1
							})
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(ZBtn), {
									size: "icon",
									variant: "ghost"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(ssrRenderComponent(unref(ZIcon), {
											name: "ArrowUp",
											class: "size-4"
										}, null, _parent, _scopeId));
										else return [createVNode(unref(ZIcon), {
											name: "ArrowUp",
											class: "size-4"
										})];
									}),
									_: 2
								}, _parent, _scopeId));
								else return [createVNode(unref(ZBtn), {
									size: "icon",
									variant: "ghost"
								}, {
									default: withCtx(() => [createVNode(unref(ZIcon), {
										name: "ArrowUp",
										class: "size-4"
									})]),
									_: 1
								})];
							}),
							_: 2
						}, _parent, _scopeId));
						else _push(`<!---->`);
						if (row.status === "executed" || row.status === "skipped") {
							_push(`<!--[-->`);
							_push(ssrRenderComponent(unref(ZAlert), {
								size: "icon",
								variant: "ghost",
								title: _ctx.$t("Refresh"),
								description: _ctx.$t("This will rollback and re-apply this migration. This can potentially lead to data loss"),
								handler: () => fresh({
									name: row.name,
									source: row.source,
									limit: 1
								})
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(unref(ZBtn), {
										variant: "ghost",
										size: "icon"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(unref(ZIcon), {
												name: "RefreshCw",
												class: "size-4"
											}, null, _parent, _scopeId));
											else return [createVNode(unref(ZIcon), {
												name: "RefreshCw",
												class: "size-4"
											})];
										}),
										_: 2
									}, _parent, _scopeId));
									else return [createVNode(unref(ZBtn), {
										variant: "ghost",
										size: "icon"
									}, {
										default: withCtx(() => [createVNode(unref(ZIcon), {
											name: "RefreshCw",
											class: "size-4"
										})]),
										_: 1
									})];
								}),
								_: 2
							}, _parent, _scopeId));
							_push(ssrRenderComponent(unref(ZAlert), {
								size: "icon",
								variant: "ghost",
								title: _ctx.$t("Rollback migration"),
								description: _ctx.$t("This will rollback this migration. This can potentially lead to data loss"),
								handler: () => rollback({
									name: row.name,
									source: row.source,
									limit: 1
								})
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(ssrRenderComponent(unref(ZBtn), {
										variant: "ghost",
										size: "icon"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(unref(ZIcon), {
												name: "ArrowDown",
												class: "size-4"
											}, null, _parent, _scopeId));
											else return [createVNode(unref(ZIcon), {
												name: "ArrowDown",
												class: "size-4"
											})];
										}),
										_: 2
									}, _parent, _scopeId));
									else return [createVNode(unref(ZBtn), {
										variant: "ghost",
										size: "icon"
									}, {
										default: withCtx(() => [createVNode(unref(ZIcon), {
											name: "ArrowDown",
											class: "size-4"
										})]),
										_: 1
									})];
								}),
								_: 2
							}, _parent, _scopeId));
							_push(`<!--]-->`);
						} else _push(`<!---->`);
						_push(`</div>`);
					} else return [createVNode("div", { class: "flex justify-end" }, [row.status === "pending" ? (openBlock(), createBlock(unref(ZAlert), {
						key: 0,
						title: _ctx.$t("Apply migration"),
						description: _ctx.$t("This will apply this migration to the database"),
						handler: () => migrate({
							name: row.name,
							source: row.source,
							limit: 1
						})
					}, {
						default: withCtx(() => [createVNode(unref(ZBtn), {
							size: "icon",
							variant: "ghost"
						}, {
							default: withCtx(() => [createVNode(unref(ZIcon), {
								name: "ArrowUp",
								class: "size-4"
							})]),
							_: 1
						})]),
						_: 1
					}, 8, [
						"title",
						"description",
						"handler"
					])) : createCommentVNode("v-if", true), row.status === "executed" || row.status === "skipped" ? (openBlock(), createBlock(Fragment, { key: 1 }, [createVNode(unref(ZAlert), {
						size: "icon",
						variant: "ghost",
						title: _ctx.$t("Refresh"),
						description: _ctx.$t("This will rollback and re-apply this migration. This can potentially lead to data loss"),
						handler: () => fresh({
							name: row.name,
							source: row.source,
							limit: 1
						})
					}, {
						default: withCtx(() => [createVNode(unref(ZBtn), {
							variant: "ghost",
							size: "icon"
						}, {
							default: withCtx(() => [createVNode(unref(ZIcon), {
								name: "RefreshCw",
								class: "size-4"
							})]),
							_: 1
						})]),
						_: 1
					}, 8, [
						"title",
						"description",
						"handler"
					]), createVNode(unref(ZAlert), {
						size: "icon",
						variant: "ghost",
						title: _ctx.$t("Rollback migration"),
						description: _ctx.$t("This will rollback this migration. This can potentially lead to data loss"),
						handler: () => rollback({
							name: row.name,
							source: row.source,
							limit: 1
						})
					}, {
						default: withCtx(() => [createVNode(unref(ZBtn), {
							variant: "ghost",
							size: "icon"
						}, {
							default: withCtx(() => [createVNode(unref(ZIcon), {
								name: "ArrowDown",
								class: "size-4"
							})]),
							_: 1
						})]),
						_: 1
					}, 8, [
						"title",
						"description",
						"handler"
					])], 64)) : createCommentVNode("v-if", true)])];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
});
// src/client/pages/admin/migrations/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/migrations/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var migrations_default = index_vue_vue_type_script_setup_true_lang_default;
export { migrations_default as default };
