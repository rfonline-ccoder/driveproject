import "reflect-metadata";
import { createConnection } from "typeorm";
import config from "../../../../mysql.json";
import { LogEntity, LogFamilyEntity, LogItemsEntity } from "./entities/log";
import { InventoryLogEntity } from "./entities/inventoryLog";
import { system } from "../system";
import { AdminDialogEntity, AdminStatEntity } from "./entities/adminLogs";

import type { Connection } from "typeorm";

export let dbLogsConnection: Connection;

// biome-ignore lint/suspicious/noExplicitAny: <explanation>
export const initLogsDatabaseConnection = (): Promise<any> => {
	return new Promise((resolve, reject) => {
		createConnection({
			name: "logs",
			debug: false,
			type: "mariadb",
			host: config.logs_host,
			port: config.logs_port,
			username: config.logs_db_user,
			password: config.logs_password,
			database: config.logs_database,
			charset: "UTF8_GENERAL_CI",
			entities: [
				LogEntity,
				InventoryLogEntity,
				LogItemsEntity,
				LogFamilyEntity,
				AdminDialogEntity,
				AdminStatEntity,
			],
			synchronize: false,
			logging: false,
		})
			.then((connection) => {
				dbLogsConnection = connection;
				resolve(connection);
			})
			.catch((error) => {
				console.error(error);
				reject(error);
			});
	});
};
