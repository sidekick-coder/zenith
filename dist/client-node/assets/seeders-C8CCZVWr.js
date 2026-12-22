import { createTextVNode, createVNode, defineComponent, onMounted, ref, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { toast } from "vue-sonner";
import { Play, RefreshCw } from "lucide-vue-next";
import { t as $fetch } from "./fetcher-yZEzJCFd.js";
import { n as PageTitle_default, t as PageSubtitle_default } from "./PageSubtitle-B7mto3nU.js";
import { n as defineColumns, t as DataTable_default } from "./DataTable-ChR9grG1.js";
import { t as AlertButton_default } from "./AlertButton-BBgG7k8e.js";
import { t as Button_default } from "./Button-DhQ05xuy.js";
import "./input-DLDSGtZ-.js";
import { t as Input_default } from "./Input-CkjtkBjA.js";
// src/client/pages/admin/seeders/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const seeders = ref([]);
		const loading = ref(false);
		const source = ref("");
		const runningAll = ref(false);
		const runningSeed = ref(null);
		const columns = defineColumns([
			{
				field: "name",
				label: $t("Name")
			},
			{
				field: "source",
				label: $t("Source"),
				width: 200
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
			const query = source.value ? `?source=${encodeURIComponent(source.value)}` : "";
			const [, data] = await $fetch.try(`/api/seeders${query}`);
			seeders.value = Array.isArray(data) ? data : [];
			loading.value = false;
		}
		onMounted(load);
		async function runAll() {
			runningAll.value = true;
			const body = {};
			if (source.value) body.source = source.value;
			const [error] = await $fetch.try("/api/seeders/run", {
				method: "POST",
				body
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
					source: seeder.source,
					names: [seeder.name]
				}
			});
			runningSeed.value = null;
			if (error) return;
			toast.success($t("Seeder ran successfully"));
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="mb-6 flex items-center justify-between gap-4"><div>`);
			_push(ssrRenderComponent(PageTitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Seeders"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Seeders")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(PageSubtitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("View and run all database seeders"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("View and run all database seeders")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="flex items-center gap-2">`);
			_push(ssrRenderComponent(unref(Input_default), {
				modelValue: source.value,
				"onUpdate:modelValue": ($event) => source.value = $event,
				placeholder: _ctx.$t("Filter by source"),
				class: "w-48",
				onKeyup: load
			}, null, _parent));
			_push(ssrRenderComponent(Button_default, {
				variant: "outline",
				size: "icon",
				disabled: runningAll.value || !!runningSeed.value,
				onClick: load
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(RefreshCw), { class: ["size-4", { "animate-spin": loading.value }] }, null, _parent, _scopeId));
					else return [createVNode(unref(RefreshCw), { class: ["size-4", { "animate-spin": loading.value }] }, null, 8, ["class"])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(AlertButton_default, {
				loading: runningAll.value,
				disabled: runningAll.value || !!runningSeed.value,
				description: _ctx.$t("This will run all seeders"),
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
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(DataTable_default, {
				rows: seeders.value,
				columns: unref(columns),
				loading: loading.value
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
			}, _parent));
			_push(`<!--]-->`);
		};
	}
});
// src/client/pages/admin/seeders/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/seeders/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var seeders_default = index_vue_vue_type_script_setup_true_lang_default;
export { seeders_default as default };
