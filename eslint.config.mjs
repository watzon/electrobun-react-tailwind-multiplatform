import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import { reactRefresh } from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

const typedFiles = ["**/*.{ts,tsx}"];

const recommendedTypeChecked = tseslint.configs.recommendedTypeChecked.map(
	(config) => ({
		...config,
		files: typedFiles,
	})
);

const strictTypeChecked = tseslint.configs.strictTypeChecked.map((config) => ({
	...config,
	files: typedFiles,
}));

export default defineConfig(
	{
		ignores: ["build/**", "dist/**", "node_modules/**"],
	},
	js.configs.recommended,
	...recommendedTypeChecked,
	...strictTypeChecked,
	{
		files: typedFiles,
		languageOptions: {
			ecmaVersion: "latest",
			sourceType: "module",
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
		},
		rules: {
			"@typescript-eslint/consistent-type-imports": [
				"error",
				{
					prefer: "type-imports",
					fixStyle: "separate-type-imports",
				},
			],
			"@typescript-eslint/no-explicit-any": "error",
			"@typescript-eslint/no-non-null-assertion": "error",
		},
	},
	{
		files: ["*.js"],
		languageOptions: {
			globals: {
				...globals.node,
			},
		},
	},
	{
		files: ["src/mainview/**/*.{ts,tsx}"],
		languageOptions: {
			globals: {
				...globals.browser,
			},
		},
	},
	{
		files: ["src/mainview/**/*.{ts,tsx}"],
		...reactHooks.configs.flat.recommended,
	},
	{
		files: ["src/mainview/**/*.{ts,tsx}"],
		...reactRefresh.configs.vite(),
		rules: {
			...reactRefresh.configs.vite().rules,
			"react-refresh/only-export-components": [
				"warn",
				{ allowExportNames: ["useTheme"] },
			],
		},
	},
	{
		files: ["src/mainview/components/ui/**/*.{ts,tsx}"],
		rules: {
			"react-refresh/only-export-components": "off",
		},
	},
	{
		files: ["src/bun/**/*.ts", "vite.config.ts", "electrobun.config.ts"],
		languageOptions: {
			globals: {
				...globals.node,
			},
		},
	}
);
