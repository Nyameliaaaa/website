import type { ButtonProps } from '$types/button';
import { type InjectionKey, inject } from 'vue';

export const buttonPropsKey: InjectionKey<ButtonProps> = Symbol('buttonProps');

export const useButtonProps = () => {
	const state = inject(buttonPropsKey);
	if (!state) throw new Error('useButtonProps needs useFormMutation in a parent');
	return state;
};
