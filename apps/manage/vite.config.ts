import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// https://vite.dev/config/
export default defineConfig({
	root: resolve(__dirname, 'src/client'),
	publicDir: resolve(__dirname, 'src/client/public'),
	plugins: [vue()],
	build: {
		outDir: resolve(__dirname, 'dist'),
		emptyOutDir: true,
	},
});
