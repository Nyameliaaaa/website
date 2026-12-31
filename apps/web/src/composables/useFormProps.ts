import type Turnstile from '$components/forms/Turnstile.vue';
import { type InjectionKey, type Ref, inject } from 'vue';

export const formPropsKey: InjectionKey<{
	submit: (e?: Event) => Promise<unknown>;
	turnstileRef: Ref<InstanceType<typeof Turnstile> | undefined>;
}> = Symbol('formProps');

export const useFormProps = () => {
	const state = inject(formPropsKey);
	if (!state) throw new Error('useFormProps needs useFormMutation in a parent');
	return state;
};
