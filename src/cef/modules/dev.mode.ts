import { guiNames } from "../../shared/gui";
import { CEF } from "./CEF";

if (location.host.includes(":5173")) {
	var mp = {
		trigger: (eventName: string, ...args: any[]) => {
			console.log("[TRIGGER]", eventName, ...args);
		},
		invoke: (eventName: string, ...args: any[]) => {
			console.log("[INVOKE]", eventName, ...args);
		},
	} as Mp;
	// @ts-ignore
	globalThis.mp = mp;
	CEF.setId(1);
	
	// Добавляем глобальную функцию для открытия GUI из консоли
	// @ts-ignore
	globalThis.openGui = (guiName: string) => {
		CEF.gui.setGui(guiName as any);
		console.log(`Открыт GUI: ${guiName}`);
		
		// Если открываем tablet, переходим на страницу vehicles
		if (guiName === "tablet" || guiName === "vehicles") {
			setTimeout(() => {
				// @ts-ignore
				if (globalThis.tabletComponent) {
					// @ts-ignore
					globalThis.tabletComponent.setState({ currentPage: "vehicles" });
				}
			}, 1000);
		}
	};
	
	if (location.href.includes("inventory_test")) {
		setTimeout(() => {
			CEF.gui.setGui("inventory");
		}, 100);
	}
	
	// Улучшенная проверка параметра test
	const urlParams = new URLSearchParams(window.location.search);
	const testGui = urlParams.get("test");
	if (testGui) {
		setTimeout(() => {
			CEF.gui.setGui(testGui.replace(/#/g, "") as any);
			console.log(`Открыт GUI из URL: ${testGui}`);
			
			// Если открываем tablet, переходим на страницу vehicles
			if (testGui === "tablet" || testGui === "vehicles") {
				setTimeout(() => {
					// @ts-ignore
					if (globalThis.tabletComponent) {
						// @ts-ignore
						globalThis.tabletComponent.setState({ currentPage: "vehicles" });
					}
				}, 1000);
			}
		}, 500);
	}
}

export let devPages: {
	name: string;
	gui: guiNames;
	onClick: () => void;
}[] = [];
export let registerDebugPage = (
	name: string,
	gui: guiNames,
	onClick?: () => void,
) => {
	let pages = [...devPages];
	if (pages.find((q) => q.name === name))
		pages.find((q) => q.name === name).onClick = onClick;
	else pages.push({ name, gui, onClick });
	devPages = pages;
};

export class Vector3 {
	x: number;
	y: number;
	z: number;
	constructor(x: number, y: number, z: number) {
		this.x = x;
		this.y = y;
		this.z = z;
	}
}
// @ts-ignore
if (globalThis.mp) globalThis.mp.Vector3 = Vector3 as any;
