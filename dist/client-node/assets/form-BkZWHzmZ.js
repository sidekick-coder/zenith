import { defineComponent, inject, mergeProps, provide, renderSlot, toValue, unref, useSSRContext, withCtx } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
import { Slot, useId } from "reka-ui";
import { ErrorMessage, Field as FormField, FieldContextKey, useFieldError, useIsFieldDirty, useIsFieldTouched, useIsFieldValid } from "vee-validate";
import { t as cn } from "./utils-BtFfXn2s.js";
import { t as Label_default } from "./input-DLDSGtZ-.js";
// src/client/components/ui/form/injectionKeys.ts
var FORM_ITEM_INJECTION_KEY = Symbol();
// src/client/components/ui/form/useFormField.ts
function useFormField() {
	const fieldContext = inject(FieldContextKey);
	const fieldItemContext = inject(FORM_ITEM_INJECTION_KEY);
	if (!fieldContext) throw new Error("useFormField should be used within <FormField>");
	const { name } = fieldContext;
	const id = fieldItemContext;
	const fieldState = {
		valid: useIsFieldValid(name),
		isDirty: useIsFieldDirty(name),
		isTouched: useIsFieldTouched(name),
		error: useFieldError(name)
	};
	return {
		id,
		name,
		formItemId: `${id}-form-item`,
		formDescriptionId: `${id}-form-item-description`,
		formMessageId: `${id}-form-item-message`,
		...fieldState
	};
}
// src/client/components/ui/form/FormControl.vue?vue&type=script&setup=true&lang.ts
var FormControl_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FormControl",
	__ssrInlineRender: true,
	setup(__props) {
		const { error, formItemId, formDescriptionId, formMessageId } = useFormField();
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Slot), mergeProps({
				id: unref(formItemId),
				"data-slot": "form-control",
				"aria-describedby": !unref(error) ? `${unref(formDescriptionId)}` : `${unref(formDescriptionId)} ${unref(formMessageId)}`,
				"aria-invalid": !!unref(error)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/form/FormControl.vue
var _sfc_setup$4 = FormControl_vue_vue_type_script_setup_true_lang_default.setup;
FormControl_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/form/FormControl.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var FormControl_default = FormControl_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/form/FormDescription.vue?vue&type=script&setup=true&lang.ts
var FormDescription_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FormDescription",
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
		const { formDescriptionId } = useFormField();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<p${ssrRenderAttrs(mergeProps({
				id: unref(formDescriptionId),
				"data-slot": "form-description",
				class: unref(cn)("text-muted-foreground text-sm", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</p>`);
		};
	}
});
// src/client/components/ui/form/FormDescription.vue
var _sfc_setup$3 = FormDescription_vue_vue_type_script_setup_true_lang_default.setup;
FormDescription_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/form/FormDescription.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var FormDescription_default = FormDescription_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/form/FormItem.vue?vue&type=script&setup=true&lang.ts
var FormItem_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FormItem",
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
		const id = useId();
		provide(FORM_ITEM_INJECTION_KEY, id);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				"data-slot": "form-item",
				class: unref(cn)("grid gap-2", props.class)
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
// src/client/components/ui/form/FormItem.vue
var _sfc_setup$2 = FormItem_vue_vue_type_script_setup_true_lang_default.setup;
FormItem_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/form/FormItem.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var FormItem_default = FormItem_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/form/FormLabel.vue?vue&type=script&setup=true&lang.ts
var FormLabel_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FormLabel",
	__ssrInlineRender: true,
	props: {
		for: {},
		asChild: { type: Boolean },
		as: { type: [
			String,
			Object,
			Function
		] },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	setup(__props) {
		const props = __props;
		const { error, formItemId } = useFormField();
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(Label_default), mergeProps({
				"data-slot": "form-label",
				"data-error": !!unref(error),
				class: unref(cn)("data-[error=true]:text-destructive-foreground", props.class),
				for: unref(formItemId)
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// src/client/components/ui/form/FormLabel.vue
var _sfc_setup$1 = FormLabel_vue_vue_type_script_setup_true_lang_default.setup;
FormLabel_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/form/FormLabel.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FormLabel_default = FormLabel_vue_vue_type_script_setup_true_lang_default;
// src/client/components/ui/form/FormMessage.vue?vue&type=script&setup=true&lang.ts
var FormMessage_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FormMessage",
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
		const { name, formMessageId } = useFormField();
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(ErrorMessage), mergeProps({
				id: unref(formMessageId),
				"data-slot": "form-message",
				as: "p",
				name: toValue(unref(name)),
				class: unref(cn)("text-destructive-foreground dark:text-destructive text-sm", props.class)
			}, _attrs), null, _parent));
		};
	}
});
// src/client/components/ui/form/FormMessage.vue
var _sfc_setup = FormMessage_vue_vue_type_script_setup_true_lang_default.setup;
FormMessage_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/client/components/ui/form/FormMessage.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var FormMessage_default = FormMessage_vue_vue_type_script_setup_true_lang_default;
export { FormDescription_default as a, FormItem_default as i, FormMessage_default as n, FormControl_default as o, FormLabel_default as r, FormField as t };
