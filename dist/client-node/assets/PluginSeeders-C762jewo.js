import { createTextVNode, createVNode, defineComponent, onMounted, ref, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { toast } from "vue-sonner";
import { Play } from "lucide-vue-next";
import { t as $fetch } from "./fetcher-yZEzJCFd.js";
import { n as defineColumns, t as DataTable_default } from "./DataTable-ChR9grG1.js";
import "./card-BCfAjX3T.js";
import { n as Card_default } from "./CardFooter-BBIznYv2.js";
import { t as CardContent_default } from "./CardContent-DTyBQP2Q.js";
import { n as CardHeader_default, r as CardDescription_default, t as CardTitle_default } from "./CardTitle-DG7fwWSZ.js";
import { t as AlertButton_default } from "./AlertButton-BBgG7k8e.js";
// src/client/components/PluginSeeders.vue?vue&type=script&setup=true&lang.ts
var PluginSeeders_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "PluginSeeders",
	__ssrInlineRender: true,
	props: { plugin: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const props = __props;
		const seeders = ref([]);
		const loading = ref(false);
		const runningAll = ref(false);
		const runningSeed = ref(null);
		const columns = defineColumns([
			{
				field: "name",
				label: $t("Name")
			},
			{
				field: "filename",
				label: $t("Filename")
			},
			{
				id: "actions",
				label: "",
				width: 80
			}
		]);
		async function load() {
			loading.value = true;
			const [, data] = await $fetch.try(`/api/seeders?source=${props.plugin.id}`);
			seeders.value = Array.isArray(data) ? data : [];
			loading.value = false;
		}
		onMounted(load);
		async function runAll() {
			runningAll.value = true;
			const [error] = await $fetch.try("/api/seeders/run", {
				method: "POST",
				body: { source: props.plugin.id }
			});
			runningAll.value = false;
			if (error) return;
			toast.success($t("Seeders ran successfully"));
		}
		async function runOne(seeder) {
			runningSeed.value = seeder.name;
			const [error] = await $fetch.try("/api/seeders/run", {
				method: "POST",
				body: {
					source: props.plugin.id,
					names: [seeder.name]
				}
			});
			runningSeed.value = null;
			if (error) return;
			toast.success($t("Seeder ran successfully"));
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
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Seeders"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Seeders")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(CardDescription_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Run database seeders for this plugin"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Run database seeders for this plugin")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</div>`);
									_push(ssrRenderComponent(AlertButton_default, {
										loading: runningAll.value,
										disabled: runningAll.value || !!runningSeed.value,
										description: _ctx.$t("This will run all seeders for this plugin"),
										variant: "outline",
										size: "sm",
										class: "bg-green-500 text-white hover:bg-green-600 border-0",
										onConfirm: runAll
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Run all"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Run all")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [createVNode("div", { class: "flex-1" }, [createVNode(unref(CardTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Seeders")), 1)]),
									_: 1
								}), createVNode(unref(CardDescription_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Run database seeders for this plugin")), 1)]),
									_: 1
								})]), createVNode(AlertButton_default, {
									loading: runningAll.value,
									disabled: runningAll.value || !!runningSeed.value,
									description: _ctx.$t("This will run all seeders for this plugin"),
									variant: "outline",
									size: "sm",
									class: "bg-green-500 text-white hover:bg-green-600 border-0",
									onConfirm: runAll
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Run all")), 1)]),
									_: 1
								}, 8, [
									"loading",
									"disabled",
									"description"
								])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(CardContent_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(DataTable_default, {
									rows: seeders.value,
									columns: unref(columns),
									loading: loading.value,
									"hide-pagination": ""
								}, {
									"row-actions": withCtx(({ row }, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<div class="flex justify-end"${_scopeId}>`);
											_push(ssrRenderComponent(AlertButton_default, {
												size: "icon",
												variant: "ghost",
												tooltip: _ctx.$t("Run"),
												disabled: runningAll.value || !!runningSeed.value,
												loading: runningSeed.value === row.name,
												description: _ctx.$t("This will run this seeder"),
												onConfirm: ($event) => runOne(row)
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(unref(Play), { class: "size-4" }, null, _parent, _scopeId));
													else return [createVNode(unref(Play), { class: "size-4" })];
												}),
												_: 2
											}, _parent, _scopeId));
											_push(`</div>`);
										} else return [createVNode("div", { class: "flex justify-end" }, [createVNode(AlertButton_default, {
											size: "icon",
											variant: "ghost",
											tooltip: _ctx.$t("Run"),
											disabled: runningAll.value || !!runningSeed.value,
											loading: runningSeed.value === row.name,
											description: _ctx.$t("This will run this seeder"),
											onConfirm: ($event) => runOne(row)
										}, {
											default: withCtx(() => [createVNode(unref(Play), { class: "size-4" })]),
											_: 1
										}, 8, [
											"tooltip",
											"disabled",
											"loading",
											"description",
											"onConfirm"
										])])];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(DataTable_default, {
									rows: seeders.value,
									columns: unref(columns),
									loading: loading.value,
									"hide-pagination": ""
								}, {
									"row-actions": withCtx(({ row }) => [createVNode("div", { class: "flex justify-end" }, [createVNode(AlertButton_default, {
										size: "icon",
										variant: "ghost",
										tooltip: _ctx.$t("Run"),
										disabled: runningAll.value || !!runningSeed.value,
										loading: runningSeed.value === row.name,
										description: _ctx.$t("This will run this seeder"),
										onConfirm: ($event) => runOne(row)
									}, {
										default: withCtx(() => [createVNode(unref(Play), { class: "size-4" })]),
										_: 1
									}, 8, [
										"tooltip",
										"disabled",
										"loading",
										"description",
										"onConfirm"
									])])]),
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
						default: withCtx(() => [createVNode("div", { class: "flex-1" }, [createVNode(unref(CardTitle_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Seeders")), 1)]),
							_: 1
						}), createVNode(unref(CardDescription_default), null, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Run database seeders for this plugin")), 1)]),
							_: 1
						})]), createVNode(AlertButton_default, {
							loading: runningAll.value,
							disabled: runningAll.value || !!runningSeed.value,
							description: _ctx.$t("This will run all seeders for this plugin"),
							variant: "outline",
							size: "sm",
							class: "bg-green-500 text-white hover:bg-green-600 border-0",
							onConfirm: runAll
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Run all")), 1)]),
							_: 1
						}, 8, [
							"loading",
							"disabled",
							"description"
						])]),
						_: 1
					}), createVNode(unref(CardContent_default), null, {
						default: withCtx(() => [createVNode(DataTable_default, {
							rows: seeders.value,
							columns: unref(columns),
							loading: loading.value,
							"hide-pagination": ""
						}, {
							"row-actions": withCtx(({ row }) => [createVNode("div", { class: "flex justify-end" }, [createVNode(AlertButton_default, {
								size: "icon",
								variant: "ghost",
								tooltip: _ctx.$t("Run"),
								disabled: runningAll.value || !!runningSeed.value,
								loading: runningSeed.value === row.name,
								description: _ctx.$t("This will run this seeder"),
								onConfirm: ($event) => runOne(row)
							}, {
								default: withCtx(() => [createVNode(unref(Play), { class: "size-4" })]),
								_: 1
							}, 8, [
								"tooltip",
								"disabled",
								"loading",
								"description",
								"onConfirm"
							])])]),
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
// src/client/components/PluginSeeders.vue
var _sfc_setup = PluginSeeders_vue_vue_type_script_setup_true_lang_default.setup;
PluginSeeders_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/PluginSeeders.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PluginSeeders_default = PluginSeeders_vue_vue_type_script_setup_true_lang_default;
export { PluginSeeders_default as default };
