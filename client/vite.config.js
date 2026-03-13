import { defineConfig } from "vitest/config";

const now = new Date();

export default defineConfig({
	assetsInclude: ["./src/images/**/*.*"],
	build: {
		emptyOutDir: true,
		minify: false,
		outDir: "./dist",
		rollupOptions: {
			output: {
				assetFileNames: `assets/[name].[ext]`,
				chunkFileNames: `assets/[name].js`,
				entryFileNames: `assets/[name].js`,
			},
		},
	},
	define: {
		"__APP_VERSION__": JSON.stringify(process.env.npm_package_version),
		"__BUILD_DATE__": JSON.stringify(now.getDate() + "/" + (now.getMonth() + 1) + "/" + now.getFullYear() + " - " + now.getHours() + ":" + now.getMinutes()),
	},
	plugins: [],
	server: {
		open: true,
		port: 5828,
	},
	test: {
		environment: "happy-dom",
	},
});