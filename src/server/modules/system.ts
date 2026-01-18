import { systemUtil, Vector3Shared } from "../../shared/system";
import { User } from "./user";
import colors from "colors";
import { business } from "./business";
import { CustomEvent, eventsPerfomanceTestResults } from "./custom.event";
import fs from "fs";
import { fractionChest } from "./chest";
import { DynamicBlipOption } from "../../shared/dynamicBlip";
import { DynamicBlip } from "./dynamicBlip";
import { FamilyLogType, FileLogType } from "../../shared/log";
import { exec } from "child_process";
import md5 from "md5";
import { LogEntity, LogFamilyEntity } from "./typeorm/entities/log";
import { UserEntity } from "./typeorm/entities/user";
import { Vehicle } from "./vehicles";
import { FamilyEntity } from "./typeorm/entities/family";
import { SyncClass } from "./sync";
import { createDynamicPed } from "./npc";
import { houses } from "./houses";
import querystring from "querystring";
import fetch from "node-fetch";
import { UserQuestManager } from "./advancedQuests/userQuestManager";
import { dbLogsConnection } from "./typeorm/logs";
import BattlePass from "./battlePass";
import { langStringDefault } from "../../shared/lang";
import { DEFAULT_SELECTED_LANG } from "../../shared/lang/default";

// 🎨 Современная цветовая схема консоли 2025 с локализацией
colors.setTheme({
	// Основные категории с яркими цветами
	success: ["green", "bold"],
	error: ["red", "bold"],
	warning: ["yellow", "bold"],
	info: ["cyan", "bold"],
	debug: ["cyan", "dim"],
	verbose: ["blue", "dim"],
	
	// Системные сообщения
	startup: ["green", "bold"],
	ready: ["green", "bold"],
	shutdown: ["red", "bold"],
	
	// Игроки
	playerConnect: ["green"],
	playerDisconnect: ["grey"],
	
	// База данных
	database: ["cyan", "bold"],
	databaseError: ["red", "bold"],
	
	// Специальные
	input: ["white", "bold"],
	prompt: ["yellow"],
	data: ["grey"],
	help: ["cyan"],
	
	// Золотые заголовки
	gold: ["yellow", "bold"],
	header: ["yellow", "bold", "underline"],
	
	// Дополнительные цвета
	performance: ["magenta"],
	security: ["red"],
	system: ["cyan"]
});

CustomEvent.registerClient("srv:log", (player: PlayerMp, text: string) => {
	console.log(text);
});

CustomEvent.registerCef("srv:log", (player: PlayerMp, text: string) => {
	console.log(text);
});

let playersConsoleStream: PlayerMp[] = [];

setInterval(() => {
	if (mp.config.announce) return;
	playersConsoleStream = mp.players
		.toArray()
		.filter((q) => q.user && q.user.admin_level >= 6 && !!q.user.socket);
}, 10000);

// FastDL-Sync to cdn.arsgame.pro
// setTimeout(async () => {
//         console.log('FastDL started');
//         exec(`rclone sync ./fastdl_snapshot/ onyx:onyx/fastdl-${DEFAULT_SELECTED_LANG}`, (error, stdout, stderr) => {
//             if (error) {
//                 console.error(`Error: ${error.message}`);
//                 return;
//             }
//             if (stderr) {
//                 console.error(`Stderr: ${stderr}`);
//                 return;
//             }
//             console.log('FastDL done');
//         });
// }, 70000);

function writeLastMessageData(...text: any) {
	playersConsoleStream.map((player) => {
		if (!mp.players.exists(player)) return;
		const user = player.user;
		if (!user) return;
		if (user.admin_level < 6) return;
		if (!user.socket) return;
		CustomEvent.triggerClientSocket(player, "editor:serverConsole", ...text);
	});
	SystemClass.lastMessageLog.push(...text);
	if (SystemClass.lastMessageLog.length > 50)
		SystemClass.lastMessageLog.splice(0, 20);
}

function b64EncodeUnicode(str: string) {
	return btoa(
		encodeURIComponent(str).replace(
			/%([0-9A-F]{2})/g,
			function toSolidBytes(match, p1) {
				// @ts-ignore
				return String.fromCharCode("0x" + p1);
			},
		),
	);
}

function b64DecodeUnicode(str: string) {
	// Going backwards: from bytestream, to percent-encoding, to original string.
	return decodeURIComponent(
		atob(str)
			.split("")
			.map(function (c) {
				return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
			})
			.join(""),
	);
}

setInterval(() => {
	SystemClass.saveLogs();
	SystemClass.saveLogsFamily();
}, 40000);

class SystemClass extends systemUtil {
	static get rebootStarter() {
		return rebootStart;
	}
	/** Ist die x2-Aktion jetzt verfügbar? */
	static get playtimeCanNow() {
		return true;
	}



	private static saveLogList: LogEntity[] = [];
	static async saveLogs() {
		if (this.saveLogList.length === 0) return;
		await dbLogsConnection
			.createQueryBuilder()
			.insert()
			.into(LogEntity)
			.values(this.saveLogList)
			.execute();

		this.saveLogList = [];
	}

	private static saveLogFamilyList: LogFamilyEntity[] = [];
	static async saveLogsFamily() {
		if (this.saveLogFamilyList.length === 0) return;
		await dbLogsConnection
			.createQueryBuilder()
			.insert()
			.into(LogFamilyEntity)
			.values(this.saveLogFamilyList)
			.execute();

		this.saveLogFamilyList = [];
	}

	/** Локальное хранилище данных в формате Base64 */
	private static base64Data = new Map<string, string>();
	static getBase64(key: string) {
		const data = this.base64Data.get(key);
		return data ? b64DecodeUnicode(data) : null;
	}
	static setBase64(key: string, value: string) {
		this.base64Data.set(key, b64EncodeUnicode(value));
	}
	static base64Encode(value: string) {
		return b64EncodeUnicode(value);
	}
	static base64Decode(value: string) {
		return b64DecodeUnicode(value);
	}
	static clearBase64(key: string) {
		this.base64Data.delete(key);
	}
	static playerSignature(id: number) {
		let str = md5(id.toString());
		str = md5(str);
		str = md5(str);
		str = md5(str);
		return str;
	}
	private static dimensionIds = 10000000;
	/** Генерация уникального персонального измерения при каждом вызове */
	static get personalDimension() {
		this.dimensionIds++;
		return parseInt(`${this.dimensionIds}`);
	}
	static lastMessageLog: string[] = [];
	static debug = {
		// ✅ Успех - ярко-зеленый с локализацией
		success: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("success", ...text);
			if (formattedMessage) {
				console.log(colors.green.bold(formattedMessage));
			}
		},

		// 🔵 Ввод - белый жирный
		input: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("input", ...text);
			if (formattedMessage) {
				console.log(colors.white.bold(formattedMessage));
			}
		},

		// 📝 Подробности - синий приглушенный
		verbose: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("verbose", ...text);
			if (formattedMessage) {
				console.log(colors.blue.dim(formattedMessage));
			}
		},

		// 💬 Запрос - желтый
		prompt: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("prompt", ...text);
			if (formattedMessage) {
				console.log(colors.yellow(formattedMessage));
			}
		},

		// ℹ️ Информация - голубой жирный
		info: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("info", ...text);
			if (formattedMessage) {
				console.log(colors.cyan.bold(formattedMessage));
			}
		},

		// 📊 Данные - серый
		data: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("data", ...text);
			if (formattedMessage) {
				console.log(colors.grey(formattedMessage));
			}
		},

		// 🆘 Помощь - голубой
		help: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("help", ...text);
			if (formattedMessage) {
				console.log(colors.cyan(formattedMessage));
			}
		},

		// ⚠️ Предупреждение - желтый жирный
		warn: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("warning", ...text);
			if (formattedMessage) {
				console.log(colors.yellow.bold(formattedMessage));
			}
		},

		// 🔧 Отладка - белый жирный
		debug(...text: any) {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("debug", ...text);
			if (formattedMessage) {
				console.log(colors.white.bold(formattedMessage));
			}
		},
		debugShow: true,
		showDebug(status: boolean) {
			this.debug.debugShow = status;
		},

		// ❌ Ошибка - красный жирный
		error: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("error", ...text);
			if (formattedMessage) {
				console.log(colors.red.bold(formattedMessage));
			}
		},

		// 🚀 Запуск - зеленый с оранжевым акцентом
		startup: (...text: any) => {
			writeLastMessageData(...text);
			const message = text.length > 0 ? text.join(" ") : "🚀 Запуск";
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			console.log(`${timeStamp} ${colors.green.bold(message)}`);
		},

		// ✅ Готов - ярко-зеленый
		ready: (...text: any) => {
			writeLastMessageData(...text);
			const message = text.length > 0 ? text.join(" ") : "✅ Готов";
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			console.log(`${timeStamp} ${colors.green.bold(message)}`);
		},

		// 🔴 Остановка - красный
		shutdown: (...text: any) => {
			writeLastMessageData(...text);
			const message = text.length > 0 ? text.join(" ") : "🔴 Остановка";
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			console.log(`${timeStamp} ${colors.red.bold(message)}`);
		},

		// 👤➕ Подключение игрока - зеленый
		playerConnect: (playerName: string) => {
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			const message = `👤➕ Игрок подключился: ${playerName}`;
			writeLastMessageData(message);
			console.log(`${timeStamp} ${colors.green(message)}`);
		},

		// 👤➖ Отключение игрока - серый
		playerDisconnect: (playerName: string) => {
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			const message = `👤➖ Игрок отключился: ${playerName}`;
			writeLastMessageData(message);
			console.log(`${timeStamp} ${colors.grey(message)}`);
		},

		// 🗄️✅ База данных подключена - голубой жирный
		databaseConnected: () => {
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			const message = "🗄️✅ База данных подключена";
			writeLastMessageData(message);
			console.log(`${timeStamp} ${colors.cyan.bold(message)}`);
		},

		// 🗄️❌ Ошибка базы данных - красный жирный
		databaseError: (error: string) => {
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			const message = `🗄️❌ Ошибка базы данных: ${error}`;
			writeLastMessageData(message);
			console.log(`${timeStamp} ${colors.red.bold(message)}`);
		},

		// 📊 Производительность - фиолетовый
		performance: (...text: any) => {
			writeLastMessageData(...text);
			const message = `📊 Производительность: ${text.join(" ")}`;
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			console.log(`${timeStamp} ${colors.magenta(message)}`);
		},

		// 🔒 Безопасность - красный
		security: (...text: any) => {
			writeLastMessageData(...text);
			const message = `🔒 Безопасность: ${text.join(" ")}`;
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			console.log(`${timeStamp} ${colors.red(message)}`);
		},

		// ⚙️ Система - голубой
		system: (...text: any) => {
			writeLastMessageData(...text);
			const message = `⚙️ Система: ${text.join(" ")}`;
			const timeStamp = colors.yellow(`[${system.getTime(true)}]`);
			console.log(`${timeStamp} ${colors.cyan(message)}`);
		},

		// 🎨 Новые современные методы консоли 2025

		// 🌟 Неоновый стиль - для важных событий
		neon: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("neon", ...text);
			if (formattedMessage) {
				console.log(colors.green.bold.underline(formattedMessage));
			}
		},

		// ⚡ Электрический стиль - для быстрых операций
		electric: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("electric", ...text);
			if (formattedMessage) {
				console.log(colors.blue.bold.underline(formattedMessage));
			}
		},

		// 🔥 Плазменный стиль - для критических операций
		plasma: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("plasma", ...text);
			if (formattedMessage) {
				console.log(colors.magenta.bold.underline(formattedMessage));
			}
		},

		// 🌊 Квантовый стиль - для сложных операций
		quantum: (...text: any) => {
			writeLastMessageData(...text);
			const formattedMessage = formatConsoleMessage("quantum", ...text);
			if (formattedMessage) {
				console.log(colors.cyan.bold.underline(formattedMessage));
			}
		},

		// 📦 Загрузка модулей
		moduleLoad: (moduleName: string, status: 'loading' | 'loaded' | 'error', details?: string) => {
			const statusEmoji = {
				loading: '⏳',
				loaded: '✅',
				error: '❌'
			};
			
			const statusColor = {
				loading: colors.yellow,
				loaded: colors.green.bold,
				error: colors.red.bold
			};
			
			const message = `${statusEmoji[status]} Модуль: ${moduleName}${details ? ` - ${details}` : ''}`;
			writeLastMessageData(message);
			const formattedMessage = formatConsoleMessage("moduleLoad", message);
			if (formattedMessage) {
				console.log(statusColor[status](formattedMessage));
			}
		},

		// 📊 Красивая статистика сервера
		serverStats: (stats: { 
			players: number; 
			uptime: string; 
			memory: string; 
			cpu: string; 
		}) => {
			const header = createSectionHeader("📊 СТАТИСТИКА СЕРВЕРА", "cyan");
			console.log(header);
			
			const statsLines = [
				formatStats("👥 Игроки онлайн", stats.players, " чел.", "green"),
				formatStats("⏱️ Время работы", stats.uptime, "", "yellow"),
				formatStats("💾 Использование памяти", stats.memory, "", "magenta"),
				formatStats("🖥️ Загрузка CPU", stats.cpu, "", "cyan")
			];
			
			statsLines.forEach(line => console.log(`  ${line}`));
			console.log(colors.cyan("═".repeat(50)));
		},

		// 🎯 Логирование действий игроков
		playerAction: (playerName: string, action: string, details?: string) => {
			const message = `👤 ${playerName}: ${action}${details ? ` (${details})` : ''}`;
			writeLastMessageData(message);
			const formattedMessage = formatConsoleMessage("playerAction", message);
			if (formattedMessage) {
				console.log(colors.blue(formattedMessage));
			}
		},

		// 🔧 Команды администратора
		adminAction: (adminName: string, command: string, target?: string) => {
			const message = `🛡️ ${adminName} выполнил: ${command}${target ? ` на ${target}` : ''}`;
			writeLastMessageData(message);
			const formattedMessage = formatConsoleMessage("adminCommand", message);
			if (formattedMessage) {
				console.log(colors.yellow.bold(formattedMessage));
			}
		},

		// 🎨 Градиентный заголовок
		gradientHeader: (title: string) => {
			const line = "═".repeat(60);
			console.log(colors.yellow.bold(line));
			console.log(colors.cyan.bold(`    ${title.toUpperCase()}`));
			console.log(colors.yellow.bold(line));
		},

		// 🌈 Радужный текст для особых событий
		rainbow: (...text: any) => {
			writeLastMessageData(...text);
			const message = text.join(" ");
			console.log(colors.magenta.bold(`🌈 ${message}`));
		}
	};
	
	static createPed(
		pos: Vector3Mp,
		heading: number,
		model: HashOrString,
		freeze: boolean = true,
		invincible: boolean = true,
		dimension = 0,
	) {
		// Проверяем валидность модели
		if (!model || (typeof model === "string" && model.trim() === "")) {
			console.error(`[system.createPed] Неверная модель педа: ${model}`);
			return null;
		}
		
		if (!freeze)
			return createDynamicPed(pos, heading, model, invincible, dimension);
		
		// Создаем NPC с правильными настройками согласно документации RageMP
		let ped = mp.peds.new(
			typeof model === "number" ? model : mp.joaat(model),
			pos,
			{
				heading: heading,
				frozen: freeze, // Замораживаем NPC
				lockController: false,
				dynamic: false, // Статичный NPC
				invincible: invincible,
				dimension: dimension
			}
		);
		
		if (ped) {
			ped.setVariable("invincible", invincible);
			ped.setVariable("frozen", freeze);
			ped.dimension = dimension;
			
			// Отключаем агрессивность NPC
			ped.setVariable("aggressive", false);
		}
		return ped;
	}
	static saveAll(reboot = false) {
		User.saveAll();
		UserQuestManager.saveAll();
		BattlePass.saveAll();
		houses.saveAll();
		if (reboot) {
			business.saveAll();
			Vehicle.toArray()
				.filter((veh) => veh.entity)
				.map((veh) => {
					veh.entity.save();
				});
			//this.saveLogs();
			//this.saveLogsFamily()
		} else {
			business.saveAllWait();
		}
		fractionChest.saveAll();
	}
	static reboot(delayMinutes?: number) {
		if (!delayMinutes) delayMinutes = 0;
		rebootTimer = delayMinutes ? delayMinutes * 60 : 1;
		rebootStart = true;
		SyncClass.setData("serverReboot", rebootTimer);
	}
	static saveLog(
		name: FileLogType,
		log: string,
		user?: UserEntity,
		target?: number,
	) {
		const item = new LogEntity();
		item.text = log;
		item.type = name;
		item.userId = user.id;
		item.target = target;
		item.time = system.timestamp;
		this.saveLogList.push(item);
	}

	static saveLogFamily(
		name: FamilyLogType,
		amount: number,
		log: string,
		family?: FamilyEntity,
		target?: PlayerMp,
	) {
		const item = new LogFamilyEntity();
		item.text = log;
		item.type = name;
		item.familyId = family.id;
		item.count = amount;
		item.target = target && mp.players.exists(target) ? target.user.id : 0;
		item.targetName =
			target && mp.players.exists(target) ? target.user.name : "";
		item.time = system.timestamp;
		this.saveLogFamilyList.push(item);
	}

	static getLogsByType(type: FileLogType, limit = 1) {
		return dbLogsConnection.getRepository(LogEntity).find({
			where: { type },
			take: limit,
			order: { id: "DESC" },
		});
	}
	static saveLogText(name: FileLogType, log: string) {
		fs.appendFile(
			"log/" + name + ".log",
			`[${this.getDate()}] [${this.getTime()}] ${log}\n`,
			(err) => {
				if (err) {
					this.createFile("log/" + name + ".log");
					return this.saveLog(name, log);
				}
			},
		);
	}
	static createFile(filename: string) {
		fs.open(filename, "r", (err, fd) => {
			if (err) {
				fs.writeFile(filename, "", (err) => {
					if (err) this.debug.error(err);
					else this.debug.debug("The file was saved!");
				});
			} else {
				this.debug.debug("The file exists!");
			}
		});
	}
	static createDynamicBlip(
		id: string,
		type: number,
		color: number,
		position: { x: number; y: number; z: number },
		name: string,
		options?: DynamicBlipOption,
	) {
		return new DynamicBlip(
			id,
			type,
			color,
			new mp.Vector3(position.x, position.y, position.z),
			name,
			options,
		);
	}
}

CustomEvent.registerClient("admin:system:rebootstop", (player) => {
	const user = player.user;
	if (!user) return;
	if (!user.hasPermission("admin:system:reboot")) return;
	if (!rebootStart)
		return player.notify(
			// @ts-ignore
			langStringDefault("system.0a805d76caf9503b0df5cbe72caad1ab"),
			"error",
		);
	rebootStart = false;
	player.notify(
		// @ts-ignore
		langStringDefault("system.63c3ac417d2b58182333a8244b56af4d"),
		"success",
	);
	SyncClass.clearData("serverReboot");
});
CustomEvent.registerClient("admin:system:reboot", (player, minutes: number) => {
	const user = player.user;
	if (!user) return;
	if (!user.hasPermission("admin:system:reboot")) return;
	if (!minutes) minutes = 0;
	if (rebootStart)
		return player.notify(
			// @ts-ignore
			langStringDefault("system.e94912bb15aca08749f675e60b56d13e"),
			"error",
		);
	system.reboot(minutes);
	player.notify(
		// @ts-ignore
		langStringDefault("system.818bb365d1bd8eae8fbbfd6dc1190745"),
		"success",
	);
});
let startUpdate = false;
CustomEvent.registerClient("admin:system:update", (player) => {
	const user = player.user;
	if (!user) return;
	if (!user.hasPermission("admin:system:reboot")) return;
	if (mp.config.announce)
		return player.notify(
			// @ts-ignore
			langStringDefault("system.64e50f44a5909a56664c70494ce6188d"),
			"error",
		);
	if (startUpdate)
		return player.notify(
			// @ts-ignore
			langStringDefault("system.b52ad75126c0c3ed0582e69cc90415cf"),
			"error",
		);
	system.saveAll(true);
	player.notify(
		// @ts-ignore
		langStringDefault("system.26afbdf0ae043e0cac61ac67e1cbbd5e")
	);
	startUpdate = true;
	exec(`sh ${!mp.config.announce ? "update-beta" : "update-main"}.sh`, () => {
		startUpdate = false;
		if (mp.players.exists(player))
			player.notify(
				// @ts-ignore
				langStringDefault("system.655d28f4abe48855fc15766c5ab7c085")
			);
	});
});

CustomEvent.register("newHour", (hour) => {
	if (rebootStart) return;
	if (hour != 4) return;
	system.reboot(15);
});

let rebootTimer = 0;
let rebootStart = false;

setInterval(() => {
	if (!rebootStart) return;
	if (rebootTimer <= 0) return;
	rebootTimer--;
	if (rebootTimer % 10 === 0) SyncClass.setData("serverReboot", rebootTimer);
	if (rebootTimer === 0) {
		rebootStart = false;
		system.saveAll(true);
		eventsPerfomanceTestResults.save();
		exec("sh dump.sh");
		setTimeout(() => {
			process.exit();
		}, 7000);
	}
}, 1000);
let q = 0;
setInterval(
	() => {
		if (mp.players.length === 0) return;
		
		// 🎨 Красивое логирование процесса сохранения
		system.debug.quantum("🌊 Начинается квантовое сохранение данных...");
		console.time("💾 Сохранение всей системы");
		
		const startTime = Date.now();
		system.saveAll(q === 5);
		const endTime = Date.now();
		const duration = endTime - startTime;
		
		q++;
		if (q >= 5) q = 0;
		
		console.timeEnd("💾 Сохранение всей системы");
		
		// 📊 Статистика сохранения с современным дизайном
		system.debug.electric(`⚡ Сохранение завершено за ${duration}мс`);
		system.debug.performance(`📈 Обработано ${mp.players.length} игроков`);
		system.debug.neon("🌟 Все системы синхронизированы");
		
		// 🎯 Периодическая статистика сервера
		if (q === 0) {
			const memUsage = process.memoryUsage();
			const memMB = Math.round(memUsage.heapUsed / 1024 / 1024);
			system.debug.serverStats({
				players: mp.players.length,
				uptime: `${Math.floor(process.uptime() / 60)} мин`,
				memory: `${memMB} MB`,
				cpu: "N/A"
			});
		}
	},
	mp.config.announce ? 240000 : 20000,
);

// mp.events.add("serverShutdown", async () => {
//     console.log("Server shutdown event")
//     mp.events.delayShutdown = true;
//     system.saveAll();
//     setTimeout(() => {
//         mp.events.delayShutdown = false;
//     }, 3000)
// });

export const system = SystemClass;

// 🎨 Современная функция для форматированного вывода с локализацией и RGB цветами
function formatConsoleMessage(type: string, ...text: any[]): string {
	const timestamp = system.getTime(true);
	const message = text.join(" ").trim();
	
	// Если сообщение пустое, не выводим его
	if (!message || message.length === 0) {
		return "";
	}
	
	// Создаем современный формат с градиентной временной меткой
	const coloredTime = colors.yellow.bold(`⏰ [${timestamp}]`);
	
	// Получаем локализованный префикс
	const localizedPrefix = getLocalizedPrefix(type);
	
	// Создаем красивое разделение с использованием Unicode символов
	const separator = colors.grey("│");
	
	return `${coloredTime} ${separator} ${localizedPrefix} ${separator} ${message}`;
}

// 🌍 Функция для получения локализованного префикса
function getLocalizedPrefix(type: string): string {
	const lang = DEFAULT_SELECTED_LANG;
	
	// Эмодзи и цветовая схема для разных типов сообщений
	const prefixMap: Record<string, { emoji: string; color: any; key: string }> = {
		success: { emoji: "✅", color: colors.green.bold, key: "console.success" },
		error: { emoji: "❌", color: colors.red.bold, key: "console.error" },
		warning: { emoji: "⚠️", color: colors.yellow.bold, key: "console.warning" },
		info: { emoji: "ℹ️", color: colors.cyan.bold, key: "console.info" },
		debug: { emoji: "🔧", color: colors.white.bold, key: "console.debug" },
		input: { emoji: "📝", color: colors.white.bold, key: "console.input" },
		verbose: { emoji: "📄", color: colors.blue.dim, key: "console.verbose" },
		prompt: { emoji: "💬", color: colors.yellow, key: "console.prompt" },
		data: { emoji: "📊", color: colors.grey, key: "console.data" },
		help: { emoji: "🆘", color: colors.cyan, key: "console.help" },
		startup: { emoji: "🚀", color: colors.green.bold, key: "console.startup" },
		ready: { emoji: "🎯", color: colors.green.bold, key: "console.ready" },
		shutdown: { emoji: "🔴", color: colors.red.bold, key: "console.shutdown" },
		playerConnect: { emoji: "👤➕", color: colors.green, key: "console.playerConnect" },
		playerDisconnect: { emoji: "👤➖", color: colors.grey, key: "console.playerDisconnect" },
		databaseConnected: { emoji: "🗄️✅", color: colors.cyan.bold, key: "console.databaseConnected" },
		databaseError: { emoji: "🗄️❌", color: colors.red.bold, key: "console.databaseError" },
		performance: { emoji: "📈", color: colors.magenta, key: "console.performance" },
		security: { emoji: "🔒", color: colors.red, key: "console.security" },
		system: { emoji: "⚙️", color: colors.cyan, key: "console.system" },
		neon: { emoji: "🌟", color: colors.green.bold, key: "console.success" },
		electric: { emoji: "⚡", color: colors.blue.bold, key: "console.info" },
		plasma: { emoji: "🔥", color: colors.magenta.bold, key: "console.error" },
		quantum: { emoji: "🌊", color: colors.cyan.bold, key: "console.system" }
	};
	
	const config = prefixMap[type];
	if (!config) {
		return colors.white.bold(`[${type.toUpperCase()}]`);
	}
	
	// Получаем локализованный текст
	const localizedText = langStringDefault(config.key as any) || config.key.split('.')[1].toUpperCase();
	
	// Создаем красивый префикс с эмодзи и цветом
	return `${config.emoji} ${config.color(`[${localizedText}]`)}`;
}

// Функция для создания красивых разноцветных заголовков разделов
function createSectionHeader(title: string, color: string = "cyan"): string {
	const separator = "═".repeat(50);
	let coloredSeparator: string;
	let coloredTitle: string;
	
	switch(color) {
		case "red":
			coloredSeparator = colors.red(separator);
			coloredTitle = colors.red.bold.underline(` ${title} `);
			break;
		case "green":
			coloredSeparator = colors.green(separator);
			coloredTitle = colors.green.bold.underline(` ${title} `);
			break;
		case "yellow":
			coloredSeparator = colors.yellow(separator);
			coloredTitle = colors.yellow.bold.underline(` ${title} `);
			break;
		case "magenta":
			coloredSeparator = colors.magenta(separator);
			coloredTitle = colors.magenta.bold.underline(` ${title} `);
			break;
		default:
			coloredSeparator = colors.cyan(separator);
			coloredTitle = colors.cyan.bold.underline(` ${title} `);
	}
	
	return `\n${coloredSeparator}\n${coloredTitle}\n${coloredSeparator}`;
}

// Функция для компактного вывода разноцветной статистики
function formatStats(label: string, value: any, unit: string = "", labelColor: string = "yellow"): string {
	let coloredLabel: string;
	
	switch(labelColor) {
		case "red":
			coloredLabel = colors.red(`${label}:`);
			break;
		case "green":
			coloredLabel = colors.green(`${label}:`);
			break;
		case "cyan":
			coloredLabel = colors.cyan(`${label}:`);
			break;
		case "magenta":
			coloredLabel = colors.magenta(`${label}:`);
			break;
		default:
			coloredLabel = colors.yellow(`${label}:`);
	}
	
	const whiteValue = colors.white.bold(`${value}${unit}`);
	return `${coloredLabel} ${whiteValue}`;
}