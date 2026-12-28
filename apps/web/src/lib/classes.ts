import { cva } from 'cva';

export const text = cva('', {
	variants: {
		color: {
			accent: 'text-ctp-pink',
			primary: 'text-ctp-text',
			secondary: 'text-ctp-subtext1',
			tertiary: 'text-ctp-subtext0',
		},
		size: {
			sm: 'text-sm',
			base: 'text-base',
			md: 'text-md',
			lg: 'text-lg',
			xl: 'text-xl',
			['2xl']: 'text-2xl',
			['3xl']: 'text-[1.75rem]',
			['4xl']: 'text-4xl',
		},
		font: {
			display: 'font-display',
			sans: 'font-sans',
			mono: 'font-mono',
		},
		weight: {
			normal: 'font-normal',
			medium: 'font-medium',
			semibold: 'font-semibold',
			bold: 'font-bold',
		},
		hover: {
			accent: 'hover:text-ctp-pink',
			underline: 'hover:underline hover:underline-offset-2',
			dim: 'hover:text-ctp-subtext1',
		},
		tracking: {
			tightest: 'tracking-tighter',
			tight: 'tracking-tight',
			normal: 'tracking-normal',
			wide: 'tracking-wide',
		},
		leading: {
			tight: 'leading-tight',
			snug: 'leading-snug',
			normal: 'leading-normal',
			relaxed: 'leading-relaxed',
		},
	},
});

// titles
export const pageTitle = text({
	font: 'display',
	weight: 'bold',
	size: '4xl',
	color: 'accent',
	tracking: 'tightest',
	leading: 'tight',
});

export const pageSubtitle = text({
	font: 'sans',
	weight: 'normal',
	size: '2xl',
	color: 'primary',
	tracking: 'tight',
	leading: 'relaxed',
});

// headings
export const heading = text({ font: 'display', weight: 'semibold', size: '2xl', color: 'accent' });
export const subHeading = text({
	font: 'display',
	weight: 'medium',
	size: 'lg',
	leading: 'snug',
	tracking: 'tight',
	color: 'secondary',
});

export const sectionHeading = text({
	color: 'tertiary',
	size: 'base',
	font: 'display',
	weight: 'medium',
	tracking: 'tight',
});

export const leadText = text({
	font: 'sans',
	weight: 'medium',
	size: 'lg',
	leading: 'relaxed',
	color: 'secondary',
});

// prose
export const caption = text({ size: 'sm', color: 'tertiary', weight: 'normal' });

// ramblings
export const ramblingHeader = text({
	font: 'display',
	weight: 'semibold',
	size: '3xl',
	color: 'accent',
	tracking: 'tight',
});
export const ramblingIcon = text({ color: 'accent' });
export const ramblingLabel = text({ color: 'secondary' });
