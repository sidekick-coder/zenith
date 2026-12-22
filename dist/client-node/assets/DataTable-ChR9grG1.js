import { Fragment, computed, createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, isRef, mergeModels, mergeProps, onMounted, onServerPrefetch, openBlock, ref, renderList, renderSlot, toDisplayString, unref, useModel, useSSRContext, watch, withCtx, withModifiers } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList, ssrRenderSlot } from "vue/server-renderer";
import { get } from "lodash-es";
import { breakpointsTailwind, reactiveOmit, syncRef, useBreakpoints as useBreakpoints$1, watchDebounced } from "@vueuse/core";
import { Check } from "lucide-vue-next";
import { CheckboxIndicator, CheckboxRoot, useForwardPropsEmits } from "reka-ui";
import { t as cn } from "./utils-BtFfXn2s.js";
import { t as Icon_default } from "./Icon-DEGhzaKD.js";
import { n as fetch_facade_default, t as Select_default } from "./Select-CGXENJrm.js";
import { i as DropdownMenu_default, n as DropdownMenuItem_default, r as DropdownMenuContent_default, t as DropdownMenuTrigger_default } from "./dropdown-menu--bIx12hm.js";
import { n as Button_default } from "./button-CH1TwiDn.js";
import "./card-BCfAjX3T.js";
import { n as Card_default } from "./CardFooter-BBIznYv2.js";
import { t as CardContent_default } from "./CardContent-DTyBQP2Q.js";
import { o as di_default } from "../entry-node.js";
// src/client/components/ui/checkbox/Checkbox.vue?vue&type=script&setup=true&lang.ts
var Checkbox_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Checkbox",
	__ssrInlineRender: true,
	props: {
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		parent: { type: Boolean },
		value: {},
		id: {},
		trueValue: { type: Boolean },
		falseValue: { type: Boolean },
		asChild: { type: Boolean },
		as: { type: [
			String,
			Object,
			Function
		] },
		name: {},
		required: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const delegatedProps = reactiveOmit(props, "class");
		const forwarded = useForwardPropsEmits(delegatedProps, emits);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(CheckboxRoot), mergeProps({ "data-slot": "checkbox" }, unref(forwarded), { class: unref(cn)("peer border-input data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", props.class) }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(CheckboxIndicator), {
						"data-slot": "checkbox-indicator",
						class: "flex items-center justify-center text-current transition-none"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, () => {
								_push(ssrRenderComponent(unref(Check), { class: "size-3.5" }, null, _parent, _scopeId));
							}, _push, _parent, _scopeId);
							else return [renderSlot(_ctx.$slots, "default", {}, () => [createVNode(unref(Check), { class: "size-3.5" })])];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(unref(CheckboxIndicator), {
						"data-slot": "checkbox-indicator",
						class: "flex items-center justify-center text-current transition-none"
					}, {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [createVNode(unref(Check), { class: "size-3.5" })])]),
						_: 3
					})];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/checkbox/Checkbox.vue
var _sfc_setup$11 = Checkbox_vue_vue_type_script_setup_true_lang_default.setup;
Checkbox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/checkbox/Checkbox.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var Checkbox_default = Checkbox_vue_vue_type_script_setup_true_lang_default;
// src/client/components/DataTablePagination.vue?vue&type=script&setup=true&lang.ts
var DataTablePagination_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DataTablePagination",
	__ssrInlineRender: true,
	props: {
		"page": {
			type: Number,
			required: true
		},
		"pageModifiers": {},
		"total": {
			type: Number,
			required: true
		},
		"totalModifiers": {},
		"totalPages": {
			type: Number,
			required: true
		},
		"totalPagesModifiers": {},
		"limit": {
			type: Number,
			required: true
		},
		"limitModifiers": {},
		"limitOptions": {
			type: Array,
			required: false,
			default: () => [
				10,
				20,
				30,
				40,
				50,
				100
			]
		},
		"limitOptionsModifiers": {}
	},
	emits: [
		"update:page",
		"update:total",
		"update:totalPages",
		"update:limit",
		"update:limitOptions"
	],
	setup(__props) {
		const page = useModel(__props, "page");
		const total = useModel(__props, "total");
		const totalPages = useModel(__props, "totalPages");
		const limit = useModel(__props, "limit");
		const limitOptions = useModel(__props, "limitOptions");
		const visiblePages = computed(() => {
			const current = page.value;
			const total = totalPages.value;
			const pages = [];
			if (total <= 3) {
				for (let i = 1; i <= total; i++) pages.push(i);
				return pages;
			}
			let start = Math.max(1, current - 1);
			const end = Math.min(total, start + 2);
			if (end - start < 2) start = Math.max(1, end - 2);
			for (let i = start; i <= end; i++) pages.push(i);
			return pages;
		});
		function createArray(from, to) {
			const arr = [];
			for (let i = from; i <= to; i++) arr.push(i);
			return arr;
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col sm:flex-row items-center justify-between px-2 gap-4" }, _attrs))}><div class="flex-1 text-sm text-muted-foreground order-2 sm:order-1">${ssrInterpolate(_ctx.$t("Showing :0 of :1 rows", [Math.min(limit.value, total.value), total.value]))}</div><div class="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-2 order-1 sm:order-2">`);
			_push(ssrRenderComponent(Select_default, {
				modelValue: limit.value,
				"onUpdate:modelValue": ($event) => limit.value = $event,
				options: limitOptions.value,
				"label-class": "min-w-auto text-xs",
				class: "!h-8"
			}, null, _parent));
			_push(`<div class="flex space-x-2"><!--[-->`);
			ssrRenderList(visiblePages.value, (pageNumber) => {
				_push(ssrRenderComponent(unref(Button_default), {
					key: pageNumber,
					variant: page.value === pageNumber ? "default" : "outline",
					class: "w-8 h-8 p-0 sm:hidden",
					onClick: ($event) => page.value = pageNumber
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(pageNumber)}`);
						else return [createTextVNode(toDisplayString(pageNumber), 1)];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div><div class="flex items-center space-x-2">`);
			_push(ssrRenderComponent(unref(Button_default), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: page.value === 1,
				onClick: ($event) => page.value = 1
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<span class="sr-only"${_scopeId}>${ssrInterpolate(_ctx.$t("Go to first page"))}</span>`);
						_push(ssrRenderComponent(Icon_default, {
							name: "ChevronsLeft",
							class: "w-4 h-4"
						}, null, _parent, _scopeId));
					} else return [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("Go to first page")), 1), createVNode(Icon_default, {
						name: "ChevronsLeft",
						class: "w-4 h-4"
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Button_default), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: page.value === 1,
				onClick: ($event) => page.value = page.value - 1
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<span class="sr-only"${_scopeId}>${ssrInterpolate(_ctx.$t("Go to previous page"))}</span>`);
						_push(ssrRenderComponent(Icon_default, {
							name: "ChevronLeft",
							class: "w-3 h-3 sm:w-4 sm:h-4"
						}, null, _parent, _scopeId));
					} else return [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("Go to previous page")), 1), createVNode(Icon_default, {
						name: "ChevronLeft",
						class: "w-3 h-3 sm:w-4 sm:h-4"
					})];
				}),
				_: 1
			}, _parent));
			if (!visiblePages.value.includes(1) && totalPages.value > 0) _push(ssrRenderComponent(DropdownMenu_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(Button_default), {
									variant: "outline",
									class: "w-8 h-8 p-0"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<span class="sr-only"${_scopeId}>${ssrInterpolate(_ctx.$t("More pages"))}</span>`);
											_push(ssrRenderComponent(Icon_default, {
												name: "MoreHorizontal",
												class: "w-3 h-3 sm:w-4 sm:h-4"
											}, null, _parent, _scopeId));
										} else return [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("More pages")), 1), createVNode(Icon_default, {
											name: "MoreHorizontal",
											class: "w-3 h-3 sm:w-4 sm:h-4"
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(Button_default), {
									variant: "outline",
									class: "w-8 h-8 p-0"
								}, {
									default: withCtx(() => [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("More pages")), 1), createVNode(Icon_default, {
										name: "MoreHorizontal",
										class: "w-3 h-3 sm:w-4 sm:h-4"
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(DropdownMenuContent_default), { class: "max-h-60 overflow-y-auto" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(createArray(1, Math.min(...visiblePages.value) - 1), (p) => {
										_push(ssrRenderComponent(unref(DropdownMenuItem_default), {
											key: p,
											class: "cursor-pointer",
											onClick: ($event) => page.value = p
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(p)}`);
												else return [createTextVNode(toDisplayString(p), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [(openBlock(true), createBlock(Fragment, null, renderList(createArray(1, Math.min(...visiblePages.value) - 1), (p) => {
									return openBlock(), createBlock(unref(DropdownMenuItem_default), {
										key: p,
										class: "cursor-pointer",
										onClick: ($event) => page.value = p
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(p), 1)]),
										_: 2
									}, 1032, ["onClick"]);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
						default: withCtx(() => [createVNode(unref(Button_default), {
							variant: "outline",
							class: "w-8 h-8 p-0"
						}, {
							default: withCtx(() => [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("More pages")), 1), createVNode(Icon_default, {
								name: "MoreHorizontal",
								class: "w-3 h-3 sm:w-4 sm:h-4"
							})]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(DropdownMenuContent_default), { class: "max-h-60 overflow-y-auto" }, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(createArray(1, Math.min(...visiblePages.value) - 1), (p) => {
							return openBlock(), createBlock(unref(DropdownMenuItem_default), {
								key: p,
								class: "cursor-pointer",
								onClick: ($event) => page.value = p
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(p), 1)]),
								_: 2
							}, 1032, ["onClick"]);
						}), 128))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`<!--[-->`);
			ssrRenderList(visiblePages.value, (pageNumber) => {
				_push(ssrRenderComponent(unref(Button_default), {
					key: pageNumber,
					variant: page.value === pageNumber ? "default" : "outline",
					class: "w-8 h-8 p-0 hidden sm:flex",
					onClick: ($event) => page.value = pageNumber
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(pageNumber)}`);
						else return [createTextVNode(toDisplayString(pageNumber), 1)];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]-->`);
			if (!visiblePages.value.includes(totalPages.value) && totalPages.value > 0) _push(ssrRenderComponent(DropdownMenu_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(Button_default), {
									variant: "outline",
									class: "w-8 h-8 p-0"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(`<span class="sr-only"${_scopeId}>${ssrInterpolate(_ctx.$t("More pages"))}</span>`);
											_push(ssrRenderComponent(Icon_default, {
												name: "MoreHorizontal",
												class: "w-3 h-3 sm:w-4 sm:h-4"
											}, null, _parent, _scopeId));
										} else return [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("More pages")), 1), createVNode(Icon_default, {
											name: "MoreHorizontal",
											class: "w-3 h-3 sm:w-4 sm:h-4"
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(Button_default), {
									variant: "outline",
									class: "w-8 h-8 p-0"
								}, {
									default: withCtx(() => [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("More pages")), 1), createVNode(Icon_default, {
										name: "MoreHorizontal",
										class: "w-3 h-3 sm:w-4 sm:h-4"
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(DropdownMenuContent_default), { class: "max-h-60 overflow-y-auto" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<!--[-->`);
									ssrRenderList(createArray(Math.max(...visiblePages.value) + 1, totalPages.value), (p) => {
										_push(ssrRenderComponent(unref(DropdownMenuItem_default), {
											key: p,
											class: "cursor-pointer",
											onClick: ($event) => page.value = p
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) _push(`${ssrInterpolate(p)}`);
												else return [createTextVNode(toDisplayString(p), 1)];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [(openBlock(true), createBlock(Fragment, null, renderList(createArray(Math.max(...visiblePages.value) + 1, totalPages.value), (p) => {
									return openBlock(), createBlock(unref(DropdownMenuItem_default), {
										key: p,
										class: "cursor-pointer",
										onClick: ($event) => page.value = p
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(p), 1)]),
										_: 2
									}, 1032, ["onClick"]);
								}), 128))];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
						default: withCtx(() => [createVNode(unref(Button_default), {
							variant: "outline",
							class: "w-8 h-8 p-0"
						}, {
							default: withCtx(() => [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("More pages")), 1), createVNode(Icon_default, {
								name: "MoreHorizontal",
								class: "w-3 h-3 sm:w-4 sm:h-4"
							})]),
							_: 1
						})]),
						_: 1
					}), createVNode(unref(DropdownMenuContent_default), { class: "max-h-60 overflow-y-auto" }, {
						default: withCtx(() => [(openBlock(true), createBlock(Fragment, null, renderList(createArray(Math.max(...visiblePages.value) + 1, totalPages.value), (p) => {
							return openBlock(), createBlock(unref(DropdownMenuItem_default), {
								key: p,
								class: "cursor-pointer",
								onClick: ($event) => page.value = p
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(p), 1)]),
								_: 2
							}, 1032, ["onClick"]);
						}), 128))]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(ssrRenderComponent(unref(Button_default), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: page.value === totalPages.value || totalPages.value === 0,
				onClick: ($event) => page.value = page.value + 1
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<span class="sr-only"${_scopeId}>${ssrInterpolate(_ctx.$t("Go to next page"))}</span>`);
						_push(ssrRenderComponent(Icon_default, {
							name: "ChevronRight",
							class: "w-3 h-3 sm:w-4 sm:h-4"
						}, null, _parent, _scopeId));
					} else return [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("Go to next page")), 1), createVNode(Icon_default, {
						name: "ChevronRight",
						class: "w-3 h-3 sm:w-4 sm:h-4"
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(Button_default), {
				variant: "outline",
				class: "w-8 h-8 p-0",
				disabled: page.value === totalPages.value || totalPages.value === 0,
				onClick: ($event) => page.value = totalPages.value
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<span class="sr-only"${_scopeId}>${ssrInterpolate(_ctx.$t("Go to last page"))}</span>`);
						_push(ssrRenderComponent(Icon_default, {
							name: "ChevronsRight",
							class: "w-4 h-4"
						}, null, _parent, _scopeId));
					} else return [createVNode("span", { class: "sr-only" }, toDisplayString(_ctx.$t("Go to last page")), 1), createVNode(Icon_default, {
						name: "ChevronsRight",
						class: "w-4 h-4"
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div>`);
		};
	}
});
// src/client/components/DataTablePagination.vue
var _sfc_setup$10 = DataTablePagination_vue_vue_type_script_setup_true_lang_default.setup;
DataTablePagination_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/DataTablePagination.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var DataTablePagination_default = DataTablePagination_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/table/Table.vue?vue&type=script&setup=true&lang.ts
var Table_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Table",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		wrapperClass: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				"data-slot": "table-container",
				class: unref(cn)("relative w-full overflow-auto", props.wrapperClass)
			}, _attrs))}><table data-slot="table" class="${ssrRenderClass(unref(cn)("w-full caption-bottom text-sm", props.class))}">`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</table></div>`);
		};
	}
});
// src/client/components/ui/table/Table.vue
var _sfc_setup$9 = Table_vue_vue_type_script_setup_true_lang_default.setup;
Table_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/table/Table.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var Table_default = Table_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/table/TableBody.vue?vue&type=script&setup=true&lang.ts
var TableBody_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableBody",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<tbody${ssrRenderAttrs(mergeProps({
				"data-slot": "table-body",
				class: unref(cn)("[&_tr:last-child]:border-0", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</tbody>`);
		};
	}
});
// src/client/components/ui/table/TableBody.vue
var _sfc_setup$8 = TableBody_vue_vue_type_script_setup_true_lang_default.setup;
TableBody_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/table/TableBody.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var TableBody_default = TableBody_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/table/TableCaption.vue?vue&type=script&setup=true&lang.ts
var TableCaption_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableCaption",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<caption${ssrRenderAttrs(mergeProps({
				"data-slot": "table-caption",
				class: unref(cn)("text-muted-foreground mt-4 text-sm", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</caption>`);
		};
	}
});
// src/client/components/ui/table/TableCaption.vue
var _sfc_setup$7 = TableCaption_vue_vue_type_script_setup_true_lang_default.setup;
TableCaption_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/table/TableCaption.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// src/client/components/ui/table/TableCell.vue?vue&type=script&setup=true&lang.ts
var TableCell_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableCell",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<td${ssrRenderAttrs(mergeProps({
				"data-slot": "table-cell",
				class: unref(cn)("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</td>`);
		};
	}
});
// src/client/components/ui/table/TableCell.vue
var _sfc_setup$6 = TableCell_vue_vue_type_script_setup_true_lang_default.setup;
TableCell_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/table/TableCell.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var TableCell_default = TableCell_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/table/TableRow.vue?vue&type=script&setup=true&lang.ts
var TableRow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableRow",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<tr${ssrRenderAttrs(mergeProps({
				"data-slot": "table-row",
				class: unref(cn)("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</tr>`);
		};
	}
});
// src/client/components/ui/table/TableRow.vue
var _sfc_setup$5 = TableRow_vue_vue_type_script_setup_true_lang_default.setup;
TableRow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/table/TableRow.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var TableRow_default = TableRow_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/table/TableEmpty.vue?vue&type=script&setup=true&lang.ts
var TableEmpty_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableEmpty",
	__ssrInlineRender: true,
	props: {
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] },
		colspan: { default: 1 }
	},
	setup(__props) {
		const props = __props;
		const delegatedProps = reactiveOmit(props, "class");
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(TableRow_default, _attrs, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(TableCell_default, mergeProps({ class: unref(cn)("p-4 whitespace-nowrap align-middle text-sm text-foreground", props.class) }, unref(delegatedProps)), {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center justify-center py-10"${_scopeId}>`);
								ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
								_push(`</div>`);
							} else return [createVNode("div", { class: "flex items-center justify-center py-10" }, [renderSlot(_ctx.$slots, "default")])];
						}),
						_: 3
					}, _parent, _scopeId));
					else return [createVNode(TableCell_default, mergeProps({ class: unref(cn)("p-4 whitespace-nowrap align-middle text-sm text-foreground", props.class) }, unref(delegatedProps)), {
						default: withCtx(() => [createVNode("div", { class: "flex items-center justify-center py-10" }, [renderSlot(_ctx.$slots, "default")])]),
						_: 3
					}, 16, ["class"])];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/table/TableEmpty.vue
var _sfc_setup$4 = TableEmpty_vue_vue_type_script_setup_true_lang_default.setup;
TableEmpty_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/table/TableEmpty.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/client/components/ui/table/TableFooter.vue?vue&type=script&setup=true&lang.ts
var TableFooter_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableFooter",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<tfoot${ssrRenderAttrs(mergeProps({
				"data-slot": "table-footer",
				class: unref(cn)("bg-muted/50 border-t font-medium [&>tr]:last:border-b-0", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</tfoot>`);
		};
	}
});
// src/client/components/ui/table/TableFooter.vue
var _sfc_setup$3 = TableFooter_vue_vue_type_script_setup_true_lang_default.setup;
TableFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/table/TableFooter.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/client/components/ui/table/TableHead.vue?vue&type=script&setup=true&lang.ts
var TableHead_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableHead",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<th${ssrRenderAttrs(mergeProps({
				"data-slot": "table-head",
				class: unref(cn)("text-muted-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap ", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</th>`);
		};
	}
});
// src/client/components/ui/table/TableHead.vue
var _sfc_setup$2 = TableHead_vue_vue_type_script_setup_true_lang_default.setup;
TableHead_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/table/TableHead.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var TableHead_default = TableHead_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/table/TableHeader.vue?vue&type=script&setup=true&lang.ts
var TableHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TableHeader",
	__ssrInlineRender: true,
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<thead${ssrRenderAttrs(mergeProps({
				"data-slot": "table-header",
				class: unref(cn)("[&_tr]:border-b", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</thead>`);
		};
	}
});
// src/client/components/ui/table/TableHeader.vue
var _sfc_setup$1 = TableHeader_vue_vue_type_script_setup_true_lang_default.setup;
TableHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/table/TableHeader.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var TableHeader_default = TableHeader_vue_vue_type_script_setup_true_lang_default;
// src/client/composables/useBreakpoint.ts
function useBreakpoints() {
	return useBreakpoints$1(breakpointsTailwind);
}
// src/client/composables/useState.ts
function useState(key, options) {
	const refs = di_default.get("state");
	let value = refs[key];
	if (!value && options?.default !== void 0) value = options.default();
	if (value && options?.transform) value = options.transform(value);
	const state = ref(value);
	const update = (newValue) => {
		refs[key] = newValue;
		di_default.set("state", refs);
	};
	watch(state, update, { deep: true });
	return computed({
		get: () => state.value,
		set: (newValue) => {
			state.value = newValue;
			update(newValue);
		}
	});
}
// src/client/composables/useFetchPagination.ts
var hydrated = /* @__PURE__ */ new Set();
function useFetchPagination(url, options = {}) {
	const key = options.key || url;
	const response = useState(key, { default: () => ({
		items: [],
		page: 1,
		total: 0,
		total_pages: 1
	}) });
	const loading = ref(false);
	const page = computed({
		get: () => response.value.page,
		set: (value) => {
			response.value.page = value;
		}
	});
	const query = ref(JSON.parse(JSON.stringify(options.query || {})));
	const limit = ref(options.limit || 10);
	const total = computed(() => response.value.total);
	const totalPages = computed(() => response.value.total_pages);
	const items = computed(() => {
		let items = Array.isArray(response.value.items) ? response.value.items : [];
		if (options.refine) items = options.refine(items);
		if (options.serialize) return items.map((i) => options.serialize(i));
		return items;
	});
	async function load() {
		if (loading.value) return;
		loading.value = true;
		const params = JSON.parse(JSON.stringify({
			page: page.value,
			limit: limit.value,
			...query.value
		}));
		const [error, result] = await fetch_facade_default.try(url, {
			method: "GET",
			query: params
		});
		if (error) {
			loading.value = false;
			console.error(error);
			return;
		}
		response.value = result;
		loading.value = false;
	}
	async function reset() {
		if (page.value === 1) {
			await load();
			return;
		}
		page.value = 1;
	}
	function onQueryChange(newData, oldData) {
		if (!(JSON.stringify(newData) === JSON.stringify(oldData))) reset();
	}
	watch([page, limit], load);
	watchDebounced(() => JSON.parse(JSON.stringify(query.value)), onQueryChange, { debounce: options.debounce || 1e3 });
	if (options.immediate !== false) {
		onMounted(async () => {
			if (!hydrated.has(key) && items.value.length) {
				hydrated.add(key);
				return;
			}
			hydrated.add(key);
			await load();
		});
		onServerPrefetch(async () => {
			if (!items.value.length) await load();
		});
	}
	return {
		page,
		limit,
		total,
		totalPages,
		items,
		loading,
		load,
		reset,
		query
	};
}
// src/client/components/DataTable.vue?vue&type=script&setup=true&lang.ts
function defineColumns(columns) {
	return columns;
}
var DataTable_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "DataTable",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		selection: {
			type: String,
			default: null
		},
		class: {
			type: String,
			default: ""
		},
		rowClass: {
			type: [String, Function],
			default: ""
		},
		rowStyle: {
			type: [Object, Function],
			default: () => ({})
		},
		rowKey: {
			type: [String, Function],
			default: null
		},
		filter: {
			type: Function,
			default: () => true
		},
		noMobile: {
			type: Boolean,
			default: false
		},
		hidePagination: {
			type: Boolean,
			default: false
		},
		fetch: {
			type: String,
			default: null
		},
		serialize: {
			type: Function,
			default: (row) => row
		},
		refine: {
			type: Function,
			default: null
		}
	}, {
		"columns": {
			type: Array,
			default: () => []
		},
		"columnsModifiers": {},
		"selected": {
			type: Array,
			default: () => []
		},
		"selectedModifiers": {},
		"fetchQuery": {
			type: Object,
			default: () => ({})
		},
		"fetchQueryModifiers": {},
		"page": {
			type: Number,
			default: 1
		},
		"pageModifiers": {},
		"totalPages": {
			type: Number,
			default: 1
		},
		"totalPagesModifiers": {},
		"total": {
			type: Number,
			default: 0
		},
		"totalModifiers": {},
		"limit": {
			type: Number,
			default: 10
		},
		"limitModifiers": {},
		"rows": {
			type: Array,
			default: () => []
		},
		"rowsModifiers": {},
		"loading": {
			type: Boolean,
			default: false
		},
		"loadingModifiers": {},
		"breakpoint": {
			type: String,
			default: "sm"
		},
		"breakpointModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["click:row", "dblclick:row"], [
		"update:columns",
		"update:selected",
		"update:fetchQuery",
		"update:page",
		"update:totalPages",
		"update:total",
		"update:limit",
		"update:rows",
		"update:loading",
		"update:breakpoint"
	]),
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const columns = useModel(__props, "columns");
		const selected = useModel(__props, "selected");
		const fetchQuery = useModel(__props, "fetchQuery");
		let innerRows = ref([]);
		let innerPage = ref(1);
		let innerTotalPages = ref(1);
		let innerTotal = ref(0);
		let innerLimit = ref(10);
		let innerLoad = async () => {};
		let innerReset = async () => {};
		const pageModel = useModel(__props, "page");
		const totalPagesModel = useModel(__props, "totalPages");
		const totalModel = useModel(__props, "total");
		const limitModel = useModel(__props, "limit");
		const rowsModel = useModel(__props, "rows");
		const loading = useModel(__props, "loading");
		const breakpoint = useModel(__props, "breakpoint");
		const isBreak = useBreakpoints().smaller(breakpoint);
		const shouldBreak = computed(() => {
			if (props.noMobile) return false;
			return isBreak.value;
		});
		if (props.fetch) {
			const pagination = useFetchPagination(props.fetch, {
				serialize: props.serialize,
				refine: props.refine,
				limit: limitModel.value,
				query: fetchQuery.value
			});
			innerRows = pagination.items;
			innerPage = pagination.page;
			innerTotalPages = pagination.totalPages;
			innerTotal = pagination.total;
			innerLimit = pagination.limit;
			innerLoad = pagination.load;
			innerReset = pagination.reset;
			syncRef(loading, pagination.loading);
			syncRef(fetchQuery, pagination.query);
		}
		if (!props.fetch) {
			innerRows = rowsModel;
			innerPage = pageModel;
			innerTotalPages = totalPagesModel;
			innerTotal = totalModel;
			innerLimit = limitModel;
		}
		function findKey(row) {
			if (typeof props.rowKey === "function") return props.rowKey(row);
			if (typeof props.rowKey === "string") return get(row, props.rowKey, "");
			return null;
		}
		function findValue(row, column) {
			if (typeof column.field === "function") return column.field(row);
			if (column.field) return get(row, column.field, "");
			return "";
		}
		function findRowClass(row) {
			if (typeof props.rowClass === "function") return props.rowClass(row);
			if (typeof props.rowClass === "string") return props.rowClass;
			return "";
		}
		function findRowStyle(row) {
			if (typeof props.rowStyle === "function") return props.rowStyle(row);
			if (typeof props.rowStyle === "object") return props.rowStyle;
			return {};
		}
		function isSelected(row) {
			const key = findKey(row);
			if (key) return selected.value.some((i) => findKey(i) === key);
			if (props.selection === "single") return selected.value[0] === row;
			if (props.selection === "multiple") return selected.value.includes(row);
			return false;
		}
		function select(row) {
			if (props.selection === "single") {
				selected.value = [row];
				return;
			}
			if (props.selection === "multiple" && !isSelected(row)) selected.value.push(row);
		}
		function unselect(row) {
			const key = findKey(row);
			if (key) {
				selected.value = selected.value.filter((i) => findKey(i) !== key);
				return;
			}
			if (props.selection === "single") selected.value = [];
			if (props.selection === "multiple" && isSelected(row)) selected.value = selected.value.filter((i) => i !== row);
		}
		function toggle(row) {
			if (isSelected(row)) return unselect(row);
			select(row);
		}
		function selectAll() {
			if (props.rowKey) {
				const newSelected = innerRows.value.filter((r) => !selected.value.some((s) => findKey(r) === findKey(s)));
				selected.value = [...selected.value, ...newSelected];
				return;
			}
			const newSelected = innerRows.value.filter((r) => !selected.value.includes(r));
			selected.value = [...selected.value, ...newSelected];
		}
		function unselectAll() {
			if (props.rowKey) {
				selected.value = selected.value.filter((s) => !innerRows.value.some((r) => findKey(r) === findKey(s)));
				return;
			}
			selected.value = selected.value.filter((s) => !innerRows.value.includes(s));
		}
		function toggleAll() {
			if (innerRows.value.every(isSelected)) return unselectAll();
			selectAll();
		}
		function onClick(item) {
			emit("click:row", item);
		}
		__expose({
			load: innerLoad,
			reset: innerReset
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><!-- Desktop Table View -->`);
			if (!shouldBreak.value) _push(ssrRenderComponent(unref(Table_default), mergeProps({ "wrapper-class": unref(cn)("border rounded-lg", props.class, loading.value ? "opacity-50 pointer-events-none" : "") }, _ctx.$attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(TableHeader_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(TableRow_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												if (props.selection === "multiple") _push(ssrRenderComponent(unref(TableHead_default), {
													class: "w-10 text-center p-0",
													style: { height: "var(--datatable-th-height, 3rem)" }
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(ssrRenderComponent(Checkbox_default, {
															class: "translate-y-0.5",
															"model-value": selected.value.length === unref(innerRows).length && unref(innerRows).length > 0,
															indeterminate: selected.value.length > 0 && selected.value.length < unref(innerRows).length,
															onClick: toggleAll
														}, null, _parent, _scopeId));
														else return [createVNode(Checkbox_default, {
															class: "translate-y-0.5",
															"model-value": selected.value.length === unref(innerRows).length && unref(innerRows).length > 0,
															indeterminate: selected.value.length > 0 && selected.value.length < unref(innerRows).length,
															onClick: withModifiers(toggleAll, ["stop"])
														}, null, 8, ["model-value", "indeterminate"])];
													}),
													_: 1
												}, _parent, _scopeId));
												else _push(`<!---->`);
												_push(`<!--[-->`);
												ssrRenderList(columns.value, (c) => {
													_push(ssrRenderComponent(unref(TableHead_default), {
														key: c.id,
														style: {
															width: c.width ? c.width + "px" : "auto",
															height: "var(--datatable-th-height, 3rem)"
														}
													}, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) ssrRenderSlot(_ctx.$slots, `header-${c.id}`, { column: c }, () => {
																_push(`${ssrInterpolate(c.label)}`);
															}, _push, _parent, _scopeId);
															else return [renderSlot(_ctx.$slots, `header-${c.id}`, { column: c }, () => [createTextVNode(toDisplayString(c.label), 1)])];
														}),
														_: 2
													}, _parent, _scopeId));
												});
												_push(`<!--]-->`);
											} else return [props.selection === "multiple" ? (openBlock(), createBlock(unref(TableHead_default), {
												key: 0,
												class: "w-10 text-center p-0",
												style: { height: "var(--datatable-th-height, 3rem)" }
											}, {
												default: withCtx(() => [createVNode(Checkbox_default, {
													class: "translate-y-0.5",
													"model-value": selected.value.length === unref(innerRows).length && unref(innerRows).length > 0,
													indeterminate: selected.value.length > 0 && selected.value.length < unref(innerRows).length,
													onClick: withModifiers(toggleAll, ["stop"])
												}, null, 8, ["model-value", "indeterminate"])]),
												_: 1
											})) : createCommentVNode("v-if", true), (openBlock(true), createBlock(Fragment, null, renderList(columns.value, (c) => {
												return openBlock(), createBlock(unref(TableHead_default), {
													key: c.id,
													style: {
														width: c.width ? c.width + "px" : "auto",
														height: "var(--datatable-th-height, 3rem)"
													}
												}, {
													default: withCtx(() => [renderSlot(_ctx.$slots, `header-${c.id}`, { column: c }, () => [createTextVNode(toDisplayString(c.label), 1)])]),
													_: 2
												}, 1032, ["style"]);
											}), 128))];
										}),
										_: 3
									}, _parent, _scopeId));
									if (loading.value) _push(ssrRenderComponent(unref(TableRow_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(unref(TableCell_default), {
												colspan: columns.value.length + (props.selection ? 1 : 0),
												class: "p-0"
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`<div class="h-1 bg-primary w-full animate-pulse"${_scopeId}></div>`);
													else return [createVNode("div", { class: "h-1 bg-primary w-full animate-pulse" })];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(unref(TableCell_default), {
												colspan: columns.value.length + (props.selection ? 1 : 0),
												class: "p-0"
											}, {
												default: withCtx(() => [createVNode("div", { class: "h-1 bg-primary w-full animate-pulse" })]),
												_: 1
											}, 8, ["colspan"])];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(`<!---->`);
								} else return [createVNode(unref(TableRow_default), null, {
									default: withCtx(() => [props.selection === "multiple" ? (openBlock(), createBlock(unref(TableHead_default), {
										key: 0,
										class: "w-10 text-center p-0",
										style: { height: "var(--datatable-th-height, 3rem)" }
									}, {
										default: withCtx(() => [createVNode(Checkbox_default, {
											class: "translate-y-0.5",
											"model-value": selected.value.length === unref(innerRows).length && unref(innerRows).length > 0,
											indeterminate: selected.value.length > 0 && selected.value.length < unref(innerRows).length,
											onClick: withModifiers(toggleAll, ["stop"])
										}, null, 8, ["model-value", "indeterminate"])]),
										_: 1
									})) : createCommentVNode("v-if", true), (openBlock(true), createBlock(Fragment, null, renderList(columns.value, (c) => {
										return openBlock(), createBlock(unref(TableHead_default), {
											key: c.id,
											style: {
												width: c.width ? c.width + "px" : "auto",
												height: "var(--datatable-th-height, 3rem)"
											}
										}, {
											default: withCtx(() => [renderSlot(_ctx.$slots, `header-${c.id}`, { column: c }, () => [createTextVNode(toDisplayString(c.label), 1)])]),
											_: 2
										}, 1032, ["style"]);
									}), 128))]),
									_: 3
								}), loading.value ? (openBlock(), createBlock(unref(TableRow_default), { key: 0 }, {
									default: withCtx(() => [createVNode(unref(TableCell_default), {
										colspan: columns.value.length + (props.selection ? 1 : 0),
										class: "p-0"
									}, {
										default: withCtx(() => [createVNode("div", { class: "h-1 bg-primary w-full animate-pulse" })]),
										_: 1
									}, 8, ["colspan"])]),
									_: 1
								})) : createCommentVNode("v-if", true)];
							}),
							_: 3
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(TableBody_default), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									if (unref(innerRows).length === 0) _push(ssrRenderComponent(unref(TableRow_default), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(ssrRenderComponent(unref(TableCell_default), {
												colspan: columns.value.length + (props.selection ? 1 : 0),
												class: "text-center",
												style: { height: "var(--datatable-td-height, 3rem)" }
											}, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(loading.value ? _ctx.$t("Loading...") : _ctx.$t("No data available"))}`);
													else return [createTextVNode(toDisplayString(loading.value ? _ctx.$t("Loading...") : _ctx.$t("No data available")), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
											else return [createVNode(unref(TableCell_default), {
												colspan: columns.value.length + (props.selection ? 1 : 0),
												class: "text-center",
												style: { height: "var(--datatable-td-height, 3rem)" }
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(loading.value ? _ctx.$t("Loading...") : _ctx.$t("No data available")), 1)]),
												_: 1
											}, 8, ["colspan"])];
										}),
										_: 1
									}, _parent, _scopeId));
									else _push(`<!---->`);
									_push(`<!--[-->`);
									ssrRenderList(unref(innerRows).filter(__props.filter), (row) => {
										_push(ssrRenderComponent(unref(TableRow_default), {
											key: row.id,
											"data-state": isSelected(row) ? "selected" : void 0,
											class: unref(cn)("hover:bg-muted/20 ", findRowClass(row)),
											style: findRowStyle(row),
											onClick: ($event) => onClick(row),
											onDblclick: ($event) => emit("dblclick:row", row.original)
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													if (props.selection) _push(ssrRenderComponent(unref(TableCell_default), { class: "w-10 text-center p-0" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(ssrRenderComponent(Checkbox_default, {
																class: "translate-y-0.5",
																"model-value": isSelected(row),
																onClick: ($event) => toggle(row)
															}, null, _parent, _scopeId));
															else return [createVNode(Checkbox_default, {
																class: "translate-y-0.5",
																"model-value": isSelected(row),
																onClick: withModifiers(($event) => toggle(row), ["stop"])
															}, null, 8, ["model-value", "onClick"])];
														}),
														_: 2
													}, _parent, _scopeId));
													else _push(`<!---->`);
													_push(`<!--[-->`);
													ssrRenderList(columns.value, (c) => {
														_push(ssrRenderComponent(unref(TableCell_default), {
															key: c.id,
															style: {
																width: c.width ? c.width + "px" : "auto",
																height: "var(--datatable-td-height, 3rem)"
															},
															class: "whitespace-normal"
														}, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) ssrRenderSlot(_ctx.$slots, `row-${c.id}`, {
																	column: c,
																	row
																}, () => {
																	_push(`${ssrInterpolate(findValue(row, c))}`);
																}, _push, _parent, _scopeId);
																else return [renderSlot(_ctx.$slots, `row-${c.id}`, {
																	column: c,
																	row
																}, () => [createTextVNode(toDisplayString(findValue(row, c)), 1)])];
															}),
															_: 2
														}, _parent, _scopeId));
													});
													_push(`<!--]-->`);
												} else return [props.selection ? (openBlock(), createBlock(unref(TableCell_default), {
													key: 0,
													class: "w-10 text-center p-0"
												}, {
													default: withCtx(() => [createVNode(Checkbox_default, {
														class: "translate-y-0.5",
														"model-value": isSelected(row),
														onClick: withModifiers(($event) => toggle(row), ["stop"])
													}, null, 8, ["model-value", "onClick"])]),
													_: 2
												}, 1024)) : createCommentVNode("v-if", true), (openBlock(true), createBlock(Fragment, null, renderList(columns.value, (c) => {
													return openBlock(), createBlock(unref(TableCell_default), {
														key: c.id,
														style: {
															width: c.width ? c.width + "px" : "auto",
															height: "var(--datatable-td-height, 3rem)"
														},
														class: "whitespace-normal"
													}, {
														default: withCtx(() => [renderSlot(_ctx.$slots, `row-${c.id}`, {
															column: c,
															row
														}, () => [createTextVNode(toDisplayString(findValue(row, c)), 1)])]),
														_: 2
													}, 1032, ["style"]);
												}), 128))];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]-->`);
								} else return [unref(innerRows).length === 0 ? (openBlock(), createBlock(unref(TableRow_default), { key: 0 }, {
									default: withCtx(() => [createVNode(unref(TableCell_default), {
										colspan: columns.value.length + (props.selection ? 1 : 0),
										class: "text-center",
										style: { height: "var(--datatable-td-height, 3rem)" }
									}, {
										default: withCtx(() => [createTextVNode(toDisplayString(loading.value ? _ctx.$t("Loading...") : _ctx.$t("No data available")), 1)]),
										_: 1
									}, 8, ["colspan"])]),
									_: 1
								})) : createCommentVNode("v-if", true), (openBlock(true), createBlock(Fragment, null, renderList(unref(innerRows).filter(__props.filter), (row) => {
									return openBlock(), createBlock(unref(TableRow_default), {
										key: row.id,
										"data-state": isSelected(row) ? "selected" : void 0,
										class: unref(cn)("hover:bg-muted/20 ", findRowClass(row)),
										style: findRowStyle(row),
										onClick: ($event) => onClick(row),
										onDblclick: ($event) => emit("dblclick:row", row.original)
									}, {
										default: withCtx(() => [props.selection ? (openBlock(), createBlock(unref(TableCell_default), {
											key: 0,
											class: "w-10 text-center p-0"
										}, {
											default: withCtx(() => [createVNode(Checkbox_default, {
												class: "translate-y-0.5",
												"model-value": isSelected(row),
												onClick: withModifiers(($event) => toggle(row), ["stop"])
											}, null, 8, ["model-value", "onClick"])]),
											_: 2
										}, 1024)) : createCommentVNode("v-if", true), (openBlock(true), createBlock(Fragment, null, renderList(columns.value, (c) => {
											return openBlock(), createBlock(unref(TableCell_default), {
												key: c.id,
												style: {
													width: c.width ? c.width + "px" : "auto",
													height: "var(--datatable-td-height, 3rem)"
												},
												class: "whitespace-normal"
											}, {
												default: withCtx(() => [renderSlot(_ctx.$slots, `row-${c.id}`, {
													column: c,
													row
												}, () => [createTextVNode(toDisplayString(findValue(row, c)), 1)])]),
												_: 2
											}, 1032, ["style"]);
										}), 128))]),
										_: 2
									}, 1032, [
										"data-state",
										"class",
										"style",
										"onClick",
										"onDblclick"
									]);
								}), 128))];
							}),
							_: 3
						}, _parent, _scopeId));
					} else return [createVNode(unref(TableHeader_default), null, {
						default: withCtx(() => [createVNode(unref(TableRow_default), null, {
							default: withCtx(() => [props.selection === "multiple" ? (openBlock(), createBlock(unref(TableHead_default), {
								key: 0,
								class: "w-10 text-center p-0",
								style: { height: "var(--datatable-th-height, 3rem)" }
							}, {
								default: withCtx(() => [createVNode(Checkbox_default, {
									class: "translate-y-0.5",
									"model-value": selected.value.length === unref(innerRows).length && unref(innerRows).length > 0,
									indeterminate: selected.value.length > 0 && selected.value.length < unref(innerRows).length,
									onClick: withModifiers(toggleAll, ["stop"])
								}, null, 8, ["model-value", "indeterminate"])]),
								_: 1
							})) : createCommentVNode("v-if", true), (openBlock(true), createBlock(Fragment, null, renderList(columns.value, (c) => {
								return openBlock(), createBlock(unref(TableHead_default), {
									key: c.id,
									style: {
										width: c.width ? c.width + "px" : "auto",
										height: "var(--datatable-th-height, 3rem)"
									}
								}, {
									default: withCtx(() => [renderSlot(_ctx.$slots, `header-${c.id}`, { column: c }, () => [createTextVNode(toDisplayString(c.label), 1)])]),
									_: 2
								}, 1032, ["style"]);
							}), 128))]),
							_: 3
						}), loading.value ? (openBlock(), createBlock(unref(TableRow_default), { key: 0 }, {
							default: withCtx(() => [createVNode(unref(TableCell_default), {
								colspan: columns.value.length + (props.selection ? 1 : 0),
								class: "p-0"
							}, {
								default: withCtx(() => [createVNode("div", { class: "h-1 bg-primary w-full animate-pulse" })]),
								_: 1
							}, 8, ["colspan"])]),
							_: 1
						})) : createCommentVNode("v-if", true)]),
						_: 3
					}), createVNode(unref(TableBody_default), null, {
						default: withCtx(() => [unref(innerRows).length === 0 ? (openBlock(), createBlock(unref(TableRow_default), { key: 0 }, {
							default: withCtx(() => [createVNode(unref(TableCell_default), {
								colspan: columns.value.length + (props.selection ? 1 : 0),
								class: "text-center",
								style: { height: "var(--datatable-td-height, 3rem)" }
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(loading.value ? _ctx.$t("Loading...") : _ctx.$t("No data available")), 1)]),
								_: 1
							}, 8, ["colspan"])]),
							_: 1
						})) : createCommentVNode("v-if", true), (openBlock(true), createBlock(Fragment, null, renderList(unref(innerRows).filter(__props.filter), (row) => {
							return openBlock(), createBlock(unref(TableRow_default), {
								key: row.id,
								"data-state": isSelected(row) ? "selected" : void 0,
								class: unref(cn)("hover:bg-muted/20 ", findRowClass(row)),
								style: findRowStyle(row),
								onClick: ($event) => onClick(row),
								onDblclick: ($event) => emit("dblclick:row", row.original)
							}, {
								default: withCtx(() => [props.selection ? (openBlock(), createBlock(unref(TableCell_default), {
									key: 0,
									class: "w-10 text-center p-0"
								}, {
									default: withCtx(() => [createVNode(Checkbox_default, {
										class: "translate-y-0.5",
										"model-value": isSelected(row),
										onClick: withModifiers(($event) => toggle(row), ["stop"])
									}, null, 8, ["model-value", "onClick"])]),
									_: 2
								}, 1024)) : createCommentVNode("v-if", true), (openBlock(true), createBlock(Fragment, null, renderList(columns.value, (c) => {
									return openBlock(), createBlock(unref(TableCell_default), {
										key: c.id,
										style: {
											width: c.width ? c.width + "px" : "auto",
											height: "var(--datatable-td-height, 3rem)"
										},
										class: "whitespace-normal"
									}, {
										default: withCtx(() => [renderSlot(_ctx.$slots, `row-${c.id}`, {
											column: c,
											row
										}, () => [createTextVNode(toDisplayString(findValue(row, c)), 1)])]),
										_: 2
									}, 1032, ["style"]);
								}), 128))]),
								_: 2
							}, 1032, [
								"data-state",
								"class",
								"style",
								"onClick",
								"onDblclick"
							]);
						}), 128))]),
						_: 3
					})];
				}),
				_: 3
			}, _parent));
			else _push(`<!---->`);
			_push(`<!-- Mobile Card View -->`);
			if (shouldBreak.value) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: unref(cn)("space-y-4", props.class, loading.value ? "opacity-50 pointer-events-none" : "") }, _ctx.$attrs))}><!-- Loading indicator -->`);
				if (loading.value) _push(`<div class="h-1 bg-primary w-full animate-pulse rounded"></div>`);
				else _push(`<!---->`);
				_push(`<!-- Select all checkbox for mobile -->`);
				if (props.selection === "multiple" && unref(innerRows).length > 0) _push(ssrRenderComponent(unref(Card_default), { class: "py-2" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(unref(CardContent_default), { class: "flex items-center gap-2" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(Checkbox_default, {
										"model-value": selected.value.length === unref(innerRows).length && unref(innerRows).length > 0,
										indeterminate: selected.value.length > 0 && selected.value.length < unref(innerRows).length,
										onClick: toggleAll
									}, null, _parent, _scopeId));
									_push(`<span class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("Select all"))}</span>`);
								} else return [createVNode(Checkbox_default, {
									"model-value": selected.value.length === unref(innerRows).length && unref(innerRows).length > 0,
									indeterminate: selected.value.length > 0 && selected.value.length < unref(innerRows).length,
									onClick: withModifiers(toggleAll, ["stop"])
								}, null, 8, ["model-value", "indeterminate"]), createVNode("span", { class: "text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("Select all")), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(unref(CardContent_default), { class: "flex items-center gap-2" }, {
							default: withCtx(() => [createVNode(Checkbox_default, {
								"model-value": selected.value.length === unref(innerRows).length && unref(innerRows).length > 0,
								indeterminate: selected.value.length > 0 && selected.value.length < unref(innerRows).length,
								onClick: withModifiers(toggleAll, ["stop"])
							}, null, 8, ["model-value", "indeterminate"]), createVNode("span", { class: "text-sm text-muted-foreground" }, toDisplayString(_ctx.$t("Select all")), 1)]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<!-- Empty state -->`);
				if (!loading.value && unref(innerRows).length === 0) _push(ssrRenderComponent(unref(Card_default), null, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(unref(CardContent_default), { class: "text-center py-8" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(_ctx.$t("No data available"))}`);
								else return [createTextVNode(toDisplayString(_ctx.$t("No data available")), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						else return [createVNode(unref(CardContent_default), { class: "text-center py-8" }, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("No data available")), 1)]),
							_: 1
						})];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<!-- Cards --><!--[-->`);
				ssrRenderList(unref(innerRows), (row) => {
					_push(ssrRenderComponent(unref(Card_default), {
						key: row.id,
						"data-state": isSelected(row) ? "selected" : void 0,
						class: unref(cn)("cursor-pointer transition-colors hover:bg-muted/20", isSelected(row) ? "border-primary bg-primary/5" : "", findRowClass(row)),
						onClick: ($event) => onClick(row),
						onDblclick: ($event) => emit("dblclick:row", row.original)
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(unref(CardContent_default), { class: "p-0" }, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) {
										_push(`<div class="flex items-start gap-2"${_scopeId}>`);
										if (props.selection) _push(ssrRenderComponent(Checkbox_default, {
											class: "mt-1",
											"model-value": isSelected(row),
											onClick: ($event) => toggle(row)
										}, null, _parent, _scopeId));
										else _push(`<!---->`);
										_push(`<div class="w-full"${_scopeId}><!--[-->`);
										ssrRenderList(columns.value, (c) => {
											_push(`<div class="${ssrRenderClass(unref(cn)("space-x-4 flex justify-between items-center  overflow-x-auto border-b px-4 py-3 last:border-b-0", c.cardClass))}"${_scopeId}><div class="text-xs font-medium text-muted-foreground uppercase tracking-wide min-w-[40%]"${_scopeId}>`);
											ssrRenderSlot(_ctx.$slots, `header-${c.id}`, { column: c }, () => {
												_push(`${ssrInterpolate(c.label)}`);
											}, _push, _parent, _scopeId);
											_push(`</div>`);
											ssrRenderSlot(_ctx.$slots, `row-${c.id}`, {
												column: c,
												row
											}, () => {
												_push(`<div class="text-sm font-medium block"${_scopeId}>${ssrInterpolate(findValue(row, c))}</div>`);
											}, _push, _parent, _scopeId);
											_push(`</div>`);
										});
										_push(`<!--]--></div></div>`);
									} else return [createVNode("div", { class: "flex items-start gap-2" }, [props.selection ? (openBlock(), createBlock(Checkbox_default, {
										key: 0,
										class: "mt-1",
										"model-value": isSelected(row),
										onClick: withModifiers(($event) => toggle(row), ["stop"])
									}, null, 8, ["model-value", "onClick"])) : createCommentVNode("v-if", true), createVNode("div", { class: "w-full" }, [(openBlock(true), createBlock(Fragment, null, renderList(columns.value, (c) => {
										return openBlock(), createBlock("div", {
											key: c.id,
											class: unref(cn)("space-x-4 flex justify-between items-center  overflow-x-auto border-b px-4 py-3 last:border-b-0", c.cardClass)
										}, [createVNode("div", { class: "text-xs font-medium text-muted-foreground uppercase tracking-wide min-w-[40%]" }, [renderSlot(_ctx.$slots, `header-${c.id}`, { column: c }, () => [createTextVNode(toDisplayString(c.label), 1)])]), renderSlot(_ctx.$slots, `row-${c.id}`, {
											column: c,
											row
										}, () => [createVNode("div", { class: "text-sm font-medium block" }, toDisplayString(findValue(row, c)), 1)])], 2);
									}), 128))])])];
								}),
								_: 2
							}, _parent, _scopeId));
							else return [createVNode(unref(CardContent_default), { class: "p-0" }, {
								default: withCtx(() => [createVNode("div", { class: "flex items-start gap-2" }, [props.selection ? (openBlock(), createBlock(Checkbox_default, {
									key: 0,
									class: "mt-1",
									"model-value": isSelected(row),
									onClick: withModifiers(($event) => toggle(row), ["stop"])
								}, null, 8, ["model-value", "onClick"])) : createCommentVNode("v-if", true), createVNode("div", { class: "w-full" }, [(openBlock(true), createBlock(Fragment, null, renderList(columns.value, (c) => {
									return openBlock(), createBlock("div", {
										key: c.id,
										class: unref(cn)("space-x-4 flex justify-between items-center  overflow-x-auto border-b px-4 py-3 last:border-b-0", c.cardClass)
									}, [createVNode("div", { class: "text-xs font-medium text-muted-foreground uppercase tracking-wide min-w-[40%]" }, [renderSlot(_ctx.$slots, `header-${c.id}`, { column: c }, () => [createTextVNode(toDisplayString(c.label), 1)])]), renderSlot(_ctx.$slots, `row-${c.id}`, {
										column: c,
										row
									}, () => [createVNode("div", { class: "text-sm font-medium block" }, toDisplayString(findValue(row, c)), 1)])], 2);
								}), 128))])])]),
								_: 2
							}, 1024)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			if (!__props.hidePagination) _push(ssrRenderComponent(DataTablePagination_default, {
				page: unref(innerPage),
				"onUpdate:page": ($event) => isRef(innerPage) ? innerPage.value = $event : innerPage = $event,
				limit: unref(innerLimit),
				"onUpdate:limit": ($event) => isRef(innerLimit) ? innerLimit.value = $event : innerLimit = $event,
				total: unref(innerTotal),
				"onUpdate:total": ($event) => isRef(innerTotal) ? innerTotal.value = $event : innerTotal = $event,
				"total-pages": unref(innerTotalPages),
				"onUpdate:totalPages": ($event) => isRef(innerTotalPages) ? innerTotalPages.value = $event : innerTotalPages = $event,
				class: "mt-4"
			}, null, _parent));
			else _push(`<!---->`);
			_push(`<!--]-->`);
		};
	}
});
// src/client/components/DataTable.vue
var _sfc_setup = DataTable_vue_vue_type_script_setup_true_lang_default.setup;
DataTable_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/DataTable.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var DataTable_default = DataTable_vue_vue_type_script_setup_true_lang_default;
export { defineColumns as n, DataTable_default as t };
