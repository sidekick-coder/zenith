import { computed, createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, onMounted, openBlock, ref, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { toast } from "vue-sonner";
import { ArrowDown, ArrowUp, EllipsisVertical, RefreshCw } from "lucide-vue-next";
import { t as $fetch } from "./fetcher-yZEzJCFd.js";
import { n as defineColumns, t as DataTable_default } from "./DataTable-ChR9grG1.js";
import "./card-BCfAjX3T.js";
import { n as Card_default } from "./CardFooter-BBIznYv2.js";
import { t as CardContent_default } from "./CardContent-DTyBQP2Q.js";
import { n as CardHeader_default, r as CardDescription_default, t as CardTitle_default } from "./CardTitle-DG7fwWSZ.js";
import { t as AlertButton_default } from "./AlertButton-BBgG7k8e.js";
import { i as DropdownMenu_default, r as DropdownMenuContent_default, t as DropdownMenuTrigger_default } from "./dropdown-menu--bIx12hm.js";
import { t as Button_default } from "./Button-DhQ05xuy.js";
// src/client/components/PluginMigrations.vue?vue&type=script&setup=true&lang.ts
var PluginMigrations_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "PluginMigrations",
	__ssrInlineRender: true,
	props: { plugin: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const props = __props;
		const migrations = ref([]);
		const loading = ref(false);
		const migratedCount = computed(() => migrations.value.filter((m) => m.status === "executed").length);
		const pendingCount = computed(() => migrations.value.filter((m) => m.status === "pending").length);
		const columns = defineColumns([
			{
				field: "name",
				label: $t("Name")
			},
			{
				field: "status",
				label: $t("Status")
			},
			{
				id: "actions",
				label: "",
				width: 200
			}
		]);
		async function load() {
			loading.value = true;
			const [, data] = await $fetch.try(`/api/migrations?source=${props.plugin.id}`);
			migrations.value = Array.isArray(data) ? data.reverse() : [];
			loading.value = false;
		}
		onMounted(load);
		const operation = ref();
		const loadingMigration = ref(null);
		async function migrateOne(migration) {
			loadingMigration.value = migration.name;
			const [error] = await $fetch.try("/api/migrations/migrate", {
				method: "POST",
				data: {
					source: props.plugin.id,
					name: migration.name,
					steps: 1
				}
			});
			loadingMigration.value = null;
			if (error) return;
			toast.success($t("Migration applied successfully"));
			load();
		}
		async function rollbackOne(migration) {
			loadingMigration.value = migration.name;
			const [error] = await $fetch.try("/api/migrations/rollback", {
				method: "POST",
				data: {
					source: props.plugin.id,
					name: migration.name,
					steps: 1
				}
			});
			loadingMigration.value = null;
			if (error) return;
			toast.success($t("Migration rolled back successfully"));
			load();
		}
		async function freshOne(migration) {
			loadingMigration.value = migration.name;
			const [error] = await $fetch.try("/api/migrations/fresh", {
				method: "POST",
				data: {
					source: props.plugin.id,
					name: migration.name
				}
			});
			loadingMigration.value = null;
			if (error) return;
			toast.success($t("Migration refreshed successfully"));
			load();
		}
		async function up() {
			operation.value = "up";
			const [error] = await $fetch.try("/api/migrations/migrate", {
				method: "POST",
				data: {
					source: props.plugin.id,
					steps: 1
				}
			});
			operation.value = void 0;
			if (error) return;
			toast.success($t("Migration step up applied successfully"));
			load();
		}
		async function down() {
			operation.value = "down";
			const [error] = await $fetch.try("/api/migrations/rollback", {
				method: "POST",
				data: {
					source: props.plugin.id,
					steps: 1
				}
			});
			operation.value = void 0;
			if (error) return;
			toast.success($t("Migration step down applied successfully"));
			load();
		}
		async function rollback() {
			operation.value = "rollback";
			const [error] = await $fetch.try("/api/migrations/rollback", {
				method: "POST",
				data: { source: props.plugin.id }
			});
			operation.value = void 0;
			if (error) return;
			toast.success($t("Migrations rolled back successfully"));
			load();
		}
		async function fresh() {
			operation.value = "fresh";
			const [error] = await $fetch.try("/api/migrations/fresh", {
				method: "POST",
				data: { source: props.plugin.id }
			});
			operation.value = void 0;
			if (error) return;
			toast.success($t("Fresh migrations applied successfully"));
			load();
		}
		async function latest() {
			operation.value = "latest";
			const [error] = await $fetch.try("/api/migrations/migrate", {
				method: "POST",
				data: {
					source: props.plugin.id,
					steps: pendingCount.value
				}
			});
			operation.value = void 0;
			if (error) return;
			toast.success($t("All migrations applied successfully"));
			load();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Card_default), _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(CardHeader_default), { class: "flex justify-end items-center" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="flex-1"${_scopeId}>`);
									_push(ssrRenderComponent(unref(CardTitle_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Migrations"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Migrations")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Run, rollback or reset database migrations for this plugin"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Run, rollback or reset database migrations for this plugin")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(AlertButton_default, {
										loading: operation.value === "latest",
										disabled: !!operation.value || pendingCount.value === 0,
										description: _ctx.$t("This will run all pending migrations"),
										variant: "outline",
										size: "sm",
										class: "bg-green-500 text-white hover:bg-green-600 border-0",
										onConfirm: latest
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Latest"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Latest")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(AlertButton_default, {
										loading: operation.value === "rollback",
										disabled: !!operation.value || migratedCount.value === 0,
										description: _ctx.$t("This will rollback all migrations. This can potentially lead to data loss"),
										variant: "outline",
										size: "sm",
										class: "bg-red-500 text-white hover:bg-red-600 border-0",
										onConfirm: rollback
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Rollback"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Rollback")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(DropdownMenu_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(Button_default, {
															variant: "outline",
															size: "icon",
															disabled: !!operation.value
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(ssrRenderComponent(unref(EllipsisVertical), { class: "size-4" }, null, _parent, _scopeId));
																else return [createVNode(unref(EllipsisVertical), { class: "size-4" })];
															}),
															_: 1
														}, _parent, _scopeId));
														else return [createVNode(Button_default, {
															variant: "outline",
															size: "icon",
															disabled: !!operation.value
														}, {
															default: withCtx(() => [createVNode(unref(EllipsisVertical), { class: "size-4" })]),
															_: 1
														}, 8, ["disabled"])];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(unref(DropdownMenuContent_default), {
													align: "end",
													class: "w-48"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(AlertButton_default, {
																loading: operation.value === "up",
																disabled: !!operation.value,
																description: _ctx.$t("This will run one migration step up"),
																variant: "ghost",
																size: "sm",
																class: "w-full justify-start",
																onConfirm: up
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Up"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Up")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(AlertButton_default, {
																loading: operation.value === "down",
																disabled: !!operation.value,
																description: _ctx.$t("This will run one migration step down"),
																variant: "ghost",
																size: "sm",
																class: "w-full justify-start",
																onConfirm: down
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Down"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Down")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(AlertButton_default, {
																loading: operation.value === "fresh",
																disabled: !!operation.value,
																description: _ctx.$t("This will drop all tables and recreate them. This can potentially lead to data loss"),
																variant: "ghost",
																size: "sm",
																class: "w-full justify-start",
																onConfirm: fresh
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Fresh"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Fresh")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [
															createVNode(AlertButton_default, {
																loading: operation.value === "up",
																disabled: !!operation.value,
																description: _ctx.$t("This will run one migration step up"),
																variant: "ghost",
																size: "sm",
																class: "w-full justify-start",
																onConfirm: up
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Up")), 1)]),
																_: 1
															}, 8, [
																"loading",
																"disabled",
																"description"
															]),
															createVNode(AlertButton_default, {
																loading: operation.value === "down",
																disabled: !!operation.value,
																description: _ctx.$t("This will run one migration step down"),
																variant: "ghost",
																size: "sm",
																class: "w-full justify-start",
																onConfirm: down
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Down")), 1)]),
																_: 1
															}, 8, [
																"loading",
																"disabled",
																"description"
															]),
															createVNode(AlertButton_default, {
																loading: operation.value === "fresh",
																disabled: !!operation.value,
																description: _ctx.$t("This will drop all tables and recreate them. This can potentially lead to data loss"),
																variant: "ghost",
																size: "sm",
																class: "w-full justify-start",
																onConfirm: fresh
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Fresh")), 1)]),
																_: 1
															}, 8, [
																"loading",
																"disabled",
																"description"
															])
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
												default: withCtx(() => [createVNode(Button_default, {
													variant: "outline",
													size: "icon",
													disabled: !!operation.value
												}, {
													default: withCtx(() => [createVNode(unref(EllipsisVertical), { class: "size-4" })]),
													_: 1
												}, 8, ["disabled"])]),
												_: 1
											}), createVNode(unref(DropdownMenuContent_default), {
												align: "end",
												class: "w-48"
											}, {
												default: withCtx(() => [
													createVNode(AlertButton_default, {
														loading: operation.value === "up",
														disabled: !!operation.value,
														description: _ctx.$t("This will run one migration step up"),
														variant: "ghost",
														size: "sm",
														class: "w-full justify-start",
														onConfirm: up
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Up")), 1)]),
														_: 1
													}, 8, [
														"loading",
														"disabled",
														"description"
													]),
													createVNode(AlertButton_default, {
														loading: operation.value === "down",
														disabled: !!operation.value,
														description: _ctx.$t("This will run one migration step down"),
														variant: "ghost",
														size: "sm",
														class: "w-full justify-start",
														onConfirm: down
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Down")), 1)]),
														_: 1
													}, 8, [
														"loading",
														"disabled",
														"description"
													]),
													createVNode(AlertButton_default, {
														loading: operation.value === "fresh",
														disabled: !!operation.value,
														description: _ctx.$t("This will drop all tables and recreate them. This can potentially lead to data loss"),
														variant: "ghost",
														size: "sm",
														class: "w-full justify-start",
														onConfirm: fresh
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Fresh")), 1)]),
														_: 1
													}, 8, [
														"loading",
														"disabled",
														"description"
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode("div", { class: "flex-1" }, [createVNode(unref(CardTitle_default), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Migrations")), 1)]),
										_: 1
									}), createVNode(unref(CardDescription_default), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Run, rollback or reset database migrations for this plugin")), 1)]),
										_: 1
									})]),
									createVNode(AlertButton_default, {
										loading: operation.value === "latest",
										disabled: !!operation.value || pendingCount.value === 0,
										description: _ctx.$t("This will run all pending migrations"),
										variant: "outline",
										size: "sm",
										class: "bg-green-500 text-white hover:bg-green-600 border-0",
										onConfirm: latest
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Latest")), 1)]),
										_: 1
									}, 8, [
										"loading",
										"disabled",
										"description"
									]),
									createVNode(AlertButton_default, {
										loading: operation.value === "rollback",
										disabled: !!operation.value || migratedCount.value === 0,
										description: _ctx.$t("This will rollback all migrations. This can potentially lead to data loss"),
										variant: "outline",
										size: "sm",
										class: "bg-red-500 text-white hover:bg-red-600 border-0",
										onConfirm: rollback
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Rollback")), 1)]),
										_: 1
									}, 8, [
										"loading",
										"disabled",
										"description"
									]),
									createVNode(unref(DropdownMenu_default), null, {
										default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
											default: withCtx(() => [createVNode(Button_default, {
												variant: "outline",
												size: "icon",
												disabled: !!operation.value
											}, {
												default: withCtx(() => [createVNode(unref(EllipsisVertical), { class: "size-4" })]),
												_: 1
											}, 8, ["disabled"])]),
											_: 1
										}), createVNode(unref(DropdownMenuContent_default), {
											align: "end",
											class: "w-48"
										}, {
											default: withCtx(() => [
												createVNode(AlertButton_default, {
													loading: operation.value === "up",
													disabled: !!operation.value,
													description: _ctx.$t("This will run one migration step up"),
													variant: "ghost",
													size: "sm",
													class: "w-full justify-start",
													onConfirm: up
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Up")), 1)]),
													_: 1
												}, 8, [
													"loading",
													"disabled",
													"description"
												]),
												createVNode(AlertButton_default, {
													loading: operation.value === "down",
													disabled: !!operation.value,
													description: _ctx.$t("This will run one migration step down"),
													variant: "ghost",
													size: "sm",
													class: "w-full justify-start",
													onConfirm: down
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Down")), 1)]),
													_: 1
												}, 8, [
													"loading",
													"disabled",
													"description"
												]),
												createVNode(AlertButton_default, {
													loading: operation.value === "fresh",
													disabled: !!operation.value,
													description: _ctx.$t("This will drop all tables and recreate them. This can potentially lead to data loss"),
													variant: "ghost",
													size: "sm",
													class: "w-full justify-start",
													onConfirm: fresh
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Fresh")), 1)]),
													_: 1
												}, 8, [
													"loading",
													"disabled",
													"description"
												])
											]),
											_: 1
										})]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardContent_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(DataTable_default, {
									rows: migrations.value,
									columns: unref(columns),
									loading: loading.value,
									"hide-pagination": ""
								}, {
									"row-actions": withCtx(({ row }, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<div class="flex justify-end"${_scopeId}>`);
											if (row.status === "pending") _push(ssrRenderComponent(AlertButton_default, {
												size: "icon",
												variant: "ghost",
												tooltip: _ctx.$t("Up"),
												disabled: !!operation.value || !!loadingMigration.value,
												loading: loadingMigration.value === row.name,
												description: _ctx.$t("This will apply this migration to the database"),
												onConfirm: ($event) => migrateOne(row)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(unref(ArrowUp), { class: "size-4" }, null, _parent, _scopeId));
													else return [createVNode(unref(ArrowUp), { class: "size-4" })];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											if (row.status === "executed") _push(ssrRenderComponent(AlertButton_default, {
												size: "icon",
												variant: "ghost",
												tooltip: _ctx.$t("Fresh"),
												disabled: !!operation.value || !!loadingMigration.value,
												loading: loadingMigration.value === row.name,
												description: _ctx.$t("This will rollback and re-apply this migration. This can potentially lead to data loss"),
												onConfirm: ($event) => freshOne(row)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(unref(RefreshCw), { class: "size-4" }, null, _parent, _scopeId));
													else return [createVNode(unref(RefreshCw), { class: "size-4" })];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											if (row.status === "executed") _push(ssrRenderComponent(AlertButton_default, {
												size: "icon",
												variant: "ghost",
												tooltip: _ctx.$t("Down"),
												disabled: !!operation.value || !!loadingMigration.value,
												loading: loadingMigration.value === row.name,
												description: _ctx.$t("This will rollback this migration. This can potentially lead to data loss"),
												onConfirm: ($event) => rollbackOne(row)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(unref(ArrowDown), { class: "size-4" }, null, _parent, _scopeId));
													else return [createVNode(unref(ArrowDown), { class: "size-4" })];
												}),
												_: 2
											}, _parent, _scopeId));
											else _push(`<!---->`);
											_push(`</div>`);
										} else return [createVNode("div", { class: "flex justify-end" }, [
											row.status === "pending" ? (openBlock(), createBlock(AlertButton_default, {
												key: 0,
												size: "icon",
												variant: "ghost",
												tooltip: _ctx.$t("Up"),
												disabled: !!operation.value || !!loadingMigration.value,
												loading: loadingMigration.value === row.name,
												description: _ctx.$t("This will apply this migration to the database"),
												onConfirm: ($event) => migrateOne(row)
											}, {
												default: withCtx(() => [createVNode(unref(ArrowUp), { class: "size-4" })]),
												_: 1
											}, 8, [
												"tooltip",
												"disabled",
												"loading",
												"description",
												"onConfirm"
											])) : createCommentVNode("v-if", true),
											row.status === "executed" ? (openBlock(), createBlock(AlertButton_default, {
												key: 1,
												size: "icon",
												variant: "ghost",
												tooltip: _ctx.$t("Fresh"),
												disabled: !!operation.value || !!loadingMigration.value,
												loading: loadingMigration.value === row.name,
												description: _ctx.$t("This will rollback and re-apply this migration. This can potentially lead to data loss"),
												onConfirm: ($event) => freshOne(row)
											}, {
												default: withCtx(() => [createVNode(unref(RefreshCw), { class: "size-4" })]),
												_: 1
											}, 8, [
												"tooltip",
												"disabled",
												"loading",
												"description",
												"onConfirm"
											])) : createCommentVNode("v-if", true),
											row.status === "executed" ? (openBlock(), createBlock(AlertButton_default, {
												key: 2,
												size: "icon",
												variant: "ghost",
												tooltip: _ctx.$t("Down"),
												disabled: !!operation.value || !!loadingMigration.value,
												loading: loadingMigration.value === row.name,
												description: _ctx.$t("This will rollback this migration. This can potentially lead to data loss"),
												onConfirm: ($event) => rollbackOne(row)
											}, {
												default: withCtx(() => [createVNode(unref(ArrowDown), { class: "size-4" })]),
												_: 1
											}, 8, [
												"tooltip",
												"disabled",
												"loading",
												"description",
												"onConfirm"
											])) : createCommentVNode("v-if", true)
										])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(DataTable_default, {
									rows: migrations.value,
									columns: unref(columns),
									loading: loading.value,
									"hide-pagination": ""
								}, {
									"row-actions": withCtx(({ row }) => [createVNode("div", { class: "flex justify-end" }, [
										row.status === "pending" ? (openBlock(), createBlock(AlertButton_default, {
											key: 0,
											size: "icon",
											variant: "ghost",
											tooltip: _ctx.$t("Up"),
											disabled: !!operation.value || !!loadingMigration.value,
											loading: loadingMigration.value === row.name,
											description: _ctx.$t("This will apply this migration to the database"),
											onConfirm: ($event) => migrateOne(row)
										}, {
											default: withCtx(() => [createVNode(unref(ArrowUp), { class: "size-4" })]),
											_: 1
										}, 8, [
											"tooltip",
											"disabled",
											"loading",
											"description",
											"onConfirm"
										])) : createCommentVNode("v-if", true),
										row.status === "executed" ? (openBlock(), createBlock(AlertButton_default, {
											key: 1,
											size: "icon",
											variant: "ghost",
											tooltip: _ctx.$t("Fresh"),
											disabled: !!operation.value || !!loadingMigration.value,
											loading: loadingMigration.value === row.name,
											description: _ctx.$t("This will rollback and re-apply this migration. This can potentially lead to data loss"),
											onConfirm: ($event) => freshOne(row)
										}, {
											default: withCtx(() => [createVNode(unref(RefreshCw), { class: "size-4" })]),
											_: 1
										}, 8, [
											"tooltip",
											"disabled",
											"loading",
											"description",
											"onConfirm"
										])) : createCommentVNode("v-if", true),
										row.status === "executed" ? (openBlock(), createBlock(AlertButton_default, {
											key: 2,
											size: "icon",
											variant: "ghost",
											tooltip: _ctx.$t("Down"),
											disabled: !!operation.value || !!loadingMigration.value,
											loading: loadingMigration.value === row.name,
											description: _ctx.$t("This will rollback this migration. This can potentially lead to data loss"),
											onConfirm: ($event) => rollbackOne(row)
										}, {
											default: withCtx(() => [createVNode(unref(ArrowDown), { class: "size-4" })]),
											_: 1
										}, 8, [
											"tooltip",
											"disabled",
											"loading",
											"description",
											"onConfirm"
										])) : createCommentVNode("v-if", true)
									])]),
									_: 1
								}, 8, [
									"rows",
									"columns",
									"loading"
								])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(CardHeader_default), { class: "flex justify-end items-center" }, {
						default: withCtx(() => [
							createVNode("div", { class: "flex-1" }, [createVNode(unref(CardTitle_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Migrations")), 1)]),
								_: 1
							}), createVNode(unref(CardDescription_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Run, rollback or reset database migrations for this plugin")), 1)]),
								_: 1
							})]),
							createVNode(AlertButton_default, {
								loading: operation.value === "latest",
								disabled: !!operation.value || pendingCount.value === 0,
								description: _ctx.$t("This will run all pending migrations"),
								variant: "outline",
								size: "sm",
								class: "bg-green-500 text-white hover:bg-green-600 border-0",
								onConfirm: latest
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Latest")), 1)]),
								_: 1
							}, 8, [
								"loading",
								"disabled",
								"description"
							]),
							createVNode(AlertButton_default, {
								loading: operation.value === "rollback",
								disabled: !!operation.value || migratedCount.value === 0,
								description: _ctx.$t("This will rollback all migrations. This can potentially lead to data loss"),
								variant: "outline",
								size: "sm",
								class: "bg-red-500 text-white hover:bg-red-600 border-0",
								onConfirm: rollback
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Rollback")), 1)]),
								_: 1
							}, 8, [
								"loading",
								"disabled",
								"description"
							]),
							createVNode(unref(DropdownMenu_default), null, {
								default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
									default: withCtx(() => [createVNode(Button_default, {
										variant: "outline",
										size: "icon",
										disabled: !!operation.value
									}, {
										default: withCtx(() => [createVNode(unref(EllipsisVertical), { class: "size-4" })]),
										_: 1
									}, 8, ["disabled"])]),
									_: 1
								}), createVNode(unref(DropdownMenuContent_default), {
									align: "end",
									class: "w-48"
								}, {
									default: withCtx(() => [
										createVNode(AlertButton_default, {
											loading: operation.value === "up",
											disabled: !!operation.value,
											description: _ctx.$t("This will run one migration step up"),
											variant: "ghost",
											size: "sm",
											class: "w-full justify-start",
											onConfirm: up
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Up")), 1)]),
											_: 1
										}, 8, [
											"loading",
											"disabled",
											"description"
										]),
										createVNode(AlertButton_default, {
											loading: operation.value === "down",
											disabled: !!operation.value,
											description: _ctx.$t("This will run one migration step down"),
											variant: "ghost",
											size: "sm",
											class: "w-full justify-start",
											onConfirm: down
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Down")), 1)]),
											_: 1
										}, 8, [
											"loading",
											"disabled",
											"description"
										]),
										createVNode(AlertButton_default, {
											loading: operation.value === "fresh",
											disabled: !!operation.value,
											description: _ctx.$t("This will drop all tables and recreate them. This can potentially lead to data loss"),
											variant: "ghost",
											size: "sm",
											class: "w-full justify-start",
											onConfirm: fresh
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Fresh")), 1)]),
											_: 1
										}, 8, [
											"loading",
											"disabled",
											"description"
										])
									]),
									_: 1
								})]),
								_: 1
							})
						]),
						_: 1
					}), createVNode(unref(CardContent_default), null, {
						default: withCtx(() => [createVNode(DataTable_default, {
							rows: migrations.value,
							columns: unref(columns),
							loading: loading.value,
							"hide-pagination": ""
						}, {
							"row-actions": withCtx(({ row }) => [createVNode("div", { class: "flex justify-end" }, [
								row.status === "pending" ? (openBlock(), createBlock(AlertButton_default, {
									key: 0,
									size: "icon",
									variant: "ghost",
									tooltip: _ctx.$t("Up"),
									disabled: !!operation.value || !!loadingMigration.value,
									loading: loadingMigration.value === row.name,
									description: _ctx.$t("This will apply this migration to the database"),
									onConfirm: ($event) => migrateOne(row)
								}, {
									default: withCtx(() => [createVNode(unref(ArrowUp), { class: "size-4" })]),
									_: 1
								}, 8, [
									"tooltip",
									"disabled",
									"loading",
									"description",
									"onConfirm"
								])) : createCommentVNode("v-if", true),
								row.status === "executed" ? (openBlock(), createBlock(AlertButton_default, {
									key: 1,
									size: "icon",
									variant: "ghost",
									tooltip: _ctx.$t("Fresh"),
									disabled: !!operation.value || !!loadingMigration.value,
									loading: loadingMigration.value === row.name,
									description: _ctx.$t("This will rollback and re-apply this migration. This can potentially lead to data loss"),
									onConfirm: ($event) => freshOne(row)
								}, {
									default: withCtx(() => [createVNode(unref(RefreshCw), { class: "size-4" })]),
									_: 1
								}, 8, [
									"tooltip",
									"disabled",
									"loading",
									"description",
									"onConfirm"
								])) : createCommentVNode("v-if", true),
								row.status === "executed" ? (openBlock(), createBlock(AlertButton_default, {
									key: 2,
									size: "icon",
									variant: "ghost",
									tooltip: _ctx.$t("Down"),
									disabled: !!operation.value || !!loadingMigration.value,
									loading: loadingMigration.value === row.name,
									description: _ctx.$t("This will rollback this migration. This can potentially lead to data loss"),
									onConfirm: ($event) => rollbackOne(row)
								}, {
									default: withCtx(() => [createVNode(unref(ArrowDown), { class: "size-4" })]),
									_: 1
								}, 8, [
									"tooltip",
									"disabled",
									"loading",
									"description",
									"onConfirm"
								])) : createCommentVNode("v-if", true)
							])]),
							_: 1
						}, 8, [
							"rows",
							"columns",
							"loading"
						])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
		};
	}
});
// src/client/components/PluginMigrations.vue
var _sfc_setup = PluginMigrations_vue_vue_type_script_setup_true_lang_default.setup;
PluginMigrations_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/PluginMigrations.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PluginMigrations_default = PluginMigrations_vue_vue_type_script_setup_true_lang_default;
export { PluginMigrations_default as default };
