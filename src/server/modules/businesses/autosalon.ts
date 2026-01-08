import { langStringDefault } from "../../../shared/lang";
import { BusinessEntity } from "../typeorm/entities/business";
import { menu } from "../menu";
import { business, businessCatalogMenu } from "../business";
import { system } from "../system";
import { getVehicleConfigById, Vehicle } from "../vehicles";
import { CustomEvent } from "../custom.event";
import { AutosalonCarItem } from "../../../shared/autosalon";
import { LicenseName } from "../../../shared/licence";
import { BUSINESS_TYPE } from "../../../shared/business";
import { VEHICLE_FUEL_TYPE } from "../../../shared/vehicles";
import {
	getAchievConfigBiz,
	getAchievConfigByType,
} from "../../../shared/achievements";
import { saveEntity } from "../typeorm";
import {
	canUserStartBizWar,
	createBizMenuBizWarItem,
	startBizWar,
} from "../bizwar";
import { writeClientRatingLog } from "./tablet";
import { tablet } from "../tablet";

const openShop = (player: PlayerMp, item: BusinessEntity) => {
	if (!player.user) return;
	const user = player.user;
	if (item.sub_type === 0) {
		player.user.setGui("rent");
		if (player.rentCar)
			CustomEvent.triggerCef(
				player,
				"rentCar:denied",
				player.rentCar.modelname,
			);
		const rentCars: { name: string; model: string; cost: number }[] = [];
		item.catalog.map((car) => {
			const { name, model } = getVehicleConfigById(car.item);
			rentCars.push({ name: name, model: model, cost: car.price });
		});
		CustomEvent.triggerCef(player, "rentCar:open", item.id, rentCars);
		return;
	}
	const catalog: AutosalonCarItem[] = item.catalog
		.filter((car) => getVehicleConfigById(car.item))
		.map((car) => {
			const config = getVehicleConfigById(car.item);
			// Нормализация под 10-балльную шкалу
			const speed = Math.round(Math.min(config.maxSpeed || 200, 300) / 30); // 300 км/ч = 10
			const fuel = 10 - Math.round(Math.min(config.fuel_min || 20, 20) / 2); // Чем меньше расход, тем лучше
			const trunk = Math.round(Math.min(config.stock || 0, 500) / 50); // 500 кг = 10
			const tank = Math.round(Math.min(config.fuel_max || 0, 100) / 10); // 100 л = 10

			return {
				...car,
				name: config.name,
				fuel_type: config.fuel_type,
				fuel_max: config.fuel_max,
				fuel_min: config.fuel_min,
				model: config.model,
				stock: config.stock,
				maxSpeed: config.maxSpeed,
				parameters: [
					{ labelKey: "speed", choices: 10, choice: speed },
					{ labelKey: "fuel", choices: 10, choice: fuel },
					{ labelKey: "trunk", choices: 10, choice: trunk },
					{ labelKey: "tank", choices: 10, choice: tank },
				],
			};
		});
	player.dimension = player.id + 1;
	CustomEvent.triggerClient(
		player,
		"autosalon:start",
		item.name,
		item.id,
		catalog,
		item.positions[0],
		item.positions[1],
		item.positions[2],
		item.donate,
		user.family && user.family.isCan(user.familyRank, "buyCar"),
	);
};

CustomEvent.registerClient("server:autosalon:stopBuyCar", (player) => {
	player.dimension = 0;
});

CustomEvent.registerCef('rentCar:stopRent', (player) => {
    const user = player.user;
    if (!user) return;
    if (!player.rentCar) return;
    
    // Проверяем, что транспорт существует
    if (!mp.vehicles.exists(player.rentCar)) {
        player.rentCar = null;
        user.setGui(null);
        return;
    }
    
    // Убираем игрока из транспорта если он в нем
    if (player.vehicle === player.rentCar) {
        user.leaveVehicle();
    }
    
    // Удаляем транспорт
    Vehicle.destroy(player.rentCar);
    player.rentCar = null;
    user.setGui(null);
    
    player.notify(
        user.LangString("autosalon.rentcar.returned"),
        "success"
    );
});

CustomEvent.registerCef('rentCar:rent', (player, shopId: number, modelName: string) => {
    console.log('[RENT DEBUG] rentCar:rent вызван', player.name, shopId, modelName);
    const user = player.user;
    if (!user) { 
        console.log('[RENT DEBUG] Нет user');
        CustomEvent.triggerCef(player, "rentCar:error");
        return; 
    }
    const shop = business.get(shopId);
    if (!shop) { 
        console.log('[RENT DEBUG] Нет shop');
        CustomEvent.triggerCef(player, "rentCar:error");
        return; 
    }
    console.log('[RENT DEBUG] Ищем автомобиль с моделью:', modelName);
    console.log('[RENT DEBUG] Доступные автомобили в каталоге:', shop.catalog.map(el => {
        const config = getVehicleConfigById(el.item);
        return { item: el.item, name: config.name, model: config.model };
    }));
    
    const car = shop.catalog.find(el => getVehicleConfigById(el.item).model == modelName);
    if (!car) { 
        console.log('[RENT DEBUG] Нет car с моделью:', modelName);
        CustomEvent.triggerCef(player, "rentCar:error");
        return; 
    }
    const { name, model, license } = getVehicleConfigById(car.item);
    if (license && !user.haveActiveLicense(license)) {
        player.notify(user.LangString("autosalon.rentcar.license"), "error");
        console.log('[RENT DEBUG] Нет лицензии');
        CustomEvent.triggerCef(player, "rentCar:error");
        return;
    }
    
    // Проверяем, что у игрока нет арендованного автомобиля
    if (player.rentCar) {
        player.notify(user.LangString("autosalon.rentcar.already"), "error");
        console.log('[RENT DEBUG] Уже есть арендованный транспорт');
        CustomEvent.triggerCef(player, "rentCar:error");
        return;
    }
    
    console.log('[RENT DEBUG] Запуск tryPayment', car.price);
    user.removeMoney(car.price, true, `Аренда транспорта ${name} #${shop.id} ${shop.name}`);
    
    // Создаем транспорт
    const veh = Vehicle.spawn(model, new mp.Vector3(shop.positions[1].x, shop.positions[1].y, shop.positions[1].z), shop.positions[1].h, player.dimension, true, false);
    console.log('[RENT DEBUG] Транспорт создан', veh ? veh.id : 'veh=null');
    
    if (!veh) {
        player.notify(user.LangString("autosalon.rentcar.create_failed"), "error");
        console.log('[RENT DEBUG] Не удалось создать транспорт');
        CustomEvent.triggerCef(player, "rentCar:error");
        return;
    }
    
    veh.rentCar = true;
    veh.rentCarOwner = user.id;
    veh.usedAfterRespawn = true;
    player.rentCar = veh;
    
    // Добавляем деньги бизнесу
    let sumBiz = car.price * 0.3;
    sumBiz = sumBiz + (sumBiz / 100 * (shop.upgrade * 10))
    business.addMoney(shop, sumBiz, `Аренда ${name} пользователем ${user.name} ${user.id}`);
    player.user.achiev.setAchievTickBiz(shop.type, shop.sub_type, car.price);
    
    // Уведомляем CEF об успешной аренде
    CustomEvent.triggerCef(player, "rentCar:success");
    
    // Закрываем GUI и сажаем игрока в автомобиль
    user.setGui(null);
    
    setTimeout(() => {
        if(mp.players.exists(player) && mp.vehicles.exists(veh)) {
            player.user.putIntoVehicle(player.rentCar, 0);
            console.log('[RENT DEBUG] putIntoVehicle вызван');
        } else {
            console.log('[RENT DEBUG] putIntoVehicle не вызван: player/veh не существует');
        }
    }, 500);
});

CustomEvent.registerClient(
	"autosalon:buyCar",
	async (
		player,
		itemId: number,
		shopId: number,
		primary: { r: number; g: number; b: number },
		secondary: { r: number; g: number; b: number },
		isFamilyMoney: boolean,
	) => {
		if (!player.user) return;
		const user = player.user;
		let shop = business.get(shopId);
		if (!shop) return;
		if (shop.type !== BUSINESS_TYPE.VEHICLE_SHOP && shop.type !== BUSINESS_TYPE.BUMER_SHOP && shop.type !== BUSINESS_TYPE.MERC_SHOP) return;
		if (user.myVehicles.find((veh) => veh.onParkingFine))
			return player.notify(
				player.user.LangString("autosalon.f2297924e94b2f07019aae5d6e6c3de1"),
				"error",
			);
		const conf = shop.catalog.find((q) => q.item == itemId);
		if (!conf || !conf.price)
			return player.notify(
				player.user.LangString("autosalon.0a3974e6e1c234fb29c28e1717f6eaac"),
				"error",
			);
		if (!conf.count)
			return player.notify(
				player.user.LangString("autosalon.7c5d22c7efb06241777bbc262010c1f4"),
				"error",
			);
		// const pos = user.getFreeVehicleSlot()
		// if(!pos) return player.notify("Для покупки транспорта необходим собственный дом с свободным местом в гараже, либо свободное парковочное место", "error");
		const vehConf = getVehicleConfigById(itemId);
		if (!vehConf) return;
		
		if (!primary || typeof primary.r !== 'number' || typeof primary.g !== 'number' || typeof primary.b !== 'number') {
			primary = { r: 0, g: 0, b: 0 };
		}
		if (!secondary || typeof secondary.r !== 'number' || typeof secondary.g !== 'number' || typeof secondary.b !== 'number') {
			secondary = { r: 0, g: 0, b: 0 };
		}
		if (vehConf.license && !user.haveActiveLicense(vehConf.license))
			return player.notify(
				player.user.LangString(
					"autosalon.9167a8c164647a1171f4e7a6f8dc50c5",
					vehConf.name,
					LicenseName[vehConf.license],
				),
				"error",
			);
		if (isFamilyMoney) {
			if (!user.family || !user.family.canBuyMoreCar)
				return player.notify(
					player.user.LangString("autosalon.d4a8328814a75398bfd84f4e341008cb"),
					"error",
				);
		} else {
			if (user.myVehicles.length >= user.current_vehicle_limit)
				return player.notify(
					player.user.LangString(
						"autosalon.033945b681cbe900d156b59a739939d8",
						user.current_vehicle_limit,
					),
					"error",
				);
		}
		const air = vehConf.fuel_type === VEHICLE_FUEL_TYPE.AIR;
		if (air && isFamilyMoney) {
			const airVeh = Vehicle.getFamilyVehicles(user.familyId).filter(
				(q) => q.avia,
			);
			if (airVeh.length > 0)
				return player.notify(
					player.user.LangString("autosalon.0c36c5149c6c171ebb02178044e0abd8"),
					"error",
				);
		}

		const success = () => {
			shop.removeItemCountByItemId(conf.item, 1);
			saveEntity(shop);
			// Фиксированная позиция спавна машины - позиция салона
			const spawnPos = shop.positions[1];
			Vehicle.createNewDatabaseVehicle(
				player,
				itemId,
				primary,
				secondary,
				new mp.Vector3(spawnPos.x, spawnPos.y, spawnPos.z),
				spawnPos.h,
				0,
				conf.price,
				shop.donate,
				isFamilyMoney,
			).then(async (veh) => {
				veh.engine = false;
				veh.locked = true;
				// Телепортируем машину на позицию спавна салона
				Vehicle.teleport(
					veh.vehicle,
					new mp.Vector3(spawnPos.x, spawnPos.y, spawnPos.z),
					spawnPos.h,
					0,
				);
				veh.vehicle.usedAfterRespawn = true;
				player.notify(
					player.user.LangString(
						"autosalon.cc748835943da23c81b0a95168994851",
					),
					"success",
					player.user.LangString(
						"autosalon.052306732e8888c2fff54e10cee3c5df",
					),
				);
				player.notify(
					player.user.LangString("autosalon.e852981b05333bff3b1e040923404a55"),
					"info",
					player.user.LangString("autosalon.2655998c86496bc0e1991df0fc5db051"),
				);
				// Открываем планшет с приложением Транспорт
				setTimeout(async () => {
					// myVehicles - это геттер, который всегда возвращает актуальный список
					await tablet.openForPlayer(player);
					player.tabletOpened = true;
					CustomEvent.triggerClient(player, 'tablet:canOpen', true);
					setTimeout(() => {
						CustomEvent.triggerClient(player, "tablet:openVehiclesPage");
					}, 300);
				}, 500);
			});
		};
		if (isFamilyMoney) {
			const family = user.family;
			if (!family) return;
			if (!family.isCan(user.familyRank, "buyCar")) return;
			if (shop.donate) {
				if (family.donate < conf.price)
					return player.notify(
						player.user.LangString(
							"autosalon.1bb9748c3c4667ab5f2b5a52830568b4",
						),
						"error",
					);
				family.removeDonateMoney(
					conf.price,
					player,
					player.user.LangString(
						"autosalon.c14c517e81bf3c2e195621e0635729bc",
						vehConf.name,
					),
				);
			} else {
				if (family.money < conf.price)
					return player.notify(
						player.user.LangString(
							"autosalon.9898bd5b8f3b5310affc6b3bfcfa4206",
						),
						"error",
					);
				family.removeMoney(
					conf.price,
					player,
					player.user.LangString(
						"autosalon.e07716f507d6d16ea4040308490a1168",
						vehConf.name,
					),
				);
			}
			success();
			writeClientRatingLog(player, shopId, conf.price, vehConf.name, 1);
		} else {
			user
				.tryPayment(
					conf.price,
					shop.donate ? "donate" : "all",
					() => {
						const conf = shop.catalog.find((q) => q.item == itemId);
						if (!conf || !conf.price) {
							player.notify(
								player.user.LangString(
									"autosalon.f6eadd29294c5b480da6b5cf4e1c7be0",
								),
								"error",
							);
							return false;
						}
						if (!conf.count) {
							player.notify(
								player.user.LangString(
									"autosalon.02d9e2557202646cc77777074d4b72d0",
								),
								"error",
							);
							return false;
						}
						return true;
					},
					`buyCar ${vehConf.name}`,
					`#${shop.id} ${shop.name}`,
				)
				.then((status) => {
					if (!status) return;
					success();
					writeClientRatingLog(player, shopId, conf.price, vehConf.name, 1);
					if (!shop.donate)
						player.user.achiev.setAchievTickBiz(
							shop.type,
							shop.sub_type,
							conf.price,
						);
				});
		}
	},
);

export const autosalonMenu = (player: PlayerMp, item: BusinessEntity) => {
	if (!player.user) return;
	const user = player.user;
	if (
		!user.isAdminNow(6) &&
		item.userId !== user.id &&
		!canUserStartBizWar(user)
	)
		return openShop(player, item);
	let m = menu.new(
		player,
		"",
		user.isAdminNow(6)
			? player.user.LangString(
					"autosalon.236f11b101f2abacad8bfdc56b053f5d",
					item.id,
				)
			: "",
	);
	let sprite = "";

	m.newItem({
		name: langStringDefault("autosalon.3a843a15ca238162af91c9f6d8ccea08"),
		onpress: () => {
			m.close();
			openShop(player, item);
		},
	});

	createBizMenuBizWarItem(user, m, item);

	if (user.isAdminNow(6) || item.userId === user.id) {
		m.newItem({
			name: langStringDefault("autosalon.780aad9dd5b2c6052010ca1cffe0273b"),
			onpress: () => {
				businessCatalogMenu(player, item, () => {
					autosalonMenu(player, item);
				});
			},
		});
	}

	m.open();
};
