import { Fragment, computed, createBlock, createTextVNode, createVNode, defineComponent, mergeProps, openBlock, ref, renderList, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderStyle } from "vue/server-renderer";
import { useRouteQuery } from "@vueuse/router";
import { useHead } from "@unhead/vue";
import { Avatar, AvatarFallback, Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, Icon, Input, Progress, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, ZButton } from "@sidekick-coder/zenith-kit/components";
import { themeToCss } from "@sidekick-coder/zenith-kit/client";
import { n as useFonts, r as useThemes, t as useRadii } from "../entry-node.js";
// src/client/pages/components.vue?vue&type=script&setup=true&lang.ts
var components_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "components",
	__ssrInlineRender: true,
	setup(__props) {
		const themes = useThemes();
		const fonts = useFonts();
		const radii = useRadii();
		const themeId = useRouteQuery("theme", "default");
		const fontId = useRouteQuery("font", "inter");
		const radiusId = useRouteQuery("radius", "md");
		const activeTab = ref("overview");
		const selectedTheme = computed(() => themes.find((theme) => theme.id === themeId.value) || themes[0]);
		const selectedFont = computed(() => fonts.find((font) => font.id === fontId.value) || fonts.find((font) => font.id === "inter"));
		const selectedRadius = computed(() => radii.find((radius) => radius.id === radiusId.value) || radii.find((radius) => radius.id === "md"));
		const metrics = [
			{
				label: "Total Revenue",
				value: "$45,231.89",
				change: "+20.1% from last month",
				icon: "DollarSign"
			},
			{
				label: "Subscriptions",
				value: "+2,350",
				change: "+180.1% from last month",
				icon: "Users"
			},
			{
				label: "Sales",
				value: "+12,234",
				change: "+19% from last month",
				icon: "CreditCard"
			},
			{
				label: "Active Now",
				value: "+573",
				change: "+201 since last hour",
				icon: "Activity"
			}
		];
		const orders = [
			{
				customer: "Olivia Martin",
				email: "olivia@example.com",
				amount: "+$1,999.00",
				initials: "OM"
			},
			{
				customer: "Jackson Lee",
				email: "jackson@example.com",
				amount: "+$39.00",
				initials: "JL"
			},
			{
				customer: "Isabella Nguyen",
				email: "isabella@example.com",
				amount: "+$299.00",
				initials: "IN"
			},
			{
				customer: "William Kim",
				email: "william@example.com",
				amount: "+$99.00",
				initials: "WK"
			},
			{
				customer: "Sofia Davis",
				email: "sofia@example.com",
				amount: "+$39.00",
				initials: "SD"
			}
		];
		const bars = [
			42,
			68,
			51,
			82,
			57,
			91,
			73,
			96,
			66,
			88,
			59,
			78
		];
		useHead(() => ({
			link: [{
				id: "components-preview-font",
				rel: "stylesheet",
				href: selectedFont.value.url
			}],
			style: [{
				id: "components-preview-theme",
				innerHTML: `${themeToCss(selectedTheme.value)}\n:root { --radius: ${selectedRadius.value.value}; --font-sans: ${selectedFont.value.family}; }`
			}]
		}));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<main${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background p-4 text-foreground md:p-8" }, _attrs))}><div class="mx-auto max-w-7xl"><header class="mb-8 flex flex-col gap-4 border-b pb-6 lg:flex-row lg:items-center lg:justify-between"><div class="flex items-center gap-3"><div class="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">`);
			_push(ssrRenderComponent(unref(Icon), {
				name: "PanelsTopLeft",
				class: "size-5"
			}, null, _parent));
			_push(`</div><div><p class="text-sm font-medium">${ssrInterpolate(_ctx.$t("Acme Inc."))}</p><p class="text-sm text-muted-foreground">${ssrInterpolate(_ctx.$t("Component showcase"))}</p></div></div>`);
			_push(ssrRenderComponent(unref(Badge), { variant: "outline" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("URL preview"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("URL preview")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</header><section class="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><h1 class="text-3xl font-bold tracking-tight">${ssrInterpolate(_ctx.$t("Dashboard"))}</h1><p class="mt-1 text-muted-foreground">${ssrInterpolate(_ctx.$t("A collection of application interface components."))}</p></div><div class="flex gap-2">`);
			_push(ssrRenderComponent(unref(ZButton), { variant: "outline" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Icon), {
							name: "Download",
							class: "mr-2 size-4"
						}, null, _parent, _scopeId));
						_push(` ${ssrInterpolate(_ctx.$t("Download"))}`);
					} else return [createVNode(unref(Icon), {
						name: "Download",
						class: "mr-2 size-4"
					}), createTextVNode(" " + toDisplayString(_ctx.$t("Download")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(unref(ZButton), null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Icon), {
							name: "Plus",
							class: "mr-2 size-4"
						}, null, _parent, _scopeId));
						_push(` ${ssrInterpolate(_ctx.$t("Create report"))}`);
					} else return [createVNode(unref(Icon), {
						name: "Plus",
						class: "mr-2 size-4"
					}), createTextVNode(" " + toDisplayString(_ctx.$t("Create report")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></section>`);
			_push(ssrRenderComponent(unref(Tabs), {
				modelValue: activeTab.value,
				"onUpdate:modelValue": ($event) => activeTab.value = $event,
				class: "space-y-6"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(TabsList), null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(TabsTrigger), { value: "overview" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Overview"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Overview")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(TabsTrigger), { value: "analytics" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Analytics"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Analytics")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(TabsTrigger), { value: "reports" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Reports"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Reports")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(TabsTrigger), { value: "notifications" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(_ctx.$t("Notifications"))}`);
											else return [createTextVNode(toDisplayString(_ctx.$t("Notifications")), 1)];
										}),
										_: 1
									}, _parent, _scopeId));
								} else return [
									createVNode(unref(TabsTrigger), { value: "overview" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Overview")), 1)]),
										_: 1
									}),
									createVNode(unref(TabsTrigger), { value: "analytics" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Analytics")), 1)]),
										_: 1
									}),
									createVNode(unref(TabsTrigger), { value: "reports" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Reports")), 1)]),
										_: 1
									}),
									createVNode(unref(TabsTrigger), { value: "notifications" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Notifications")), 1)]),
										_: 1
									})
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(TabsContent), {
							value: "overview",
							class: "space-y-6"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<section class="grid gap-4 md:grid-cols-2 lg:grid-cols-4"${_scopeId}><!--[-->`);
									ssrRenderList(metrics, (metric) => {
										_push(ssrRenderComponent(unref(Card), { key: metric.label }, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(unref(CardHeader), { class: "flex flex-row items-center justify-between space-y-0 pb-2" }, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(unref(CardTitle), { class: "text-sm font-medium" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(`${ssrInterpolate(_ctx.$t(metric.label))}`);
																		else return [createTextVNode(toDisplayString(_ctx.$t(metric.label)), 1)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(ssrRenderComponent(unref(Icon), {
																	name: metric.icon,
																	class: "size-4 text-muted-foreground"
																}, null, _parent, _scopeId));
															} else return [createVNode(unref(CardTitle), { class: "text-sm font-medium" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t(metric.label)), 1)]),
																_: 2
															}, 1024), createVNode(unref(Icon), {
																name: metric.icon,
																class: "size-4 text-muted-foreground"
															}, null, 8, ["name"])];
														}),
														_: 2
													}, _parent, _scopeId));
													_push(ssrRenderComponent(unref(CardContent), null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) _push(`<div class="text-2xl font-bold"${_scopeId}>${ssrInterpolate(metric.value)}</div><p class="text-xs text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t(metric.change))}</p>`);
															else return [createVNode("div", { class: "text-2xl font-bold" }, toDisplayString(metric.value), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(_ctx.$t(metric.change)), 1)];
														}),
														_: 2
													}, _parent, _scopeId));
												} else return [createVNode(unref(CardHeader), { class: "flex flex-row items-center justify-between space-y-0 pb-2" }, {
													default: withCtx(() => [createVNode(unref(CardTitle), { class: "text-sm font-medium" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t(metric.label)), 1)]),
														_: 2
													}, 1024), createVNode(unref(Icon), {
														name: metric.icon,
														class: "size-4 text-muted-foreground"
													}, null, 8, ["name"])]),
													_: 2
												}, 1024), createVNode(unref(CardContent), null, {
													default: withCtx(() => [createVNode("div", { class: "text-2xl font-bold" }, toDisplayString(metric.value), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(_ctx.$t(metric.change)), 1)]),
													_: 2
												}, 1024)];
											}),
											_: 2
										}, _parent, _scopeId));
									});
									_push(`<!--]--></section><section class="grid gap-6 lg:grid-cols-7"${_scopeId}>`);
									_push(ssrRenderComponent(unref(Card), { class: "lg:col-span-4" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(CardHeader), null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(unref(CardTitle), null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Overview"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Overview")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(unref(CardDescription), null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Monthly revenue performance"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Monthly revenue performance")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [createVNode(unref(CardTitle), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Overview")), 1)]),
															_: 1
														}), createVNode(unref(CardDescription), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Monthly revenue performance")), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(unref(CardContent), null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<div class="h-72"${_scopeId}><svg viewBox="0 0 800 280" class="size-full overflow-visible" preserveAspectRatio="none" role="img"${ssrRenderAttr("aria-label", _ctx.$t("Revenue line chart"))}${_scopeId}><!--[-->`);
															ssrRenderList([
																40,
																100,
																160,
																220
															], (position) => {
																_push(`<line x1="0" x2="800"${ssrRenderAttr("y1", position)}${ssrRenderAttr("y2", position)} stroke="var(--border)" stroke-dasharray="4 4"${_scopeId}></line>`);
															});
															_push(`<!--]--><path d="M0 215 C50 200 60 170 110 180 S165 125 220 145 S285 190 330 130 S395 90 440 110 S500 60 550 95 S625 145 670 80 S735 25 800 45" fill="none" stroke="var(--primary)" stroke-linecap="round" stroke-width="5"${_scopeId}></path></svg></div><div class="mt-2 flex justify-between text-xs text-muted-foreground"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("Jan"))}</span><span${_scopeId}>${ssrInterpolate(_ctx.$t("Feb"))}</span><span${_scopeId}>${ssrInterpolate(_ctx.$t("Mar"))}</span><span${_scopeId}>${ssrInterpolate(_ctx.$t("Apr"))}</span><span${_scopeId}>${ssrInterpolate(_ctx.$t("May"))}</span><span${_scopeId}>${ssrInterpolate(_ctx.$t("Jun"))}</span></div>`);
														} else return [createVNode("div", { class: "h-72" }, [(openBlock(), createBlock("svg", {
															viewBox: "0 0 800 280",
															class: "size-full overflow-visible",
															preserveAspectRatio: "none",
															role: "img",
															"aria-label": _ctx.$t("Revenue line chart")
														}, [(openBlock(), createBlock(Fragment, null, renderList([
															40,
															100,
															160,
															220
														], (position) => {
															return createVNode("line", {
																key: position,
																x1: "0",
																x2: "800",
																y1: position,
																y2: position,
																stroke: "var(--border)",
																"stroke-dasharray": "4 4"
															}, null, 8, ["y1", "y2"]);
														}), 64)), createVNode("path", {
															d: "M0 215 C50 200 60 170 110 180 S165 125 220 145 S285 190 330 130 S395 90 440 110 S500 60 550 95 S625 145 670 80 S735 25 800 45",
															fill: "none",
															stroke: "var(--primary)",
															"stroke-linecap": "round",
															"stroke-width": "5"
														})], 8, ["aria-label"]))]), createVNode("div", { class: "mt-2 flex justify-between text-xs text-muted-foreground" }, [
															createVNode("span", null, toDisplayString(_ctx.$t("Jan")), 1),
															createVNode("span", null, toDisplayString(_ctx.$t("Feb")), 1),
															createVNode("span", null, toDisplayString(_ctx.$t("Mar")), 1),
															createVNode("span", null, toDisplayString(_ctx.$t("Apr")), 1),
															createVNode("span", null, toDisplayString(_ctx.$t("May")), 1),
															createVNode("span", null, toDisplayString(_ctx.$t("Jun")), 1)
														])];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(unref(CardHeader), null, {
												default: withCtx(() => [createVNode(unref(CardTitle), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Overview")), 1)]),
													_: 1
												}), createVNode(unref(CardDescription), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Monthly revenue performance")), 1)]),
													_: 1
												})]),
												_: 1
											}), createVNode(unref(CardContent), null, {
												default: withCtx(() => [createVNode("div", { class: "h-72" }, [(openBlock(), createBlock("svg", {
													viewBox: "0 0 800 280",
													class: "size-full overflow-visible",
													preserveAspectRatio: "none",
													role: "img",
													"aria-label": _ctx.$t("Revenue line chart")
												}, [(openBlock(), createBlock(Fragment, null, renderList([
													40,
													100,
													160,
													220
												], (position) => {
													return createVNode("line", {
														key: position,
														x1: "0",
														x2: "800",
														y1: position,
														y2: position,
														stroke: "var(--border)",
														"stroke-dasharray": "4 4"
													}, null, 8, ["y1", "y2"]);
												}), 64)), createVNode("path", {
													d: "M0 215 C50 200 60 170 110 180 S165 125 220 145 S285 190 330 130 S395 90 440 110 S500 60 550 95 S625 145 670 80 S735 25 800 45",
													fill: "none",
													stroke: "var(--primary)",
													"stroke-linecap": "round",
													"stroke-width": "5"
												})], 8, ["aria-label"]))]), createVNode("div", { class: "mt-2 flex justify-between text-xs text-muted-foreground" }, [
													createVNode("span", null, toDisplayString(_ctx.$t("Jan")), 1),
													createVNode("span", null, toDisplayString(_ctx.$t("Feb")), 1),
													createVNode("span", null, toDisplayString(_ctx.$t("Mar")), 1),
													createVNode("span", null, toDisplayString(_ctx.$t("Apr")), 1),
													createVNode("span", null, toDisplayString(_ctx.$t("May")), 1),
													createVNode("span", null, toDisplayString(_ctx.$t("Jun")), 1)
												])]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(Card), { class: "lg:col-span-3" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(CardHeader), null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(unref(CardTitle), null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Recent sales"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Recent sales")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(unref(CardDescription), null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("You made 265 sales this month."))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("You made 265 sales this month.")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [createVNode(unref(CardTitle), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Recent sales")), 1)]),
															_: 1
														}), createVNode(unref(CardDescription), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("You made 265 sales this month.")), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(unref(CardContent), { class: "space-y-6" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<!--[-->`);
															ssrRenderList(orders, (order) => {
																_push(`<div class="flex items-center"${_scopeId}>`);
																_push(ssrRenderComponent(unref(Avatar), { class: "size-9" }, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(unref(AvatarFallback), null, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) _push(`${ssrInterpolate(order.initials)}`);
																				else return [createTextVNode(toDisplayString(order.initials), 1)];
																			}),
																			_: 2
																		}, _parent, _scopeId));
																		else return [createVNode(unref(AvatarFallback), null, {
																			default: withCtx(() => [createTextVNode(toDisplayString(order.initials), 1)]),
																			_: 2
																		}, 1024)];
																	}),
																	_: 2
																}, _parent, _scopeId));
																_push(`<div class="ml-4 space-y-1"${_scopeId}><p class="text-sm font-medium leading-none"${_scopeId}>${ssrInterpolate(order.customer)}</p><p class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(order.email)}</p></div><div class="ml-auto font-medium"${_scopeId}>${ssrInterpolate(order.amount)}</div></div>`);
															});
															_push(`<!--]-->`);
														} else return [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
															return createVNode("div", {
																key: order.email,
																class: "flex items-center"
															}, [
																createVNode(unref(Avatar), { class: "size-9" }, {
																	default: withCtx(() => [createVNode(unref(AvatarFallback), null, {
																		default: withCtx(() => [createTextVNode(toDisplayString(order.initials), 1)]),
																		_: 2
																	}, 1024)]),
																	_: 2
																}, 1024),
																createVNode("div", { class: "ml-4 space-y-1" }, [createVNode("p", { class: "text-sm font-medium leading-none" }, toDisplayString(order.customer), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
																createVNode("div", { class: "ml-auto font-medium" }, toDisplayString(order.amount), 1)
															]);
														}), 64))];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(unref(CardHeader), null, {
												default: withCtx(() => [createVNode(unref(CardTitle), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Recent sales")), 1)]),
													_: 1
												}), createVNode(unref(CardDescription), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("You made 265 sales this month.")), 1)]),
													_: 1
												})]),
												_: 1
											}), createVNode(unref(CardContent), { class: "space-y-6" }, {
												default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
													return createVNode("div", {
														key: order.email,
														class: "flex items-center"
													}, [
														createVNode(unref(Avatar), { class: "size-9" }, {
															default: withCtx(() => [createVNode(unref(AvatarFallback), null, {
																default: withCtx(() => [createTextVNode(toDisplayString(order.initials), 1)]),
																_: 2
															}, 1024)]),
															_: 2
														}, 1024),
														createVNode("div", { class: "ml-4 space-y-1" }, [createVNode("p", { class: "text-sm font-medium leading-none" }, toDisplayString(order.customer), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
														createVNode("div", { class: "ml-auto font-medium" }, toDisplayString(order.amount), 1)
													]);
												}), 64))]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</section><section class="grid gap-6 lg:grid-cols-3"${_scopeId}>`);
									_push(ssrRenderComponent(unref(Card), { class: "lg:col-span-2" }, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(CardHeader), { class: "flex flex-row items-center" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<div class="grid gap-1"${_scopeId}>`);
															_push(ssrRenderComponent(unref(CardTitle), null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Project activity"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Project activity")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(unref(CardDescription), null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Your team completed 24 tasks this week."))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Your team completed 24 tasks this week.")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(`</div>`);
															_push(ssrRenderComponent(unref(ZButton), {
																variant: "outline",
																size: "sm",
																class: "ml-auto"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("View all"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("View all")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [createVNode("div", { class: "grid gap-1" }, [createVNode(unref(CardTitle), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Project activity")), 1)]),
															_: 1
														}), createVNode(unref(CardDescription), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Your team completed 24 tasks this week.")), 1)]),
															_: 1
														})]), createVNode(unref(ZButton), {
															variant: "outline",
															size: "sm",
															class: "ml-auto"
														}, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("View all")), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(unref(CardContent), { class: "space-y-5" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(`<div${_scopeId}><div class="mb-2 flex justify-between text-sm"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("Design system refresh"))}</span><span class="text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("78%"))}</span></div>`);
															_push(ssrRenderComponent(unref(Progress), { "model-value": 78 }, null, _parent, _scopeId));
															_push(`</div><div${_scopeId}><div class="mb-2 flex justify-between text-sm"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("Customer portal"))}</span><span class="text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("54%"))}</span></div>`);
															_push(ssrRenderComponent(unref(Progress), { "model-value": 54 }, null, _parent, _scopeId));
															_push(`</div><div${_scopeId}><div class="mb-2 flex justify-between text-sm"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("Mobile application"))}</span><span class="text-muted-foreground"${_scopeId}>${ssrInterpolate(_ctx.$t("31%"))}</span></div>`);
															_push(ssrRenderComponent(unref(Progress), { "model-value": 31 }, null, _parent, _scopeId));
															_push(`</div>`);
														} else return [
															createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Design system refresh")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("78%")), 1)]), createVNode(unref(Progress), { "model-value": 78 })]),
															createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Customer portal")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("54%")), 1)]), createVNode(unref(Progress), { "model-value": 54 })]),
															createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Mobile application")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("31%")), 1)]), createVNode(unref(Progress), { "model-value": 31 })])
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(unref(CardHeader), { class: "flex flex-row items-center" }, {
												default: withCtx(() => [createVNode("div", { class: "grid gap-1" }, [createVNode(unref(CardTitle), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Project activity")), 1)]),
													_: 1
												}), createVNode(unref(CardDescription), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Your team completed 24 tasks this week.")), 1)]),
													_: 1
												})]), createVNode(unref(ZButton), {
													variant: "outline",
													size: "sm",
													class: "ml-auto"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("View all")), 1)]),
													_: 1
												})]),
												_: 1
											}), createVNode(unref(CardContent), { class: "space-y-5" }, {
												default: withCtx(() => [
													createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Design system refresh")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("78%")), 1)]), createVNode(unref(Progress), { "model-value": 78 })]),
													createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Customer portal")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("54%")), 1)]), createVNode(unref(Progress), { "model-value": 54 })]),
													createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Mobile application")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("31%")), 1)]), createVNode(unref(Progress), { "model-value": 31 })])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(ssrRenderComponent(unref(Card), null, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) {
												_push(ssrRenderComponent(unref(CardHeader), null, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(unref(CardTitle), null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Quick actions"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Quick actions")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(unref(CardDescription), null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Common controls and feedback."))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Common controls and feedback.")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
														} else return [createVNode(unref(CardTitle), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Quick actions")), 1)]),
															_: 1
														}), createVNode(unref(CardDescription), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Common controls and feedback.")), 1)]),
															_: 1
														})];
													}),
													_: 1
												}, _parent, _scopeId));
												_push(ssrRenderComponent(unref(CardContent), { class: "space-y-3" }, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) {
															_push(ssrRenderComponent(unref(Input), { placeholder: _ctx.$t("Search anything...") }, null, _parent, _scopeId));
															_push(`<div class="flex gap-2"${_scopeId}>`);
															_push(ssrRenderComponent(unref(ZButton), { class: "flex-1" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Save"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Save")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(unref(ZButton), {
																variant: "secondary",
																class: "flex-1"
															}, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Cancel"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(`</div><div class="flex flex-wrap gap-2 pt-2"${_scopeId}>`);
															_push(ssrRenderComponent(unref(Badge), null, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Default"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Default")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(unref(Badge), { variant: "secondary" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Secondary"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Secondary")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(ssrRenderComponent(unref(Badge), { variant: "outline" }, {
																default: withCtx((_, _push, _parent, _scopeId) => {
																	if (_push) _push(`${ssrInterpolate(_ctx.$t("Outline"))}`);
																	else return [createTextVNode(toDisplayString(_ctx.$t("Outline")), 1)];
																}),
																_: 1
															}, _parent, _scopeId));
															_push(`</div>`);
														} else return [
															createVNode(unref(Input), { placeholder: _ctx.$t("Search anything...") }, null, 8, ["placeholder"]),
															createVNode("div", { class: "flex gap-2" }, [createVNode(unref(ZButton), { class: "flex-1" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Save")), 1)]),
																_: 1
															}), createVNode(unref(ZButton), {
																variant: "secondary",
																class: "flex-1"
															}, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)]),
																_: 1
															})]),
															createVNode("div", { class: "flex flex-wrap gap-2 pt-2" }, [
																createVNode(unref(Badge), null, {
																	default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Default")), 1)]),
																	_: 1
																}),
																createVNode(unref(Badge), { variant: "secondary" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Secondary")), 1)]),
																	_: 1
																}),
																createVNode(unref(Badge), { variant: "outline" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Outline")), 1)]),
																	_: 1
																})
															])
														];
													}),
													_: 1
												}, _parent, _scopeId));
											} else return [createVNode(unref(CardHeader), null, {
												default: withCtx(() => [createVNode(unref(CardTitle), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Quick actions")), 1)]),
													_: 1
												}), createVNode(unref(CardDescription), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Common controls and feedback.")), 1)]),
													_: 1
												})]),
												_: 1
											}), createVNode(unref(CardContent), { class: "space-y-3" }, {
												default: withCtx(() => [
													createVNode(unref(Input), { placeholder: _ctx.$t("Search anything...") }, null, 8, ["placeholder"]),
													createVNode("div", { class: "flex gap-2" }, [createVNode(unref(ZButton), { class: "flex-1" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Save")), 1)]),
														_: 1
													}), createVNode(unref(ZButton), {
														variant: "secondary",
														class: "flex-1"
													}, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)]),
														_: 1
													})]),
													createVNode("div", { class: "flex flex-wrap gap-2 pt-2" }, [
														createVNode(unref(Badge), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Default")), 1)]),
															_: 1
														}),
														createVNode(unref(Badge), { variant: "secondary" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Secondary")), 1)]),
															_: 1
														}),
														createVNode(unref(Badge), { variant: "outline" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Outline")), 1)]),
															_: 1
														})
													])
												]),
												_: 1
											})];
										}),
										_: 1
									}, _parent, _scopeId));
									_push(`</section>`);
								} else return [
									createVNode("section", { class: "grid gap-4 md:grid-cols-2 lg:grid-cols-4" }, [(openBlock(), createBlock(Fragment, null, renderList(metrics, (metric) => {
										return createVNode(unref(Card), { key: metric.label }, {
											default: withCtx(() => [createVNode(unref(CardHeader), { class: "flex flex-row items-center justify-between space-y-0 pb-2" }, {
												default: withCtx(() => [createVNode(unref(CardTitle), { class: "text-sm font-medium" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t(metric.label)), 1)]),
													_: 2
												}, 1024), createVNode(unref(Icon), {
													name: metric.icon,
													class: "size-4 text-muted-foreground"
												}, null, 8, ["name"])]),
												_: 2
											}, 1024), createVNode(unref(CardContent), null, {
												default: withCtx(() => [createVNode("div", { class: "text-2xl font-bold" }, toDisplayString(metric.value), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(_ctx.$t(metric.change)), 1)]),
												_: 2
											}, 1024)]),
											_: 2
										}, 1024);
									}), 64))]),
									createVNode("section", { class: "grid gap-6 lg:grid-cols-7" }, [createVNode(unref(Card), { class: "lg:col-span-4" }, {
										default: withCtx(() => [createVNode(unref(CardHeader), null, {
											default: withCtx(() => [createVNode(unref(CardTitle), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Overview")), 1)]),
												_: 1
											}), createVNode(unref(CardDescription), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Monthly revenue performance")), 1)]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(CardContent), null, {
											default: withCtx(() => [createVNode("div", { class: "h-72" }, [(openBlock(), createBlock("svg", {
												viewBox: "0 0 800 280",
												class: "size-full overflow-visible",
												preserveAspectRatio: "none",
												role: "img",
												"aria-label": _ctx.$t("Revenue line chart")
											}, [(openBlock(), createBlock(Fragment, null, renderList([
												40,
												100,
												160,
												220
											], (position) => {
												return createVNode("line", {
													key: position,
													x1: "0",
													x2: "800",
													y1: position,
													y2: position,
													stroke: "var(--border)",
													"stroke-dasharray": "4 4"
												}, null, 8, ["y1", "y2"]);
											}), 64)), createVNode("path", {
												d: "M0 215 C50 200 60 170 110 180 S165 125 220 145 S285 190 330 130 S395 90 440 110 S500 60 550 95 S625 145 670 80 S735 25 800 45",
												fill: "none",
												stroke: "var(--primary)",
												"stroke-linecap": "round",
												"stroke-width": "5"
											})], 8, ["aria-label"]))]), createVNode("div", { class: "mt-2 flex justify-between text-xs text-muted-foreground" }, [
												createVNode("span", null, toDisplayString(_ctx.$t("Jan")), 1),
												createVNode("span", null, toDisplayString(_ctx.$t("Feb")), 1),
												createVNode("span", null, toDisplayString(_ctx.$t("Mar")), 1),
												createVNode("span", null, toDisplayString(_ctx.$t("Apr")), 1),
												createVNode("span", null, toDisplayString(_ctx.$t("May")), 1),
												createVNode("span", null, toDisplayString(_ctx.$t("Jun")), 1)
											])]),
											_: 1
										})]),
										_: 1
									}), createVNode(unref(Card), { class: "lg:col-span-3" }, {
										default: withCtx(() => [createVNode(unref(CardHeader), null, {
											default: withCtx(() => [createVNode(unref(CardTitle), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Recent sales")), 1)]),
												_: 1
											}), createVNode(unref(CardDescription), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("You made 265 sales this month.")), 1)]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(CardContent), { class: "space-y-6" }, {
											default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
												return createVNode("div", {
													key: order.email,
													class: "flex items-center"
												}, [
													createVNode(unref(Avatar), { class: "size-9" }, {
														default: withCtx(() => [createVNode(unref(AvatarFallback), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(order.initials), 1)]),
															_: 2
														}, 1024)]),
														_: 2
													}, 1024),
													createVNode("div", { class: "ml-4 space-y-1" }, [createVNode("p", { class: "text-sm font-medium leading-none" }, toDisplayString(order.customer), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
													createVNode("div", { class: "ml-auto font-medium" }, toDisplayString(order.amount), 1)
												]);
											}), 64))]),
											_: 1
										})]),
										_: 1
									})]),
									createVNode("section", { class: "grid gap-6 lg:grid-cols-3" }, [createVNode(unref(Card), { class: "lg:col-span-2" }, {
										default: withCtx(() => [createVNode(unref(CardHeader), { class: "flex flex-row items-center" }, {
											default: withCtx(() => [createVNode("div", { class: "grid gap-1" }, [createVNode(unref(CardTitle), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Project activity")), 1)]),
												_: 1
											}), createVNode(unref(CardDescription), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Your team completed 24 tasks this week.")), 1)]),
												_: 1
											})]), createVNode(unref(ZButton), {
												variant: "outline",
												size: "sm",
												class: "ml-auto"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("View all")), 1)]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(CardContent), { class: "space-y-5" }, {
											default: withCtx(() => [
												createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Design system refresh")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("78%")), 1)]), createVNode(unref(Progress), { "model-value": 78 })]),
												createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Customer portal")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("54%")), 1)]), createVNode(unref(Progress), { "model-value": 54 })]),
												createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Mobile application")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("31%")), 1)]), createVNode(unref(Progress), { "model-value": 31 })])
											]),
											_: 1
										})]),
										_: 1
									}), createVNode(unref(Card), null, {
										default: withCtx(() => [createVNode(unref(CardHeader), null, {
											default: withCtx(() => [createVNode(unref(CardTitle), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Quick actions")), 1)]),
												_: 1
											}), createVNode(unref(CardDescription), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Common controls and feedback.")), 1)]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(CardContent), { class: "space-y-3" }, {
											default: withCtx(() => [
												createVNode(unref(Input), { placeholder: _ctx.$t("Search anything...") }, null, 8, ["placeholder"]),
												createVNode("div", { class: "flex gap-2" }, [createVNode(unref(ZButton), { class: "flex-1" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Save")), 1)]),
													_: 1
												}), createVNode(unref(ZButton), {
													variant: "secondary",
													class: "flex-1"
												}, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)]),
													_: 1
												})]),
												createVNode("div", { class: "flex flex-wrap gap-2 pt-2" }, [
													createVNode(unref(Badge), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Default")), 1)]),
														_: 1
													}),
													createVNode(unref(Badge), { variant: "secondary" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Secondary")), 1)]),
														_: 1
													}),
													createVNode(unref(Badge), { variant: "outline" }, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Outline")), 1)]),
														_: 1
													})
												])
											]),
											_: 1
										})]),
										_: 1
									})])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(TabsContent), { value: "analytics" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(Card), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(CardHeader), null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(unref(CardTitle), null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(_ctx.$t("Monthly activity"))}`);
																else return [createTextVNode(toDisplayString(_ctx.$t("Monthly activity")), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(unref(CardDescription), null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(_ctx.$t("A bar chart mockup using the active component theme."))}`);
																else return [createTextVNode(toDisplayString(_ctx.$t("A bar chart mockup using the active component theme.")), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(unref(CardTitle), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Monthly activity")), 1)]),
														_: 1
													}), createVNode(unref(CardDescription), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("A bar chart mockup using the active component theme.")), 1)]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(unref(CardContent), null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(`<div class="flex h-80 items-end gap-3 border-b px-4 pt-6"${_scopeId}><!--[-->`);
														ssrRenderList(bars, (height, index) => {
															_push(`<div class="flex flex-1 items-end"${_scopeId}><div class="w-full rounded-t-sm bg-primary transition-all" style="${ssrRenderStyle({ height: `${height}%` })}"${_scopeId}></div></div>`);
														});
														_push(`<!--]--></div><div class="mt-3 grid grid-cols-12 text-center text-xs text-muted-foreground"${_scopeId}><!--[-->`);
														ssrRenderList([
															"Jan",
															"Feb",
															"Mar",
															"Apr",
															"May",
															"Jun",
															"Jul",
															"Aug",
															"Sep",
															"Oct",
															"Nov",
															"Dec"
														], (month) => {
															_push(`<span${_scopeId}>${ssrInterpolate(_ctx.$t(month))}</span>`);
														});
														_push(`<!--]--></div>`);
													} else return [createVNode("div", { class: "flex h-80 items-end gap-3 border-b px-4 pt-6" }, [(openBlock(), createBlock(Fragment, null, renderList(bars, (height, index) => {
														return createVNode("div", {
															key: index,
															class: "flex flex-1 items-end"
														}, [createVNode("div", {
															class: "w-full rounded-t-sm bg-primary transition-all",
															style: { height: `${height}%` }
														}, null, 4)]);
													}), 64))]), createVNode("div", { class: "mt-3 grid grid-cols-12 text-center text-xs text-muted-foreground" }, [(openBlock(), createBlock(Fragment, null, renderList([
														"Jan",
														"Feb",
														"Mar",
														"Apr",
														"May",
														"Jun",
														"Jul",
														"Aug",
														"Sep",
														"Oct",
														"Nov",
														"Dec"
													], (month) => {
														return createVNode("span", { key: month }, toDisplayString(_ctx.$t(month)), 1);
													}), 64))])];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(unref(CardHeader), null, {
											default: withCtx(() => [createVNode(unref(CardTitle), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Monthly activity")), 1)]),
												_: 1
											}), createVNode(unref(CardDescription), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("A bar chart mockup using the active component theme.")), 1)]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(CardContent), null, {
											default: withCtx(() => [createVNode("div", { class: "flex h-80 items-end gap-3 border-b px-4 pt-6" }, [(openBlock(), createBlock(Fragment, null, renderList(bars, (height, index) => {
												return createVNode("div", {
													key: index,
													class: "flex flex-1 items-end"
												}, [createVNode("div", {
													class: "w-full rounded-t-sm bg-primary transition-all",
													style: { height: `${height}%` }
												}, null, 4)]);
											}), 64))]), createVNode("div", { class: "mt-3 grid grid-cols-12 text-center text-xs text-muted-foreground" }, [(openBlock(), createBlock(Fragment, null, renderList([
												"Jan",
												"Feb",
												"Mar",
												"Apr",
												"May",
												"Jun",
												"Jul",
												"Aug",
												"Sep",
												"Oct",
												"Nov",
												"Dec"
											], (month) => {
												return createVNode("span", { key: month }, toDisplayString(_ctx.$t(month)), 1);
											}), 64))])]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(Card), null, {
									default: withCtx(() => [createVNode(unref(CardHeader), null, {
										default: withCtx(() => [createVNode(unref(CardTitle), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Monthly activity")), 1)]),
											_: 1
										}), createVNode(unref(CardDescription), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("A bar chart mockup using the active component theme.")), 1)]),
											_: 1
										})]),
										_: 1
									}), createVNode(unref(CardContent), null, {
										default: withCtx(() => [createVNode("div", { class: "flex h-80 items-end gap-3 border-b px-4 pt-6" }, [(openBlock(), createBlock(Fragment, null, renderList(bars, (height, index) => {
											return createVNode("div", {
												key: index,
												class: "flex flex-1 items-end"
											}, [createVNode("div", {
												class: "w-full rounded-t-sm bg-primary transition-all",
												style: { height: `${height}%` }
											}, null, 4)]);
										}), 64))]), createVNode("div", { class: "mt-3 grid grid-cols-12 text-center text-xs text-muted-foreground" }, [(openBlock(), createBlock(Fragment, null, renderList([
											"Jan",
											"Feb",
											"Mar",
											"Apr",
											"May",
											"Jun",
											"Jul",
											"Aug",
											"Sep",
											"Oct",
											"Nov",
											"Dec"
										], (month) => {
											return createVNode("span", { key: month }, toDisplayString(_ctx.$t(month)), 1);
										}), 64))])]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(TabsContent), { value: "reports" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(Card), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(CardHeader), null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(unref(CardTitle), null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(_ctx.$t("Recent reports"))}`);
																else return [createTextVNode(toDisplayString(_ctx.$t("Recent reports")), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(unref(CardDescription), null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(_ctx.$t("A table layout with avatars, data, and action states."))}`);
																else return [createTextVNode(toDisplayString(_ctx.$t("A table layout with avatars, data, and action states.")), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(unref(CardTitle), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Recent reports")), 1)]),
														_: 1
													}), createVNode(unref(CardDescription), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("A table layout with avatars, data, and action states.")), 1)]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(unref(CardContent), null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(ssrRenderComponent(unref(Table), null, {
														default: withCtx((_, _push, _parent, _scopeId) => {
															if (_push) {
																_push(ssrRenderComponent(unref(TableHeader), null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) _push(ssrRenderComponent(unref(TableRow), null, {
																			default: withCtx((_, _push, _parent, _scopeId) => {
																				if (_push) {
																					_push(ssrRenderComponent(unref(TableHead), null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(_ctx.$t("Customer"))}`);
																							else return [createTextVNode(toDisplayString(_ctx.$t("Customer")), 1)];
																						}),
																						_: 1
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(unref(TableHead), null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(_ctx.$t("Status"))}`);
																							else return [createTextVNode(toDisplayString(_ctx.$t("Status")), 1)];
																						}),
																						_: 1
																					}, _parent, _scopeId));
																					_push(ssrRenderComponent(unref(TableHead), null, {
																						default: withCtx((_, _push, _parent, _scopeId) => {
																							if (_push) _push(`${ssrInterpolate(_ctx.$t("Amount"))}`);
																							else return [createTextVNode(toDisplayString(_ctx.$t("Amount")), 1)];
																						}),
																						_: 1
																					}, _parent, _scopeId));
																				} else return [
																					createVNode(unref(TableHead), null, {
																						default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Customer")), 1)]),
																						_: 1
																					}),
																					createVNode(unref(TableHead), null, {
																						default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Status")), 1)]),
																						_: 1
																					}),
																					createVNode(unref(TableHead), null, {
																						default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Amount")), 1)]),
																						_: 1
																					})
																				];
																			}),
																			_: 1
																		}, _parent, _scopeId));
																		else return [createVNode(unref(TableRow), null, {
																			default: withCtx(() => [
																				createVNode(unref(TableHead), null, {
																					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Customer")), 1)]),
																					_: 1
																				}),
																				createVNode(unref(TableHead), null, {
																					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Status")), 1)]),
																					_: 1
																				}),
																				createVNode(unref(TableHead), null, {
																					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Amount")), 1)]),
																					_: 1
																				})
																			]),
																			_: 1
																		})];
																	}),
																	_: 1
																}, _parent, _scopeId));
																_push(ssrRenderComponent(unref(TableBody), null, {
																	default: withCtx((_, _push, _parent, _scopeId) => {
																		if (_push) {
																			_push(`<!--[-->`);
																			ssrRenderList(orders, (order) => {
																				_push(ssrRenderComponent(unref(TableRow), { key: order.email }, {
																					default: withCtx((_, _push, _parent, _scopeId) => {
																						if (_push) {
																							_push(ssrRenderComponent(unref(TableCell), null, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`<div class="font-medium"${_scopeId}>${ssrInterpolate(order.customer)}</div><div class="text-sm text-muted-foreground"${_scopeId}>${ssrInterpolate(order.email)}</div>`);
																									else return [createVNode("div", { class: "font-medium" }, toDisplayString(order.customer), 1), createVNode("div", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							_push(ssrRenderComponent(unref(TableCell), null, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(ssrRenderComponent(unref(Badge), { variant: "secondary" }, {
																										default: withCtx((_, _push, _parent, _scopeId) => {
																											if (_push) _push(`${ssrInterpolate(_ctx.$t("Complete"))}`);
																											else return [createTextVNode(toDisplayString(_ctx.$t("Complete")), 1)];
																										}),
																										_: 2
																									}, _parent, _scopeId));
																									else return [createVNode(unref(Badge), { variant: "secondary" }, {
																										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Complete")), 1)]),
																										_: 1
																									})];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																							_push(ssrRenderComponent(unref(TableCell), { class: "font-medium" }, {
																								default: withCtx((_, _push, _parent, _scopeId) => {
																									if (_push) _push(`${ssrInterpolate(order.amount)}`);
																									else return [createTextVNode(toDisplayString(order.amount), 1)];
																								}),
																								_: 2
																							}, _parent, _scopeId));
																						} else return [
																							createVNode(unref(TableCell), null, {
																								default: withCtx(() => [createVNode("div", { class: "font-medium" }, toDisplayString(order.customer), 1), createVNode("div", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
																								_: 2
																							}, 1024),
																							createVNode(unref(TableCell), null, {
																								default: withCtx(() => [createVNode(unref(Badge), { variant: "secondary" }, {
																									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Complete")), 1)]),
																									_: 1
																								})]),
																								_: 1
																							}),
																							createVNode(unref(TableCell), { class: "font-medium" }, {
																								default: withCtx(() => [createTextVNode(toDisplayString(order.amount), 1)]),
																								_: 2
																							}, 1024)
																						];
																					}),
																					_: 2
																				}, _parent, _scopeId));
																			});
																			_push(`<!--]-->`);
																		} else return [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
																			return createVNode(unref(TableRow), { key: order.email }, {
																				default: withCtx(() => [
																					createVNode(unref(TableCell), null, {
																						default: withCtx(() => [createVNode("div", { class: "font-medium" }, toDisplayString(order.customer), 1), createVNode("div", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
																						_: 2
																					}, 1024),
																					createVNode(unref(TableCell), null, {
																						default: withCtx(() => [createVNode(unref(Badge), { variant: "secondary" }, {
																							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Complete")), 1)]),
																							_: 1
																						})]),
																						_: 1
																					}),
																					createVNode(unref(TableCell), { class: "font-medium" }, {
																						default: withCtx(() => [createTextVNode(toDisplayString(order.amount), 1)]),
																						_: 2
																					}, 1024)
																				]),
																				_: 2
																			}, 1024);
																		}), 64))];
																	}),
																	_: 1
																}, _parent, _scopeId));
															} else return [createVNode(unref(TableHeader), null, {
																default: withCtx(() => [createVNode(unref(TableRow), null, {
																	default: withCtx(() => [
																		createVNode(unref(TableHead), null, {
																			default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Customer")), 1)]),
																			_: 1
																		}),
																		createVNode(unref(TableHead), null, {
																			default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Status")), 1)]),
																			_: 1
																		}),
																		createVNode(unref(TableHead), null, {
																			default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Amount")), 1)]),
																			_: 1
																		})
																	]),
																	_: 1
																})]),
																_: 1
															}), createVNode(unref(TableBody), null, {
																default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
																	return createVNode(unref(TableRow), { key: order.email }, {
																		default: withCtx(() => [
																			createVNode(unref(TableCell), null, {
																				default: withCtx(() => [createVNode("div", { class: "font-medium" }, toDisplayString(order.customer), 1), createVNode("div", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
																				_: 2
																			}, 1024),
																			createVNode(unref(TableCell), null, {
																				default: withCtx(() => [createVNode(unref(Badge), { variant: "secondary" }, {
																					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Complete")), 1)]),
																					_: 1
																				})]),
																				_: 1
																			}),
																			createVNode(unref(TableCell), { class: "font-medium" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(order.amount), 1)]),
																				_: 2
																			}, 1024)
																		]),
																		_: 2
																	}, 1024);
																}), 64))]),
																_: 1
															})];
														}),
														_: 1
													}, _parent, _scopeId));
													else return [createVNode(unref(Table), null, {
														default: withCtx(() => [createVNode(unref(TableHeader), null, {
															default: withCtx(() => [createVNode(unref(TableRow), null, {
																default: withCtx(() => [
																	createVNode(unref(TableHead), null, {
																		default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Customer")), 1)]),
																		_: 1
																	}),
																	createVNode(unref(TableHead), null, {
																		default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Status")), 1)]),
																		_: 1
																	}),
																	createVNode(unref(TableHead), null, {
																		default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Amount")), 1)]),
																		_: 1
																	})
																]),
																_: 1
															})]),
															_: 1
														}), createVNode(unref(TableBody), null, {
															default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
																return createVNode(unref(TableRow), { key: order.email }, {
																	default: withCtx(() => [
																		createVNode(unref(TableCell), null, {
																			default: withCtx(() => [createVNode("div", { class: "font-medium" }, toDisplayString(order.customer), 1), createVNode("div", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
																			_: 2
																		}, 1024),
																		createVNode(unref(TableCell), null, {
																			default: withCtx(() => [createVNode(unref(Badge), { variant: "secondary" }, {
																				default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Complete")), 1)]),
																				_: 1
																			})]),
																			_: 1
																		}),
																		createVNode(unref(TableCell), { class: "font-medium" }, {
																			default: withCtx(() => [createTextVNode(toDisplayString(order.amount), 1)]),
																			_: 2
																		}, 1024)
																	]),
																	_: 2
																}, 1024);
															}), 64))]),
															_: 1
														})]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(unref(CardHeader), null, {
											default: withCtx(() => [createVNode(unref(CardTitle), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Recent reports")), 1)]),
												_: 1
											}), createVNode(unref(CardDescription), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("A table layout with avatars, data, and action states.")), 1)]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(CardContent), null, {
											default: withCtx(() => [createVNode(unref(Table), null, {
												default: withCtx(() => [createVNode(unref(TableHeader), null, {
													default: withCtx(() => [createVNode(unref(TableRow), null, {
														default: withCtx(() => [
															createVNode(unref(TableHead), null, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Customer")), 1)]),
																_: 1
															}),
															createVNode(unref(TableHead), null, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Status")), 1)]),
																_: 1
															}),
															createVNode(unref(TableHead), null, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Amount")), 1)]),
																_: 1
															})
														]),
														_: 1
													})]),
													_: 1
												}), createVNode(unref(TableBody), null, {
													default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
														return createVNode(unref(TableRow), { key: order.email }, {
															default: withCtx(() => [
																createVNode(unref(TableCell), null, {
																	default: withCtx(() => [createVNode("div", { class: "font-medium" }, toDisplayString(order.customer), 1), createVNode("div", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
																	_: 2
																}, 1024),
																createVNode(unref(TableCell), null, {
																	default: withCtx(() => [createVNode(unref(Badge), { variant: "secondary" }, {
																		default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Complete")), 1)]),
																		_: 1
																	})]),
																	_: 1
																}),
																createVNode(unref(TableCell), { class: "font-medium" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(order.amount), 1)]),
																	_: 2
																}, 1024)
															]),
															_: 2
														}, 1024);
													}), 64))]),
													_: 1
												})]),
												_: 1
											})]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(Card), null, {
									default: withCtx(() => [createVNode(unref(CardHeader), null, {
										default: withCtx(() => [createVNode(unref(CardTitle), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Recent reports")), 1)]),
											_: 1
										}), createVNode(unref(CardDescription), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("A table layout with avatars, data, and action states.")), 1)]),
											_: 1
										})]),
										_: 1
									}), createVNode(unref(CardContent), null, {
										default: withCtx(() => [createVNode(unref(Table), null, {
											default: withCtx(() => [createVNode(unref(TableHeader), null, {
												default: withCtx(() => [createVNode(unref(TableRow), null, {
													default: withCtx(() => [
														createVNode(unref(TableHead), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Customer")), 1)]),
															_: 1
														}),
														createVNode(unref(TableHead), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Status")), 1)]),
															_: 1
														}),
														createVNode(unref(TableHead), null, {
															default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Amount")), 1)]),
															_: 1
														})
													]),
													_: 1
												})]),
												_: 1
											}), createVNode(unref(TableBody), null, {
												default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
													return createVNode(unref(TableRow), { key: order.email }, {
														default: withCtx(() => [
															createVNode(unref(TableCell), null, {
																default: withCtx(() => [createVNode("div", { class: "font-medium" }, toDisplayString(order.customer), 1), createVNode("div", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
																_: 2
															}, 1024),
															createVNode(unref(TableCell), null, {
																default: withCtx(() => [createVNode(unref(Badge), { variant: "secondary" }, {
																	default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Complete")), 1)]),
																	_: 1
																})]),
																_: 1
															}),
															createVNode(unref(TableCell), { class: "font-medium" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(order.amount), 1)]),
																_: 2
															}, 1024)
														]),
														_: 2
													}, 1024);
												}), 64))]),
												_: 1
											})]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(unref(TabsContent), { value: "notifications" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(Card), null, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) {
											_push(ssrRenderComponent(unref(CardHeader), null, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) {
														_push(ssrRenderComponent(unref(CardTitle), null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(_ctx.$t("Notifications"))}`);
																else return [createTextVNode(toDisplayString(_ctx.$t("Notifications")), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
														_push(ssrRenderComponent(unref(CardDescription), null, {
															default: withCtx((_, _push, _parent, _scopeId) => {
																if (_push) _push(`${ssrInterpolate(_ctx.$t("You are all caught up."))}`);
																else return [createTextVNode(toDisplayString(_ctx.$t("You are all caught up.")), 1)];
															}),
															_: 1
														}, _parent, _scopeId));
													} else return [createVNode(unref(CardTitle), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Notifications")), 1)]),
														_: 1
													}), createVNode(unref(CardDescription), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("You are all caught up.")), 1)]),
														_: 1
													})];
												}),
												_: 1
											}, _parent, _scopeId));
											_push(ssrRenderComponent(unref(CardContent), { class: "text-sm text-muted-foreground" }, {
												default: withCtx((_, _push, _parent, _scopeId) => {
													if (_push) _push(`${ssrInterpolate(_ctx.$t("No new notifications are available."))}`);
													else return [createTextVNode(toDisplayString(_ctx.$t("No new notifications are available.")), 1)];
												}),
												_: 1
											}, _parent, _scopeId));
										} else return [createVNode(unref(CardHeader), null, {
											default: withCtx(() => [createVNode(unref(CardTitle), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Notifications")), 1)]),
												_: 1
											}), createVNode(unref(CardDescription), null, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("You are all caught up.")), 1)]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(CardContent), { class: "text-sm text-muted-foreground" }, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("No new notifications are available.")), 1)]),
											_: 1
										})];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(Card), null, {
									default: withCtx(() => [createVNode(unref(CardHeader), null, {
										default: withCtx(() => [createVNode(unref(CardTitle), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Notifications")), 1)]),
											_: 1
										}), createVNode(unref(CardDescription), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("You are all caught up.")), 1)]),
											_: 1
										})]),
										_: 1
									}), createVNode(unref(CardContent), { class: "text-sm text-muted-foreground" }, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("No new notifications are available.")), 1)]),
										_: 1
									})]),
									_: 1
								})];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(unref(TabsList), null, {
							default: withCtx(() => [
								createVNode(unref(TabsTrigger), { value: "overview" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Overview")), 1)]),
									_: 1
								}),
								createVNode(unref(TabsTrigger), { value: "analytics" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Analytics")), 1)]),
									_: 1
								}),
								createVNode(unref(TabsTrigger), { value: "reports" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Reports")), 1)]),
									_: 1
								}),
								createVNode(unref(TabsTrigger), { value: "notifications" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Notifications")), 1)]),
									_: 1
								})
							]),
							_: 1
						}),
						createVNode(unref(TabsContent), {
							value: "overview",
							class: "space-y-6"
						}, {
							default: withCtx(() => [
								createVNode("section", { class: "grid gap-4 md:grid-cols-2 lg:grid-cols-4" }, [(openBlock(), createBlock(Fragment, null, renderList(metrics, (metric) => {
									return createVNode(unref(Card), { key: metric.label }, {
										default: withCtx(() => [createVNode(unref(CardHeader), { class: "flex flex-row items-center justify-between space-y-0 pb-2" }, {
											default: withCtx(() => [createVNode(unref(CardTitle), { class: "text-sm font-medium" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t(metric.label)), 1)]),
												_: 2
											}, 1024), createVNode(unref(Icon), {
												name: metric.icon,
												class: "size-4 text-muted-foreground"
											}, null, 8, ["name"])]),
											_: 2
										}, 1024), createVNode(unref(CardContent), null, {
											default: withCtx(() => [createVNode("div", { class: "text-2xl font-bold" }, toDisplayString(metric.value), 1), createVNode("p", { class: "text-xs text-muted-foreground" }, toDisplayString(_ctx.$t(metric.change)), 1)]),
											_: 2
										}, 1024)]),
										_: 2
									}, 1024);
								}), 64))]),
								createVNode("section", { class: "grid gap-6 lg:grid-cols-7" }, [createVNode(unref(Card), { class: "lg:col-span-4" }, {
									default: withCtx(() => [createVNode(unref(CardHeader), null, {
										default: withCtx(() => [createVNode(unref(CardTitle), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Overview")), 1)]),
											_: 1
										}), createVNode(unref(CardDescription), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Monthly revenue performance")), 1)]),
											_: 1
										})]),
										_: 1
									}), createVNode(unref(CardContent), null, {
										default: withCtx(() => [createVNode("div", { class: "h-72" }, [(openBlock(), createBlock("svg", {
											viewBox: "0 0 800 280",
											class: "size-full overflow-visible",
											preserveAspectRatio: "none",
											role: "img",
											"aria-label": _ctx.$t("Revenue line chart")
										}, [(openBlock(), createBlock(Fragment, null, renderList([
											40,
											100,
											160,
											220
										], (position) => {
											return createVNode("line", {
												key: position,
												x1: "0",
												x2: "800",
												y1: position,
												y2: position,
												stroke: "var(--border)",
												"stroke-dasharray": "4 4"
											}, null, 8, ["y1", "y2"]);
										}), 64)), createVNode("path", {
											d: "M0 215 C50 200 60 170 110 180 S165 125 220 145 S285 190 330 130 S395 90 440 110 S500 60 550 95 S625 145 670 80 S735 25 800 45",
											fill: "none",
											stroke: "var(--primary)",
											"stroke-linecap": "round",
											"stroke-width": "5"
										})], 8, ["aria-label"]))]), createVNode("div", { class: "mt-2 flex justify-between text-xs text-muted-foreground" }, [
											createVNode("span", null, toDisplayString(_ctx.$t("Jan")), 1),
											createVNode("span", null, toDisplayString(_ctx.$t("Feb")), 1),
											createVNode("span", null, toDisplayString(_ctx.$t("Mar")), 1),
											createVNode("span", null, toDisplayString(_ctx.$t("Apr")), 1),
											createVNode("span", null, toDisplayString(_ctx.$t("May")), 1),
											createVNode("span", null, toDisplayString(_ctx.$t("Jun")), 1)
										])]),
										_: 1
									})]),
									_: 1
								}), createVNode(unref(Card), { class: "lg:col-span-3" }, {
									default: withCtx(() => [createVNode(unref(CardHeader), null, {
										default: withCtx(() => [createVNode(unref(CardTitle), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Recent sales")), 1)]),
											_: 1
										}), createVNode(unref(CardDescription), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("You made 265 sales this month.")), 1)]),
											_: 1
										})]),
										_: 1
									}), createVNode(unref(CardContent), { class: "space-y-6" }, {
										default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
											return createVNode("div", {
												key: order.email,
												class: "flex items-center"
											}, [
												createVNode(unref(Avatar), { class: "size-9" }, {
													default: withCtx(() => [createVNode(unref(AvatarFallback), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(order.initials), 1)]),
														_: 2
													}, 1024)]),
													_: 2
												}, 1024),
												createVNode("div", { class: "ml-4 space-y-1" }, [createVNode("p", { class: "text-sm font-medium leading-none" }, toDisplayString(order.customer), 1), createVNode("p", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
												createVNode("div", { class: "ml-auto font-medium" }, toDisplayString(order.amount), 1)
											]);
										}), 64))]),
										_: 1
									})]),
									_: 1
								})]),
								createVNode("section", { class: "grid gap-6 lg:grid-cols-3" }, [createVNode(unref(Card), { class: "lg:col-span-2" }, {
									default: withCtx(() => [createVNode(unref(CardHeader), { class: "flex flex-row items-center" }, {
										default: withCtx(() => [createVNode("div", { class: "grid gap-1" }, [createVNode(unref(CardTitle), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Project activity")), 1)]),
											_: 1
										}), createVNode(unref(CardDescription), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Your team completed 24 tasks this week.")), 1)]),
											_: 1
										})]), createVNode(unref(ZButton), {
											variant: "outline",
											size: "sm",
											class: "ml-auto"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("View all")), 1)]),
											_: 1
										})]),
										_: 1
									}), createVNode(unref(CardContent), { class: "space-y-5" }, {
										default: withCtx(() => [
											createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Design system refresh")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("78%")), 1)]), createVNode(unref(Progress), { "model-value": 78 })]),
											createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Customer portal")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("54%")), 1)]), createVNode(unref(Progress), { "model-value": 54 })]),
											createVNode("div", null, [createVNode("div", { class: "mb-2 flex justify-between text-sm" }, [createVNode("span", null, toDisplayString(_ctx.$t("Mobile application")), 1), createVNode("span", { class: "text-muted-foreground" }, toDisplayString(_ctx.$t("31%")), 1)]), createVNode(unref(Progress), { "model-value": 31 })])
										]),
										_: 1
									})]),
									_: 1
								}), createVNode(unref(Card), null, {
									default: withCtx(() => [createVNode(unref(CardHeader), null, {
										default: withCtx(() => [createVNode(unref(CardTitle), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Quick actions")), 1)]),
											_: 1
										}), createVNode(unref(CardDescription), null, {
											default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Common controls and feedback.")), 1)]),
											_: 1
										})]),
										_: 1
									}), createVNode(unref(CardContent), { class: "space-y-3" }, {
										default: withCtx(() => [
											createVNode(unref(Input), { placeholder: _ctx.$t("Search anything...") }, null, 8, ["placeholder"]),
											createVNode("div", { class: "flex gap-2" }, [createVNode(unref(ZButton), { class: "flex-1" }, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Save")), 1)]),
												_: 1
											}), createVNode(unref(ZButton), {
												variant: "secondary",
												class: "flex-1"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Cancel")), 1)]),
												_: 1
											})]),
											createVNode("div", { class: "flex flex-wrap gap-2 pt-2" }, [
												createVNode(unref(Badge), null, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Default")), 1)]),
													_: 1
												}),
												createVNode(unref(Badge), { variant: "secondary" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Secondary")), 1)]),
													_: 1
												}),
												createVNode(unref(Badge), { variant: "outline" }, {
													default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Outline")), 1)]),
													_: 1
												})
											])
										]),
										_: 1
									})]),
									_: 1
								})])
							]),
							_: 1
						}),
						createVNode(unref(TabsContent), { value: "analytics" }, {
							default: withCtx(() => [createVNode(unref(Card), null, {
								default: withCtx(() => [createVNode(unref(CardHeader), null, {
									default: withCtx(() => [createVNode(unref(CardTitle), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Monthly activity")), 1)]),
										_: 1
									}), createVNode(unref(CardDescription), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("A bar chart mockup using the active component theme.")), 1)]),
										_: 1
									})]),
									_: 1
								}), createVNode(unref(CardContent), null, {
									default: withCtx(() => [createVNode("div", { class: "flex h-80 items-end gap-3 border-b px-4 pt-6" }, [(openBlock(), createBlock(Fragment, null, renderList(bars, (height, index) => {
										return createVNode("div", {
											key: index,
											class: "flex flex-1 items-end"
										}, [createVNode("div", {
											class: "w-full rounded-t-sm bg-primary transition-all",
											style: { height: `${height}%` }
										}, null, 4)]);
									}), 64))]), createVNode("div", { class: "mt-3 grid grid-cols-12 text-center text-xs text-muted-foreground" }, [(openBlock(), createBlock(Fragment, null, renderList([
										"Jan",
										"Feb",
										"Mar",
										"Apr",
										"May",
										"Jun",
										"Jul",
										"Aug",
										"Sep",
										"Oct",
										"Nov",
										"Dec"
									], (month) => {
										return createVNode("span", { key: month }, toDisplayString(_ctx.$t(month)), 1);
									}), 64))])]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(unref(TabsContent), { value: "reports" }, {
							default: withCtx(() => [createVNode(unref(Card), null, {
								default: withCtx(() => [createVNode(unref(CardHeader), null, {
									default: withCtx(() => [createVNode(unref(CardTitle), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Recent reports")), 1)]),
										_: 1
									}), createVNode(unref(CardDescription), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("A table layout with avatars, data, and action states.")), 1)]),
										_: 1
									})]),
									_: 1
								}), createVNode(unref(CardContent), null, {
									default: withCtx(() => [createVNode(unref(Table), null, {
										default: withCtx(() => [createVNode(unref(TableHeader), null, {
											default: withCtx(() => [createVNode(unref(TableRow), null, {
												default: withCtx(() => [
													createVNode(unref(TableHead), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Customer")), 1)]),
														_: 1
													}),
													createVNode(unref(TableHead), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Status")), 1)]),
														_: 1
													}),
													createVNode(unref(TableHead), null, {
														default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Amount")), 1)]),
														_: 1
													})
												]),
												_: 1
											})]),
											_: 1
										}), createVNode(unref(TableBody), null, {
											default: withCtx(() => [(openBlock(), createBlock(Fragment, null, renderList(orders, (order) => {
												return createVNode(unref(TableRow), { key: order.email }, {
													default: withCtx(() => [
														createVNode(unref(TableCell), null, {
															default: withCtx(() => [createVNode("div", { class: "font-medium" }, toDisplayString(order.customer), 1), createVNode("div", { class: "text-sm text-muted-foreground" }, toDisplayString(order.email), 1)]),
															_: 2
														}, 1024),
														createVNode(unref(TableCell), null, {
															default: withCtx(() => [createVNode(unref(Badge), { variant: "secondary" }, {
																default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Complete")), 1)]),
																_: 1
															})]),
															_: 1
														}),
														createVNode(unref(TableCell), { class: "font-medium" }, {
															default: withCtx(() => [createTextVNode(toDisplayString(order.amount), 1)]),
															_: 2
														}, 1024)
													]),
													_: 2
												}, 1024);
											}), 64))]),
											_: 1
										})]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						}),
						createVNode(unref(TabsContent), { value: "notifications" }, {
							default: withCtx(() => [createVNode(unref(Card), null, {
								default: withCtx(() => [createVNode(unref(CardHeader), null, {
									default: withCtx(() => [createVNode(unref(CardTitle), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Notifications")), 1)]),
										_: 1
									}), createVNode(unref(CardDescription), null, {
										default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("You are all caught up.")), 1)]),
										_: 1
									})]),
									_: 1
								}), createVNode(unref(CardContent), { class: "text-sm text-muted-foreground" }, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("No new notifications are available.")), 1)]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`</div></main>`);
		};
	}
});
// src/client/pages/components.vue
var _sfc_setup = components_vue_vue_type_script_setup_true_lang_default.setup;
components_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/components.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var components_default = components_vue_vue_type_script_setup_true_lang_default;
export { components_default as default };
