import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	base: '/assets/',
	plugins: [react()],
	build: {
		outDir: '../assets',
		emptyOutDir: false,
		rollupOptions: {
			input: 'src/main.jsx',
			output: {
				inlineDynamicImports: true,
				entryFileNames: 'configurator.js',
				assetFileNames: 'configurator[extname]',
			},
		},
	},
});
