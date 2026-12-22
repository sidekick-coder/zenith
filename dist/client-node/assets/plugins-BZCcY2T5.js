import { computed, createTextVNode, createVNode, defineComponent, onMounted, ref, resolveComponent, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { defineColumns, fetcher, waitForServer } from "@sidekick-coder/zenith-kit/client";
import { PageSubtitle, PageTitle, Switch, ZBtn, ZDataTable, ZIcon } from "@sidekick-coder/zenith-kit/components";
// src/client/pages/admin/plugins/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const items = ref([]);
		const loading = ref(false);
		const states = ref({});
		const columns = defineColumns([
			{
				id: "enabled",
				label: $t("Enabled"),
				field: "enabled",
				class: "w-22"
			},
			{
				id: "name",
				label: $t("Name"),
				field: "name"
			},
			{
				id: "version",
				label: $t("Version"),
				class: "w-20"
			},
			{ id: "actions" }
		]);
		async function load() {
			loading.value = true;
			const [error, response] = await fetcher.try("/api/plugins");
			if (error) {
				loading.value = false;
				return;
			}
			items.value = response.items;
			items.value.sort((a, b) => {
				return Number(b.enabled) - Number(a.enabled);
			});
			states.value = Object.fromEntries(items.value.map((item) => [item.id, item.enabled]));
			setTimeout(() => {
				loading.value = false;
			}, 500);
		}
		onMounted(load);
		const hasPendingChanges = computed(() => items.value.some((item) => {
			return states.value[item.id] !== item.enabled;
		}));
		function setPluginEnabled(id, enabled) {
			states.value[id] = enabled;
		}
		async function apply() {
			const [error] = await fetcher.try("/api/plugins/state", {
				method: "POST",
				data: items.value.map((item) => ({
					id: item.id,
					enable: states.value[item.id]
				}))
			});
			if (error) return;
			waitForServer({ redirectTo: window.location.href });
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_router_link = resolveComponent("router-link");
			_push(`<!--[--><div class="mb-6 flex items-center justify-between"><div>`);
			_push(ssrRenderComponent(unref(PageTitle), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Plugins"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Plugins")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(PageSubtitle), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("View the plugins installed on your system."))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("View the plugins installed on your system.")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="flex gap-x-2">`);
			_push(ssrRenderComponent(unref(ZBtn), {
				variant: "outline",
				size: "icon",
				onClick: load
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(ZIcon), {
						name: "RotateCcw",
						class: { "animate-spin": loading.value }
					}, null, _parent, _scopeId));
					else return [createVNode(unref(ZIcon), {
						name: "RotateCcw",
						class: { "animate-spin": loading.value }
					}, null, 8, ["class"])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(ZBtn), {
				disabled: !hasPendingChanges.value,
				handler: apply
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Apply"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Apply")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(ZBtn), { to: "/admin/plugins/install" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Install"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Install")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(unref(ZDataTable), {
				loading: loading.value,
				"onUpdate:loading": ($event) => loading.value = $event,
				rows: items.value,
				columns: unref(columns)
			}, {
				"row-enabled": withCtx(({ row }, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(Switch), {
						"model-value": states.value[row.id],
						"onUpdate:modelValue": ($event) => setPluginEnabled(row.id, $event)
					}, null, _parent, _scopeId));
					else return [createVNode(unref(Switch), {
						"model-value": states.value[row.id],
						"onUpdate:modelValue": ($event) => setPluginEnabled(row.id, $event)
					}, null, 8, ["model-value", "onUpdate:modelValue"])];
				}),
				"row-name": withCtx(({ row }, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex items-center gap-4"${_scopeId}><div class="bg-primary text-primary-foreground flex items-center justify-center size-10 rounded"${_scopeId}>`);
						_push(ssrRenderComponent(unref(ZIcon), {
							name: row.icon || "Puzzle",
							class: "size-5 inline-block"
						}, null, _parent, _scopeId));
						_push(`</div><div${_scopeId}><div class="font-medium"${_scopeId}>${ssrInterpolate(row.name)}</div><div${_scopeId}>${ssrInterpolate(row.description)}</div></div></div>`);
					} else return [createVNode("div", { class: "flex items-center gap-4" }, [createVNode("div", { class: "bg-primary text-primary-foreground flex items-center justify-center size-10 rounded" }, [createVNode(unref(ZIcon), {
						name: row.icon || "Puzzle",
						class: "size-5 inline-block"
					}, null, 8, ["name"])]), createVNode("div", null, [createVNode("div", { class: "font-medium" }, toDisplayString(row.name), 1), createVNode("div", null, toDisplayString(row.description), 1)])])];
				}),
				"row-version": withCtx(({ row }, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_router_link, {
						to: `/admin/plugins/${row.id}?tab=versions`,
						class: "text-primary hover:underline"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(row.version.slice(0, 4))}`);
							else return [createTextVNode(toDisplayString(row.version.slice(0, 4)), 1)];
						}),
						_: 2
					}, _parent, _scopeId));
					else return [createVNode(_component_router_link, {
						to: `/admin/plugins/${row.id}?tab=versions`,
						class: "text-primary hover:underline"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(row.version.slice(0, 4)), 1)]),
						_: 2
					}, 1032, ["to"])];
				}),
				"row-actions": withCtx(({ row }, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex justify-end gap-2"${_scopeId}>`);
						_push(ssrRenderComponent(unref(ZBtn), {
							to: `/admin/plugins/${row.id}`,
							variant: "ghost",
							size: "icon"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(ZIcon), { name: "Edit" }, null, _parent, _scopeId));
								else return [createVNode(unref(ZIcon), { name: "Edit" })];
							}),
							_: 2
						}, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode("div", { class: "flex justify-end gap-2" }, [createVNode(unref(ZBtn), {
						to: `/admin/plugins/${row.id}`,
						variant: "ghost",
						size: "icon"
					}, {
						default: withCtx(() => [createVNode(unref(ZIcon), { name: "Edit" })]),
						_: 1
					}, 8, ["to"])])];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
});
// src/client/pages/admin/plugins/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/plugins/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var plugins_default = index_vue_vue_type_script_setup_true_lang_default;
export { plugins_default as default };
