import type { TransitionAnimationPair } from 'astro';

export const forwards: TransitionAnimationPair = {
	old: {
		name: 'fadeOutUp',
		duration: '0.2s',
		easing: 'ease-in',
		fillMode: 'forwards',
	},
	new: {
		name: 'fadeInUp',
		duration: '0.3s',
		delay: '0.2s',
		easing: 'ease-out',
		fillMode: 'backwards',
	},
};

export const backwards: TransitionAnimationPair = {
	old: {
		name: 'fadeOutDown',
		duration: '0.2s',
		easing: 'ease-in',
		fillMode: 'forwards',
	},
	new: {
		name: 'fadeInDown',
		duration: '0.3s',
		delay: '0.2s',
		easing: 'ease-out',
		fillMode: 'backwards',
	},
};

export const transitionPair = { forwards, backwards };
