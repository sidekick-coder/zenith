import { createTextVNode, createVNode, defineComponent, mergeProps, ref, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { fetcher, toast, useForm, waitForServer } from "@sidekick-coder/zenith-kit/client";
import { FormTextField, FormTextarea, ZButton } from "@sidekick-coder/zenith-kit/components";
import { validator } from "@sidekick-coder/zenith-kit/shared";
import { n as Card_default, t as CardFooter_default } from "./CardFooter-BBIznYv2.js";
import { t as CardContent_default } from "./CardContent-DTyBQP2Q.js";
import { n as PageTitle_default, t as PageSubtitle_default } from "./PageSubtitle-B7mto3nU.js";
// src/client/pages/admin/plugins/install-git.vue?vue&type=script&setup=true&lang.ts
var install_git_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "install-git",
	__ssrInlineRender: true,
	setup(__props) {
		const loading = ref(false);
		const saving = ref(false);
		const schema = validator.create((v) => v.object({
			repository: v.string(),
			branch: v.string(),
			ssh_key_file: v.optional(v.string()),
			ssh_key: v.optional(v.string())
		}));
		const { handleSubmit } = useForm(schema);
		handleSubmit(async (payload) => {
			saving.value = true;
			const [error] = await fetcher.try("/api/plugins/install", {
				method: "POST",
				data: payload
			});
			if (error) {
				saving.value = false;
				return;
			}
			toast.success($t("Installed successfully"));
			await new Promise((resolve) => setTimeout(resolve, 800));
			waitForServer({ redirectTo: "/admin/plugins" });
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-4 py-2" }, _attrs))}><div class="flex-1">`);
			_push(ssrRenderComponent(PageTitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Install plugin"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Install plugin")), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(PageSubtitle_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("Instlal a new plugin"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("Instlal a new plugin")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(Card_default, { loading: loading.value }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(CardContent_default, { class: "space-y-6" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(ssrRenderComponent(unref(FormTextField), {
										name: "repository",
										label: _ctx.$t("Repository"),
										hint: _ctx.$t("The git repository URL of the plugin")
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(unref(FormTextField), {
										name: "branch",
										label: _ctx.$t("Branch"),
										hint: _ctx.$t("The branch of the plugin repository, e.g. stable, beta, etc.")
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(unref(FormTextField), {
										name: "ssh_key_file",
										hint: _ctx.$t("Path to the SSH key file inside the machine"),
										label: _ctx.$t("SSH Key File")
									}, null, _parent, _scopeId));
									_push(ssrRenderComponent(unref(FormTextarea), {
										name: "ssh_key",
										label: _ctx.$t("SSH Key"),
										hint: _ctx.$t("Paste the SSH key content here")
									}, null, _parent, _scopeId));
								} else return [
									createVNode(unref(FormTextField), {
										name: "repository",
										label: _ctx.$t("Repository"),
										hint: _ctx.$t("The git repository URL of the plugin")
									}, null, 8, ["label", "hint"]),
									createVNode(unref(FormTextField), {
										name: "branch",
										label: _ctx.$t("Branch"),
										hint: _ctx.$t("The branch of the plugin repository, e.g. stable, beta, etc.")
									}, null, 8, ["label", "hint"]),
									createVNode(unref(FormTextField), {
										name: "ssh_key_file",
										hint: _ctx.$t("Path to the SSH key file inside the machine"),
										label: _ctx.$t("SSH Key File")
									}, null, 8, ["hint", "label"]),
									createVNode(unref(FormTextarea), {
										name: "ssh_key",
										label: _ctx.$t("SSH Key"),
										hint: _ctx.$t("Paste the SSH key content here")
									}, null, 8, ["label", "hint"])
								];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(CardFooter_default, { class: "justify-end" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(unref(ZButton), {
									type: "submit",
									loading: saving.value
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(_ctx.$t("Install"))}`);
										else return [createTextVNode(toDisplayString(_ctx.$t("Install")), 1)];
									}),
									_: 1
								}, _parent, _scopeId));
								else return [createVNode(unref(ZButton), {
									type: "submit",
									loading: saving.value
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Install")), 1)]),
									_: 1
								}, 8, ["loading"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(CardContent_default, { class: "space-y-6" }, {
						default: withCtx(() => [
							createVNode(unref(FormTextField), {
								name: "repository",
								label: _ctx.$t("Repository"),
								hint: _ctx.$t("The git repository URL of the plugin")
							}, null, 8, ["label", "hint"]),
							createVNode(unref(FormTextField), {
								name: "branch",
								label: _ctx.$t("Branch"),
								hint: _ctx.$t("The branch of the plugin repository, e.g. stable, beta, etc.")
							}, null, 8, ["label", "hint"]),
							createVNode(unref(FormTextField), {
								name: "ssh_key_file",
								hint: _ctx.$t("Path to the SSH key file inside the machine"),
								label: _ctx.$t("SSH Key File")
							}, null, 8, ["hint", "label"]),
							createVNode(unref(FormTextarea), {
								name: "ssh_key",
								label: _ctx.$t("SSH Key"),
								hint: _ctx.$t("Paste the SSH key content here")
							}, null, 8, ["label", "hint"])
						]),
						_: 1
					}), createVNode(CardFooter_default, { class: "justify-end" }, {
						default: withCtx(() => [createVNode(unref(ZButton), {
							type: "submit",
							loading: saving.value
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("Install")), 1)]),
							_: 1
						}, 8, ["loading"])]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</form>`);
		};
	}
});
// src/client/pages/admin/plugins/install-git.vue
var _sfc_setup = install_git_vue_vue_type_script_setup_true_lang_default.setup;
install_git_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/pages/admin/plugins/install-git.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var install_git_default = install_git_vue_vue_type_script_setup_true_lang_default;
export { install_git_default as default };
