import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { rmSync, copyFileSync, mkdirSync, existsSync } from "fs";

export default defineConfig({
	server: {
		fs: {
			// Allow serving files from one level up to the project root
			allow: [".."],
		},
	},
	plugins: [
		react({
			babel: {
				plugins: [
					["@babel/plugin-proposal-decorators", { version: "legacy" }],
					["@babel/plugin-proposal-class-properties", { loose: true }],
				],
			},
		}),
		{
			name: "clean-cef-folder",
			buildStart() {
				const targetPath = path.resolve(
					__dirname,
					"../../server/client_packages/cef",
				);
				try {
					rmSync(targetPath, { recursive: true, force: true });
				} catch (error) {
					console.error(`Ошибка при удалении папки ${targetPath}:`, error);
				}
			},
		},
		{
			name: "copy-vehicles-assets",
			writeBundle() {
				const sourcePath = path.resolve(__dirname, "../shared/Vehicles");
				const targetPath = path.resolve(
					__dirname,
					"../../server/client_packages/cef/assets/Vehicles",
				);
				
				try {
					// Создаем папку Vehicles в assets, если её нет
					if (!existsSync(targetPath)) {
						mkdirSync(targetPath, { recursive: true });
					}
					
					// Копируем все файлы из src/shared/Vehicles в assets/Vehicles
					const fs = require('fs');
					const files = fs.readdirSync(sourcePath);
					
					files.forEach((file: string) => {
						const sourceFile = path.join(sourcePath, file);
						const targetFile = path.join(targetPath, file);
						copyFileSync(sourceFile, targetFile);
						console.log(`Скопирован файл: ${file} -> ${targetFile}`);
					});
				} catch (error) {
					console.error(`Ошибка при копировании файлов Vehicles:`, error);
				}
			},
		},
	],
	base: "./",
	build: {
		rollupOptions: {
			input: {
				cef: path.resolve(__dirname, "index.html"),
				sound: path.resolve(__dirname, "sound.html"),
			},
			output: {
				dir: "../../server/client_packages/cef",
			},
		},
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "src"),
		},
	},
});
