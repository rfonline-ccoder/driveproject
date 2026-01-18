import { langString, langStringDefault } from "../../../shared/lang";
import { CustomEvent } from "../custom.event";
import { menu } from "../menu";
import { system } from "../system";
import {
	GIVE_MONEY_PER_TASK,
	QUICK_HEAL_COST,
	VEHICLE_FINE_POLICE_MAX,
	VEHICLE_KEY_CREATE_COST,
} from "../../../shared/economy";
import { SYNC_ANIM_LIST } from "../../../shared/anim";
import { Vehicle } from "../vehicles";
import { inventory } from "../inventory";
import { User } from "../user";
import {
	CRIME_ROBBERY_INTEREST,
	CRIME_ROBBERY_PROFIT_LIMIT,
	FACTION_ID,
} from "../../../shared/fractions";
import { taxi } from "../taxi";
import { business } from "../business";
import { houses } from "../houses";
import {
	CUFFS_ITEM_ID,
	CUFFS_KEY_ITEM_ID,
	getItemName,
	OWNER_TYPES,
	SCREWS_DESTROYER_ITEM_IDS,
	SCREWS_ITEM_ID,
} from "../../../shared/inventory";
import { getDocumentData } from "../city.hall";
import { ANCHOR_LIST } from "../../../shared/vehicles";
import {
	canFight,
	getZoneAtPosition,
	getZoneConf,
	getZoneOwner,
	setZoneControl,
	startFight,
} from "../gangwar";
import { UdoData } from "../../../shared/licence";
import { nonHiddenMasksIds } from "../../../shared/masks";
import {
	ADV_JAIL_FREE_COST_MIN,
	ADV_JAIL_FREE_COST_MIN_MORE,
	ADV_JAIL_FREE_COST_MIN_MORE_TIME,
	ADV_MONEY_PERCENT_TO_USER,
} from "../../../shared/jail";
import { MoneyChestClass } from "../money.chest";
import { GANGWAR_RADIUS } from "../../../shared/gangwar";
import { parking } from "../businesses/parking";
import { vehTaskData } from "../task";
import { FRACTION_LIST_TASKS_NPC } from "../../../shared/tasks";
import { gui } from "../gui";
import {
	FIRE_EXTINGUISHER_MIXTURE_ITEM_ID,
	FIRE_EXTINGUISHER_MIXTURE_PER_BALLOON,
	FIRETRUCK_FILL_MIXTURE_RANGE,
	FIRETRUCK_MAX_BALLOON_COUNT,
} from "../jobs/firefighter/config";
import { isWaterSpotInRange } from "../jobs/firefighter/FireStation";
import { InterractionMenu } from "./InterractionMenu";
import { activeCars } from "../vehicle.grab";
import { sendExchangeRequest } from "../inventory.exchange";
import { Carry } from "../carry";
import { BATTLE_PASS_VEHICLES } from "../../../shared/battlePass/main";
import { BANNED_TAXI_MODELS } from "../../../shared/taxi";
import { fraction, fractionCfg } from "../fractions/main";
import { FRACTION_RIGHTS } from "../../../shared/fractions/ranks";

CustomEvent.registerClient(
	"vehicle:interaction",
	(player, targetId: number) => {
		vehInteract(player, targetId);
	},
);

const vehInteract = (player: PlayerMp, targetId: number) => {
	const user = player.user;
	if (!user) return;
	const target = mp.vehicles.at(targetId);
	if (!target) return;
	const check = () => {
		if (!mp.players.exists(player)) return false;
		if (!mp.vehicles.exists(target)) return false;
		if (system.distanceToPos(player.position, target.position) > 5)
			return false;
		if (player.dimension !== target.dimension) return false;
		return true;
	};

	const unlockVehGrab = () => {
		if (!check()) return;
		if (player.dimension)
			return player.notify(
				player.user.LangString("interaction.76f937abc7e58dffbd9354d92280df00"),
				"error",
			);
		if (player.vehicle)
			return player.notify(
				player.user.LangString("interaction.82109cbef317f47cdcbcfa67febdd106"),
				"error",
			);
		user
			.waitTimer(
				5,
				30,
				user.LangString("interaction.0dcbb434d9aff63db073637d716f897d"),
				["amb@medic@standing@tendtodead@idle_a", "idle_a"],
				target,
			)
			.then((status) => {
				if (!status) return;
				if (!mp.players.exists(player)) return;
				if (!check()) return;
				if (!Vehicle.getLocked(target)) return;
				const itm = user.haveItem(813);
				if (!itm) return;
				if (
					system.getRandomInt(1, 7) === 3 ||
					(target.entity && target.entity.data && target.entity.data.keyProtect)
				)
					itm.useCount(1, player),
						player.notify(
							player.user.LangString(
								"interaction.84ba0f9874e5b76a3dd315fdf86485ab",
							),
							"error",
						);
				if (
					(target.entity &&
						target.entity.data &&
						target.entity.data.keyProtect) ||
					(target.fraction && fractionCfg.getFraction(target.fraction).gos)
				) {
					// dispatch.new(FACTION_ID.LSPD, `Сработала противоугонная защита на ${Vehicle.getName(target)} ${target.numberPlate}`, target.position, 30)
					return player.notify(
						player.user.LangString(
							"interaction.8d0ca8dcd009f342b7a927f5ba4a3429",
						),
						"error",
					);
					// if(system.getRandomInt(1, 100) < 85) {
					// }
				}
				Vehicle.setLocked(target, false);
				Vehicle.setEngine(target, true);
				player.notify(
					player.user.LangString(
						"interaction.36b99e2261a2f61fa19485cff38d8df3",
					),
					"success",
				);
				// Если вскрыл машину для Ламара
				if (activeCars.find((c) => c.veh.id == target.id)) {
					mp.players
						.toArray()
						.filter((u) => u.user?.fractionData?.police)
						.forEach((player) => {
							player.notifyWithPicture(
								player.user.LangString(
									"interaction.730821d48a2bef1ebf3fea1cc50fc849",
								),
								player.user.LangString(
									"interaction.c0f6b94d41666818002bac5f4ea252f5",
								),
								player.user.LangString(
									"interaction.02b3a34eac4bb854d7ee371d5f578e5d",
									target.modelname,
									target.numberPlate,
								),
								player.user.LangString(
									"interaction.9147ab057f7c127032ce276a45641169",
								),
							);
							player.outputChatBox(
								player.user.LangString(
									"interaction.c44a29574fbf675cb120cb5d99d4c828",
									target.modelname,
									target.numberPlate,
								),
							);
							CustomEvent.triggerClient(
								player,
								"vehicleGrab:setBlipPos",
								target.position.x,
								target.position.y,
								target.position.z,
							);
						});
					CustomEvent.triggerClient(player, "vehicleGrab:deleteBlip");
				}
				player.user.achiev.achievTickByType("vehJack");
			});
	};

	if (target.isMission && target.missionOwner !== user.id)
		return player.notify(
			player.user.LangString("interaction.1979620e13a6852591db57371fb0c1f8"),
			"error",
		);
	const interaction = new InterractionMenu(player, true);
	interaction.autoClose = true;

	if (
		target.fireSquad &&
		player.user.fireSquad &&
		target.fireSquad === player.user.fireSquad
	) {
		interaction.add(
			langStringDefault("interaction.994a336744855ccf3ae4654217b94103"),
			"",
			"star",
			() => {
				if (
					!isWaterSpotInRange(target.position, FIRETRUCK_FILL_MIXTURE_RANGE)
				) {
					player.notify(
						player.user.LangString(
							"interaction.d19074880197d8be998d26f25f273fd9",
						),
						"error",
					);
					return;
				}

				if (
					target.fireExtinguishingMixtureCount === FIRETRUCK_MAX_BALLOON_COUNT
				) {
					player.notify(
						player.user.LangString(
							"interaction.308be0b414f3b481b209a23bda79f22e",
						),
						"error",
					);
					return;
				}

				target.fireExtinguishingMixtureCount = FIRETRUCK_MAX_BALLOON_COUNT;
				player.notify(
					player.user.LangString(
						"interaction.2c0f6e36896fa4c67b14d9cc184aa88d",
						FIRETRUCK_MAX_BALLOON_COUNT,
					),
					"success",
				);
			},
		);

		interaction.add(
			langStringDefault("interaction.9e954d23be53997febc772cc925dd6c5"),
			"",
			"star",
			async () => {
				if (target.fireExtinguishingMixtureCount === 0) {
					player.notify(
						player.user.LangString(
							"interaction.194c1a1c1a33ac1c3368016565503009",
						) +
							player.user.LangString(
								"interaction.facae17cbb8ed66d90ea2744f0ccf074",
							),
						"error",
					);
					return;
				}

				const isPlayerAlreadyHasMixture =
					player.user.allMyItems.some(
						(item) => item.item_id === FIRE_EXTINGUISHER_MIXTURE_ITEM_ID,
					) ||
					(await CustomEvent.callClient(
						player,
						"firefighter:getMixtureInWeapon",
					));
				if (isPlayerAlreadyHasMixture) {
					player.notify(
						player.user.LangString(
							"interaction.97956891a75740f146c063b3328d4602",
						),
					);
					return;
				}

				target.fireExtinguishingMixtureCount--;
				await player.user.giveItem(
					FIRE_EXTINGUISHER_MIXTURE_ITEM_ID,
					true,
					true,
					FIRE_EXTINGUISHER_MIXTURE_PER_BALLOON,
				);
			},
		);
	}

	if (target.missionType == "fractionVehicleDeliver") {
		const data = vehTaskData.get(user.id);
		if (!data || !data.count)
			return player.notify(
				player.user.LangString("interaction.2425f9c8600893c969bc9905dbc1b599"),
				"error",
			);
		const cfg = FRACTION_LIST_TASKS_NPC[data.npc].tasks[data.task];
		if (!cfg)
			return player.notify(
				player.user.LangString("interaction.82a3b7b41a9264690ef32eed8f4d389d"),
				"error",
			);
		if (cfg.returnPoint) {
			if (!Vehicle.getLocked(target))
				return player.notify(
					player.user.LangString(
						"interaction.6c4071251316957b6a6aba366a61d030",
					),
					"error",
				);
			else
				interaction.add(
					langStringDefault("interaction.06789786b51819b0e0c06181969c8f89"),
					langStringDefault("interaction.329303760602a602173b966c87f620e7"),
					"car",
					() => {
						const data = vehTaskData.get(user.id);
						if (!data || !data.count)
							return player.notify(
								player.user.LangString(
									"interaction.cb436b16b649c01bc5639786199f885d",
								),
								"error",
							);
						if (!user.haveItem(813))
							return player.notify(
								player.user.LangString(
									"interaction.cf5c82f9aedec7f7a2cb70b59bb132fd",
								),
								"error",
							);
						unlockVehGrab();
					},
				);
		} else {
			interaction.add(
				langStringDefault("interaction.0b80510e920f5c55bd6e7d9e337d7c6c"),
				"",
				langStringDefault("interaction.3a6896b602ee0210560e520b76ad70f4"),
				() => {
					const data = vehTaskData.get(user.id);
					if (!data || !data.count)
						return player.notify(
							player.user.LangString(
								"interaction.b72bc252b6d455f9f2bd0f577971acfd",
							),
							"error",
						);
					Vehicle.destroy(target);
					data.count--;
					if (data.count > 0) {
						vehTaskData.set(user.id, data);
					} else {
						FRACTION_LIST_TASKS_NPC[data.npc].tasks[data.task].positions.push(
							...data.points,
						);
						if (data.returnNeed) {
							user.setWaypoint(
								data.returnNeed.x,
								data.returnNeed.y,
								data.returnNeed.z,
								user.LangString("interaction.322617a995a6f68587dc41c172dc644a"),
							);
							return player.notify(
								player.user.LangString(
									"interaction.c85d4f252abd6e0e18255630a367b9be",
								),
							);
						} else {
							user.addMoney(
								data.reward,
								true,
								user.LangString("interaction.6ba9a6c362c5c35ff981d669bb567cb0"),
							);
							vehTaskData.set(user.id, data);
							const ids = user.id;

							setTimeout(() => {
								vehTaskData.delete(user.id);
							}, data.cooldown * 60000);
						}
					}
				},
			);
		}

		return interaction.open();
	}

	if (target.entity && target.entity.owner === user.id) {
		interaction.add(
			langStringDefault("interaction.a1b7c2c95b9402d8ae7a596f3857b5b7"),
			"",
			"car",
			() => {
				const m = menu.new(
					player,
					player.user.LangString(
						"interaction.84ce3c3b2d12825d24cdc9a6cce63b0d",
					),
					player.user.LangString(
						"interaction.786c850c0e8db82f96a957f7d814cf9e",
					),
				);
				m.onclose = () => {
					if (check()) return vehInteract(player, targetId);
				};

				m.newItem({
					name: langStringDefault(
						"interaction.89503cd41a9adce1cf18114f85c3ed96",
					),
					more: `$${system.numberFormat(VEHICLE_KEY_CREATE_COST)}`,
					desc: langStringDefault(
						"interaction.328b777f6b1fa1cf79bb756143b2a14b",
					),
					onpress: () => {
						player.user
							.tryPayment(
								VEHICLE_KEY_CREATE_COST,
								"card",
								() => {
									return check();
								},
								player.user.LangString(
									"interaction.aaaf176aececfb78148fc742b85b569e",
									Vehicle.getName(target),
									target.dbid,
								),
								player.user.LangString(
									"interaction.455483f4d4b07e0a23a2211fc5e7ed6a",
								),
							)
							.then((q) => {
								if (!q) return;
								inventory.createItem({
									owner_type: OWNER_TYPES.PLAYER,
									owner_id: player.user.id,
									item_id: houses.key_id,
									advancedNumber: target.entity.key,
									advancedString: "car",
									serial: langStringDefault(
										"interaction.9f008c11a2e2d81becab82757a0706a0",
										Vehicle.getName(target),
										target.dbid,
									),
								});
								player.notify(
									player.user.LangString(
										"interaction.0531abb6617b8870a8dc77bc0fbf035b",
									),
									"success",
								);
							});
					},
				});
				m.newItem({
					name: langStringDefault(
						"interaction.3f3f2bab92fd343a62cebe0bd40fcd5a",
					),
					desc: langStringDefault(
						"interaction.1e06f7bd9e9f1e4576396eb015d5c604",
					),
					onpress: () => {
						menu.accept(player).then((status) => {
							if (!status) return;
							if (!check()) return;
							target.entity.key = system.getRandomInt(1000000, 9999999);
							target.entity.save();
							player.notify(
								player.user.LangString(
									"interaction.c5c04c4034c3baf81e07cda168678da1",
								),
								"success",
							);
							m.close();
						});
					},
				});

				m.open();
			},
		);
	}

	if (user.is_police && target.dbid) {
		interaction.add(
			langStringDefault("interaction.92876881ac07cf597275a5056d6a118c"),
			langStringDefault("interaction.5069458fc68b7bb085b9a321b05aafca"),
			langStringDefault("interaction.29f8ea6245019e7b4d46719bf91cac5e"),
			async () => {
				const sum = await menu.input(
					player,
					player.user.LangString(
						"interaction.6f9e56f19d390981bc03ebcbdc629dc9",
					),
					"",
					4,
					"int",
				);
				if (
					isNaN(sum) ||
					typeof sum !== "number" ||
					sum < 0 ||
					sum > VEHICLE_FINE_POLICE_MAX
				)
					return player.notify(
						player.user.LangString(
							"interaction.15a901cb8df21739bdee4d07c187510f",
							system.numberFormat(VEHICLE_FINE_POLICE_MAX),
						),
						"error",
					);
				const reason = await menu.input(
					player,
					player.user.LangString(
						"interaction.d68ce382e8e9376d55b9d6618dbca702",
					),
					"",
					100,
				);
				if (!reason)
					return player.notify(
						player.user.LangString(
							"interaction.de994623753028a57803cb3a6a33f637",
						),
						"error",
					);
				if (!check()) return;
				if (target.getOccupants().length != 0)
					return player.notify(
						player.user.LangString(
							"interaction.0f45d559506e517c68204b19fd787dec",
						),
						"error",
					);
				target.entity.moveToParkingFine(
					sum,
					true,
					langStringDefault(
						"interaction.f869ff3bbdf38a26765818e2656ef24b",
						reason,
						user.name,
						user.dbid,
					),
				);
				if (target.entity.owner)
					User.writeRpHistory(
						target.entity.owner,
						langStringDefault(
							"interaction.02e7417be51eb9d7d29577f76b989c99",
							target.entity.name,
							target.numberPlate,
							system.numberFormat(sum),
						),
					);
				user.log(
					user.isAdminNow(2) ? "AdminJob" : "gosJob",
					langStringDefault(
						"interaction.a474826e24da3e6e13299cf4b27a4be8",
						target.entity.name,
						target.numberPlate,
						system.numberFormat(sum),
					),
					target.entity.owner,
				);
				player.notify(
					player.user.LangString(
						"interaction.ebef3b50d6c27868079869b9f2883e8e",
					),
					"success",
				);
			},
		);
	}
	if (
		target === player.vehicle &&
		user.isDriver &&
		Vehicle.haveDriftMode(target)
	) {
		interaction.add(
			langStringDefault("interaction.d76699a49421d62ef710d60b675baa4f"),
			"",
			"carTrunk",
			() => {
				if (!check()) return;
				CustomEvent.triggerCef(
					player,
					"drift:setting",
					Vehicle.getDriftSettings(target),
				);
			},
		);
	}
	if (Vehicle.getLocked(target) && user.haveItem(813)) {
		interaction.add(
			langStringDefault("interaction.4349f9e5ae53008ce562077402b8e8f1"),
			langStringDefault("interaction.93902925b3e8f051e868fb88af89b3e9"),
			"car",
			() => {
				unlockVehGrab();
			},
		);
	}

	if (user.taxiJob && user.taxiCar && user.taxiCar === target) {
		interaction.add(
			langStringDefault("interaction.24d2127ef6fb90aa692ccd31c8dddae0"),
			"",
			"receipt",
			() => {
				taxi.orderList(player);
			},
		);
	}

	if(user.job === 'master' && target.getVariable('jobVehicle') && target.getVariable('owner') === player.id) {
        interaction.add("Меню заказов", '', 'receipt', () => {
            const m = menu.new(player, 'Служба мастера', 'Список заказов');
            
            m.newItem({
                name: "Взять случайный заказ",
                desc: 'Система сгенерирует заказ на ремонт солнечной панели',
                onpress: () => {
                    m.close();
                    
                    player.notify('Новый заказ на ремонт солнечной панели принят', 'success');
                    CustomEvent.triggerClient(player, 'job:master:createNewOrder');
                }
            });
            
            m.open();
        });
    }

	if (
		user.taxiJob &&
		!user.taxiCar &&
		Vehicle.hasAccessToVehicle(player, target) &&
		target.entity &&
		target.entity.owner
	) {
		interaction.add("Taxi", "", "car", () => {
			if (!target.modelname)
				return player.notify(
					player.user.LangString(
						"interaction.f5a4804142f46e6fc96749ca681e048c",
					),
					"error",
				);

			if (BANNED_TAXI_MODELS.find((el) => el === target.modelname))
				return player.notify(
					player.user.LangString(
						"interaction.2b28ec65f4bf0d60daef29dfe68b8582",
					),
					"error",
				);

			user.taxiCar = target;
			CustomEvent.triggerClient(player, "taxi:car", user.taxiCar.id);
			player.notify(
				player.user.LangString("interaction.7ade02bdeb3eed979e5199a30ba81d43"),
				"success",
			);
		});
	}

	if (target.getOccupants().length >= 1) {
		interaction.add(
			langStringDefault("interaction.c1e3212713d41efef1fac014fa21f673"),
			"",
			"peoples",
			() => {
				if (!check()) return;
				if (target.getOccupants().length < 1) return;
				const m = menu.new(
					player,
					player.user.LangString(
						"interaction.ebe0a6a79dbb7e44a8177d02632ab5f3",
					),
					player.user.LangString(
						"interaction.36ad6029b19f30e105bf91f83c295cdf",
					),
				);
				target.getOccupants().map((pl) => {
					if (pl.dbid === user.id) return;
					m.newItem({
						name: `${user.getShowingNameString(pl)} #${pl.dbid}`,
						onpress: () => {
							m.close();
							if (!check()) return;
							playerInteract(player, pl.id);
						},
					});
				});
				m.open();
			},
		);
	}

	if (
		ANCHOR_LIST.find((q) => q.toLowerCase() === target.modelname.toLowerCase())
	) {
		interaction.add(
			Vehicle.getFreezeStatus(target)
				? langStringDefault("interaction.f52f14e59b2059ae24959fdff8e81f61")
				: langStringDefault("interaction.b0dca204d15f9ab6cae43d579c95a898"),
			"",
			"car",
			() => {
				Vehicle.freeze(target, !Vehicle.getFreezeStatus(target));
			},
		);
	}

	interaction.add(
		langStringDefault("interaction.52b1269acf75f01d2e5b3d1169b10825"),
		"",
		"fileTray",
		() => {
			let hasAccess = Vehicle.hasAccessToVehicle(player, target);

			if (Vehicle.getLocked(target) && !hasAccess) {
				player.notify(
					player.user.LangString(
						"interaction.406337a852538fdad20b55cf76d091c2",
					),
					"error",
				);
				vehInteract(player, targetId);
				return;
			}

			if (Vehicle.openTruckStatus(target)) inventory.openInventory(player);
			else
				return (
					player.notify(
						player.user.LangString(
							"interaction.59ed903967b79336b69f122c75073ff2",
						),
						"error",
					),
					vehInteract(player, targetId)
				);
		},
	);

	interaction.add(
		Vehicle.getLocked(target)
			? langStringDefault("interaction.28f94efe0fafc6852edd3a42bda7ea66")
			: langStringDefault("interaction.52d571203649db9c4362bcd750e487fe"),
		"",
		"carHood",
		() => {
			Vehicle.lockVehStatusChange(player, target);
			vehInteract(player, targetId);
		},
	);
	if (target.rentCar) {
		interaction.add(
			langStringDefault("interaction.70f6782493efe8142e9dccec91e144b8"),
			"",
			"car",
			() => {
				if (!check()) return;
				if (target.rentCarOwner) {
					const owner = User.get(target.rentCarOwner);
					if (!owner) {
						// Если владелец не найден, очищаем данные
						target.rentCar = false;
						target.rentCarOwner = null;
						Vehicle.destroy(target);
						return;
					}
					if (owner.user.id !== player.user.id) {
						return player.notify(
							player.user.LangString("interaction.rentcar.notowner"),
							"error"
						);
					}
					
					// Убираем всех пассажиров из транспорта
					target.getOccupants().forEach(occupant => {
						if (occupant && occupant.user) {
							occupant.user.leaveVehicle();
						}
					});
					
					// Очищаем данные аренды
					owner.rentCar = null;
					target.rentCar = false;
					target.rentCarOwner = null;
					
					// Уведомляем игрока
					player.notify(
						player.user.LangString("interaction.rentcar.returned"),
						"success"
					);
					
					// Удаляем транспорт
					Vehicle.destroy(target);
				}
			},
		);
	}
	if (Vehicle.haveHood(target)) {
		interaction.add(
			Vehicle.openHoodStatus(target)
				? langStringDefault("interaction.af21a63385d61d1f7ab18d4476d1fdb1")
				: langStringDefault("interaction.7546b0966e7cab1460b1aaa2dc214084"),
			"",
			"carTrunk",
			() => {
				if (!check()) return;
				if (!user.canUseInventory) return;
				if (Vehicle.getLocked(target) && !Vehicle.openHoodStatus(target))
					return (
						player.notify(
							player.user.LangString(
								"interaction.23eeb852ce9cc29c67e76d8a5be9bd0c",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				Vehicle.setHoodStatus(target, !Vehicle.openHoodStatus(target));
				vehInteract(player, targetId);
			},
		);
	}

	if (
		user.familyId != 0 &&
		user.isFamilyLeader &&
		target.entity &&
		user.myVehicles.includes(target.entity)
	) {
		interaction.add(
			"Übertrage deine Fahrzeug an eine Familie",
			"Действия",
			"car",
			() => {
				if (!check()) return;

				if (!user.family.canBuyMoreCar)
					return user.notify(
						user.LangString("interaction.9272dd26e9b00f3eeafef0cccb59dbd0"),
					);
				if (!target.entity || !user.myVehicles.includes(target.entity)) return;
				if (
					BATTLE_PASS_VEHICLES.find((el) => target.entity.model === el) !==
					undefined
				)
					return player.notify(
						player.user.LangString(
							"interaction.8ea984497d3b5d1cfb1687b5aefe9592",
						),
					);

				menu
					.accept(
						player,
						player.user.LangString(
							"interaction.76e74a5b510c6e25e6fff2ccd66b7859",
							target.entity.model,
						),
						"small",
					)
					.then((status) => {
						if (!status) return;
						if (!check()) return;
						if (!target.entity || !user.myVehicles.includes(target.entity))
							return;
						if (user.familyId == 0 || !user.isFamilyLeader) return;
						if (!user.family.canBuyMoreCar)
							return user.notify(
								user.LangString("interaction.c72c6bae7a6ee6fab1a0309b14e09a46"),
							);

						Vehicle.selectParkPlace(player, target.entity.avia, true).then(
							(place) => {
								if (!place)
									return player.notify(
										player.user.LangString(
											"interaction.9df1465ad6608229e184860f537d8451",
										),
										"error",
									);
								if (!check()) return;
								if (!target.entity || !user.myVehicles.includes(target.entity))
									return;
								const getParkPos = () => {
									if (place.type === "house")
										return houses.getFreeVehicleSlot(
											place.id,
											target.entity.avia,
										);
									else return parking.getFreeSlot(place.id);
								};
								if (user.familyId == 0 || !user.isFamilyLeader) return;
								if (!user.family.canBuyMoreCar)
									return player.notify(
										player.user.LangString(
											"interaction.04c098e699fd5077f969b8f70341ac7d",
										),
									);
								target.entity.setOwnerFamily(user.family.entity, getParkPos());
								user.notify(
									user.LangString(
										"interaction.2cd83f5fe7f414cee906d164a348e699",
									),
								);
							},
						);
					});
			},
		);
	}

	const nearestPlayer = user.getNearestPlayer(2);
	if (
		user.isAdminNow(2) ||
		user.is_police ||
		(user.fraction === FACTION_ID.GOV && user.rank >= 3)
	) {
		interaction.add(
			langStringDefault("interaction.f6ba31ccc96648928891d082bdb2d572"),
			langStringDefault("interaction.a794bc31e6b607a8aa763122eba8575f"),
			langStringDefault("interaction.d3289eec871c448fdd4c5cbcc6139d85"),
			async () => {
				if (!check()) return;
				if (target.getOccupants().length != 0)
					return player.notify(
						player.user.LangString(
							"interaction.b3927845662ba8a03109ca28dd404a42",
						),
						"error",
					);
				target.getOccupants().map((q) => {
					q.user.leaveVehicle();
				});
				setTimeout(() => {
					if (!check()) return;
					player.notify(
						player.user.LangString(
							"interaction.6c6ebc8fa087fe6d171f492eb97f4731",
						),
					);
					if (target.entity && target.entity.owner)
						user.log(
							user.isAdminNow(2) ? "AdminJob" : "gosJob",
							langStringDefault(
								"interaction.53a636043726a211a5a79ea51981cf20",
								Vehicle.getName(target),
								target.numberPlate,
							),
							target.entity.owner,
						);
					Vehicle.respawn(target);
				}, 500);
			},
		);
	}
	const truckCfg = Vehicle.haveTruck(target);

	interaction.add(
		Vehicle.openTruckStatus(target)
			? langStringDefault("interaction.de22d32a96c667f17c2d18281b5a9d85")
			: langStringDefault("interaction.71b8afee5e1d1ba9a34d6400620b018b"),
		"",
		"carTrunk",
		() => {
			if (!check()) return;
			if (!user.canUseInventory) return;
			let hasAccess = Vehicle.hasAccessToVehicle(player, target);
			if (!hasAccess)
				return (
					player.notify(
						player.user.LangString(
							"interaction.bd061d42fd34f69c0f9d88161060a534",
						),
						"error",
					),
					vehInteract(player, targetId)
				);

			Vehicle.setTruckStatus(target, !Vehicle.openTruckStatus(target));
			vehInteract(player, targetId);

			let vehicleInventoryBlock: [number, number];

			if (target.garagecarid) {
				vehicleInventoryBlock = [
					OWNER_TYPES.FRACTION_VEHICLE,
					target.garagecarid,
				];
			} else if (!target.dbid) {
				vehicleInventoryBlock = [OWNER_TYPES.VEHICLE_TEMP, target.inventoryTmp];
			} else {
				vehicleInventoryBlock = [OWNER_TYPES.VEHICLE, target.dbid];
			}

			if (!vehicleInventoryBlock) {
				return;
			}

			inventory.reloadInventoryAdvanced(
				target.position,
				10,
				target.dimension,
				false,
				vehicleInventoryBlock,
			);
		},
	);

	if (
		player.user &&
		player.user.sanitationTrashBag &&
		target.getVariable("sanitation")
	) {
		interaction.add("Stell den Müllsack ab", "", "carTrunk", () => {
			if (!player.user.sanitationSquad)
				return player.notify(
					player.user.LangString(
						"interaction.d3bad42d545a78622846fdd50b333632",
					),
					"error",
				);

			if (player.user.sanitationSquad !== target.getVariable("sanitation"))
				return player.notify(
					player.user.LangString(
						"interaction.579415ce07d7dad7c74363aa35d2a316",
					),
					"error",
				);

			player.user.sanitationTrashBag = false;

			target.trashBags += 1;

			CustomEvent.triggerClient(player, "sanitation:deleteTrashBag");
		});
	}

	if (
		nearestPlayer &&
		nearestPlayer.user &&
		(nearestPlayer.user.cuffed || nearestPlayer.getVariable("inVehicleTruck"))
	) {
		interaction.add(
			nearestPlayer.getVariable("inVehicleTruck")
				? langStringDefault("interact.getTrunk")
				: langStringDefault("interact.putTrunk"),
			langStringDefault("interaction.786c850c0e8db82f96a957f7d814cf9e"),
			"carTrunk",
			() => {
				if (!check()) return;
				if (!truckCfg) return;
				const nearestPlayer = user.getNearestPlayer(2);
				if (!mp.players.exists(nearestPlayer)) return;
				if (
					!nearestPlayer.user.cuffed &&
					!nearestPlayer.getVariable("inVehicleTruck")
				)
					return;
				if (!Vehicle.openTruckStatus(target))
					return (
						player.notify(
							player.user.LangString(
								"interaction.4d1c6d94c5d1697fa79504a1fd871acd",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				const pos = system.offsetPosition(
					target.position,
					target.rotation,
					new mp.Vector3(truckCfg.x, truckCfg.y, truckCfg.z),
				);
				if (system.distanceToPos(player.position, pos) > 2)
					return (
						player.notify(
							player.user.LangString(
								"interaction.a182d262f584a3e15036e45ee6ebda0a",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				if (system.distanceToPos(nearestPlayer.position, pos) > 2)
					return (
						player.notify(
							player.user.LangString(
								"interaction.15f17e5e66c6a9ea3f3e04e773885843",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				if (nearestPlayer.vehicle)
					return player.notify(
						player.user.LangString(
							"interaction.26a1be128d48837abad20395e6c51638",
						),
						"error",
					);
				if (
					!nearestPlayer.getVariable("inVehicleTruck") &&
					target.playerInTruck
				)
					return (
						player.notify(
							player.user.LangString(
								"interaction.a669305b5365dd28399fe5af1d0717bb",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				if (
					nearestPlayer.getVariable("inVehicleTruck") &&
					target.playerInTruck !== nearestPlayer.dbid
				)
					return (
						player.notify(
							player.user.LangString(
								"interaction.c25338d030c531869be95f7c8f12cd3c",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				target.playerInTruck = nearestPlayer.getVariable("inVehicleTruck")
					? null
					: nearestPlayer.dbid;
				nearestPlayer.setVariable(
					"inVehicleTruck",
					nearestPlayer.getVariable("inVehicleTruck") ? null : target.id,
				);
				vehInteract(player, targetId);
			},
		);
	}
	if (!target.playerInTruck) {
		interaction.add(
			langStringDefault("interact.climbTrunk"),
			langStringDefault("interaction.786c850c0e8db82f96a957f7d814cf9e"),
			"carTrunk",
			() => {
				if (!check()) return;
				if (target.playerInTruck) return;
				if (Carry.isPlayerCarry(player) || Carry.isPlayerCarried(player))
					return;
				if (!truckCfg) return;
				if (!Vehicle.openTruckStatus(target))
					return (
						player.notify(
							player.user.LangString(
								"interaction.7b61bf0e4a16740cc208af234e0e55ff",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				if (player.vehicle)
					return player.notify(
						player.user.LangString(
							"interaction.70013c45ba9dd34c930f16db714f978c",
						),
						"error",
					);
				const pos = system.offsetPosition(
					target.position,
					target.rotation,
					new mp.Vector3(truckCfg.x, truckCfg.y, truckCfg.z),
				);
				if (system.distanceToPos(player.position, pos) > 2)
					return (
						player.notify(
							player.user.LangString(
								"interaction.e988d7c0f53cf51380fb5d4d04028086",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				if (target.playerInTruck)
					return (
						player.notify(
							player.user.LangString(
								"interaction.ace64a0206f44f75ee90ca96947514e0",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				target.playerInTruck = player.getVariable("inVehicleTruck")
					? null
					: player.dbid;
				player.setVariable(
					"inVehicleTruck",
					player.getVariable("inVehicleTruck") ? null : target.id,
				);
			},
		);
	} else if (target.playerInTruck === player.dbid) {
		interaction.add(
			langStringDefault("interaction.34ad299f5a93c7851e2e60feeeccbe19"),
			langStringDefault("interaction.d615a0090d8ebaff3e8eabfa2a6bbfcc"),
			"carTrunk",
			() => {
				if (!truckCfg) return;
				if (!check()) return;
				if (!Vehicle.openTruckStatus(target) && user.canUseInventory)
					return (
						player.notify(
							player.user.LangString(
								"interaction.7886cf499aaa9e60420cee9212f11ef0",
							),
							"error",
						),
						vehInteract(player, targetId)
					);
				target.playerInTruck = null;
				player.setVariable("inVehicleTruck", null);
			},
		);
	}

	interaction.open();
};

CustomEvent.registerClient("player:interaction", (player, targetId: number) => {
	playerInteract(player, targetId);
});

let healByItemTimer = new Map<number, boolean>();

const playerInteract = async (player: PlayerMp, targetId: number) => {
	const user = player.user;
	if (!user) return;
	if (targetId === player.id)
		return player.notify(
			player.user.LangString("interaction.fc51aa0cb9f27c3c9f2ff8a495836c5c"),
			"error",
		);
	const target = mp.players.at(targetId);
	if (!mp.players.exists(target)) return;

	const check = () => {
		if (!mp.players.exists(player)) return false;
		if (!mp.players.exists(target)) return false;
		if (system.distanceToPos(player.position, target.position) > 5)
			return false;
		if (player.dimension !== target.dimension) return false;

		return true;
	};

	const interaction = new InterractionMenu(player);
	interaction.autoClose = true;

	if (user.is_police) {
		interaction.add(
			langStringDefault("interaction.4dd8dbaf71146431eaaf3d18bf842d2d"),
			langStringDefault("interaction.fdf69ea45cc3fa7fc3e8559583919ce1"),
			"receipt",
			() => {
				if (!check()) return;
				menu
					.input(
						player,
						player.user.LangString(
							"interaction.bad8073e87de4d9bac38e50bb1e3fd96",
						),
						"",
						4,
						"int",
					)
					.then((sum) => {
						if (!check()) return;
						if (!sum || sum <= 0 || isNaN(sum)) return;
						if (sum > 10000)
							return player.notify(
								player.user.LangString(
									"interaction.db0f2b7d31321392b1fca031105ee09d",
									system.numberFormat(10000),
								),
							);
						menu
							.input(
								player,
								player.user.LangString(
									"interaction.32a47ec1f83876c134319fdff06833b5",
								),
								"",
								30,
							)
							.then((reason) => {
								if (!check()) return;
								if (!reason) return;
								reason = system.filterInput(reason);
								if (!reason) return;
								player.notify(
									player.user.LangString(
										"interaction.fd6ec855e02dc7eee1a2d72bb050b758",
									),
								);
								menu
									.accept(
										target,
										target.user.LangString(
											"interaction.91361c1cafd0f65702ce597be2ae042e",
											system.numberFormat(sum),
										),
										"small",
										30000,
									)
									.then((status) => {
										if (!check()) return;
										if (!status)
											return player.notify(
												player.user.LangString(
													"interaction.1330c1bd2e5a2ad72ac41370bd863fa8",
												),
												"error",
											);
										if (!target.user.newFine(player, sum, reason)) {
											player.notify(
												player.user.LangString(
													"interaction.edcae4417ec962413c1079d1858e3f9a",
												),
												"error",
											);
											target.notify(
												target.user.LangString(
													"interaction.04c2ea46df0f6e98213cab6005160e32",
												),
												"error",
											);
										} else {
											player.notify(
												player.user.LangString(
													"interaction.035ef8dac66089a30bd1c981cd364de4",
												),
												"success",
											);
											const chest = MoneyChestClass.getByFraction(
												user.fraction,
											);
											if (chest) chest.addMoney(player, sum * 0.8, false);
											user.addMoney(
												sum * 0.2,
												true,
												user.LangString(
													"interaction.348d1b4171a9b4e4b9c568f0e84bb8af",
												),
											);
										}
									});
							});
					});
			},
		);
	}

	if (
		user.fraction === 1 &&
		user.tag &&
		user.tag
			.toLowerCase()
			.includes(
				langStringDefault("interaction.c106cc03050da3db2b19d61fbb5c9c00"),
			) &&
		target.user.jail_time
	) {
		interaction.add(
			langStringDefault("interaction.5afdd76392adabfc95c20d626b75ee33"),
			langStringDefault("interaction.b3bf6ebded6a06c484ab42fc0c4ad79c"),
			"thief",
			() => {
				if (!check()) return;
				const sum = Math.max(
					ADV_JAIL_FREE_COST_MIN,
					Math.floor(
						(ADV_JAIL_FREE_COST_MIN_MORE_TIME > target.user.jail_time
							? ADV_JAIL_FREE_COST_MIN
							: ADV_JAIL_FREE_COST_MIN_MORE) *
							(target.user.jail_time / 60),
					),
				);
				menu
					.accept(
						target,
						target.user.LangString(
							"interaction.f917d1342b9b3e187a545fd48b695bde",
							system.numberFormat(sum),
						),
					)
					.then((status) => {
						if (!check()) return;
						if (!status)
							return player.notify(
								player.user.LangString(
									"interaction.c1a12143b729a8eba463fc9f7b737166",
								),
								"error",
							);
						if (!target.user.jail_time) return;
						if (target.user.money < sum)
							return player.notify(
								player.user.LangString(
									"interaction.0dba7ec6c088597d8a239ade398339c0",
								),
								"error",
							);
						target.user.removeMoney(
							sum,
							true,
							target.user.LangString(
								"interaction.9a6b05e10f11152468d390c8e257e06c",
							),
						);
						const foradv = (sum / 100) * ADV_MONEY_PERCENT_TO_USER;
						user.addMoney(
							foradv,
							true,
							user.LangString("interaction.d48f19d32a8c779a0b19f3dfb352cadd"),
						);
						const chest = MoneyChestClass.getByFraction(1);
						if (chest) chest.addMoney(player, sum - foradv, false);
						player.notify(
							player.user.LangString(
								"interaction.80cfda30cb913b3adb5a041c0452f026",
							),
							"success",
						);
						target.notify(
							target.user.LangString(
								"interaction.dbcfe91d2d182791d48c97ff021216aa",
							),
							"success",
						);
						target.user.jail_time = 5;
						target.user.jail_reason = langStringDefault(
							"interaction.d6877c9f18c2056dd82c6b48c5872e54",
						);
						CustomEvent.triggerClient(
							target,
							"jail:sync",
							5,
							"Befreiung",
							false,
						);
					});
			},
		);
	}

	if (
		user.is_gang &&
		target.user.is_gang &&
		user.rank >= 8 &&
		target.user.rank >= 8 &&
		user.fraction !== target.user.fraction
	) {
		const zone = getZoneAtPosition(player.position);
		if (zone) {
			const cfg = getZoneConf(zone);
			if (cfg && !cfg.spawn) {
				const zoneowner = getZoneOwner(zone);
				if (zoneowner === target.user.fraction) {
					interaction.add(
						langStringDefault("interaction.358bf1d79d76d64e163e7dc138c9c856"),
						langStringDefault("interaction.38e37ff17a0055b3f2b5fd87463d0729"),
						"swords",
						() => {
							if (!check()) return;
							if (
								system.distanceToPos2D(
									{ x: cfg.x, y: cfg.y },
									player.position,
								) >
								GANGWAR_RADIUS / 2
							)
								return player.notify(
									player.user.LangString(
										"interaction.a9b6b62f72aaf4ba6ab2d93f05936375",
									),
									"error",
								);
							menu
								.accept(
									target,
									target.user.LangString(
										"interaction.ca9ba280bfde710412ee424d1dcdbe7d",
									),
								)
								.then((status) => {
									if (!check()) return;
									if (!status)
										return player.notify(
											player.user.LangString(
												"interaction.6f2fcce986a3bfd36645fdfbe4722945",
											),
											"error",
										);
									if (!canFight(zone, user.fraction))
										return player.notify(
											player.user.LangString(
												"interaction.9f79e5350496b5eba02884e8a7993b81",
											),
											"error",
										);
									startFight(zone, user.fraction);
								});
						},
					);
				} else if (
					zoneowner === user.fraction &&
					user.isLeader &&
					target.user.isLeader
				) {
					interaction.add(
						langStringDefault("interaction.66009acf70680d5e392d276ea314fe5a"),
						langStringDefault("interaction.8375583531ca598eb2bd9821e3b87141"),
						"swords",
						() => {
							if (!check()) return;
							menu
								.accept(
									player,
									player.user.LangString(
										"interaction.9673840d180caac418c8ee18b068eaf4",
									),
								)
								.then((status) => {
									if (!check()) return;
									if (!status)
										return player.notify(
											player.user.LangString(
												"interaction.06c8e0128fd57509652bdbf531752b68",
											),
											"error",
										);
									if (!canFight(zone, user.fraction))
										return player.notify(
											player.user.LangString(
												"interaction.330e589c33a9f08866990a7574474567",
											),
											"error",
										);
									setZoneControl(zone, target.user.fraction);
									player.notify(
										player.user.LangString(
											"interaction.af1688531189a416214053595a1808aa",
										),
										"success",
									);
									target.notify(
										target.user.LangString(
											"interaction.4dfa45b8c591382ebb498fb3e652dde4",
										),
										"success",
									);
								});
						},
					);
				}
			}
		}
	}

	if (user.fraction === 16) {
		if (target.user.health < 0.1) {
			interaction.add("Epinephrin-Spritze", "Behandlung", "heart", () => {
				if (!check()) return;
				if (healByItemTimer.has(user.id))
					return player.notify(
						player.user.LangString(
							"interaction.aaaa0bd64218af3b334eb266c36b1ec6",
						),
						"error",
					);
				if (target.user.health > 0)
					return player.notify(
						player.user.LangString(
							"interaction.e3426b9a8d1ebe4d6674ba1106d08d4b",
						),
					);
				const item = user.haveItem(910);
				if (!item)
					return player.notify(
						player.user.LangString(
							"interaction.f4f8a8e70f0e97ad09ec30df239a7353",
						),
						"error",
					);
				gui.chat.sendDoCommand(
					player,
					player.user.LangString(
						"interaction.097bef1c3fbdc1a2a9a19ad7722219f0",
						player.user.feemale ? "а" : "",
						player.user.feemale ? "а" : "",
					),
				);
				user
					.waitTimer(
						5,
						5,
						user.LangString("interaction.54da0c44b28a1c043499e45698d6dd3d"),
						["missheistfbi3b_ig8_2", "cpr_loop_paramedic", true],
						target,
					)
					.then((status2) => {
						if (!status2) return;
						if (!check()) return;
						if (healByItemTimer.has(user.id))
							return player.notify(
								player.user.LangString(
									"interaction.eafc9682ec4f63e10ef6e4a74d2890a2",
								),
								"error",
							);
						if (target.user.health > 0)
							return player.notify(
								player.user.LangString(
									"interaction.dd07dab29ea0c6d3fd5eff66a16b57bd",
								),
							);
						const item = user.haveItem(910);
						if (!item)
							return player.notify(
								player.user.LangString(
									"interaction.27bb6b09a6214821409fd27f29f5fbdf",
								),
								"error",
							);
						item.useCount(1, player);
						let chance = system.getRandomInt(0, 100);
						if (user.haveActiveLicense("reanimation")) chance = 100;
						if (chance < 90)
							return player.notify(
								player.user.LangString(
									"interaction.374b81b3b5fe1a25c42f0f4ac9e290aa",
								),
								"error",
							);
						target.user.health = 100;
						player.notify(
							player.user.LangString(
								"interaction.4766543feb2fe22d50fd8ff53d47afd2",
							),
							"success",
						);
						target.notify(
							target.user.LangString(
								"interaction.16ca234699d1acd2f66782bb3b028f3c",
							),
							"success",
						);
						CustomEvent.triggerClient(player, "markDeath:destroy"); // Удаляем маркер мертвого игрока если он есть
						healByItemTimer.set(user.id, true);
						const ids = user.id;
						setTimeout(() => {
							healByItemTimer.delete(ids);
						}, 5 * 60000);
					});
			});
			interaction.add(
				langStringDefault("interaction.cc722cdb2aba941287612a28420fa95e"),
				langStringDefault("interaction.a9878f015c3e11fe3cc2663868116c54"),
				"heart",
				() => {
					if (!check()) return;
					if (target.user.health > 0)
						return player.notify(
							player.user.LangString(
								"interaction.4933c80531bf26cc256b28921183c791",
							),
						);
					if (system.timestamp - target.user.lastReanimationTime <= 180)
						return player.notify(
							player.user.LangString(
								"interaction.a92a3775e52f18c878cb965cd291001a",
							),
						);
					const itm = user.haveItem(902);
					if (!itm)
						return player.notify(
							player.user.LangString(
								"interaction.013d884874cf0b05791ca8e43c173bac",
							),
							"error",
						);
					if (target.user.health > 0)
						return player.notify(
							player.user.LangString(
								"interaction.5d805efcbd529bac8e5a6eae4895d70d",
							),
						);
					user
						.waitTimer(
							5,
							10,
							user.LangString("interaction.078463d676296020924ab7145b38613b"),
							["missheistfbi3b_ig8_2", "cpr_loop_paramedic", true],
							target,
						)
						.then((status) => {
							if (!status) return;
							if (!mp.players.exists(player)) return;
							if (!check()) return;
							if (target.user.health > 0)
								return player.notify(
									player.user.LangString(
										"interaction.278cafc02cc0ea52bcb67d7cf786f978",
									),
								);
							const itm = user.haveItem(902);
							if (!itm)
								return player.notify(
									player.user.LangString(
										"interaction.b59594a0e30414bca11f57507a9af492",
									),
									"error",
								);
							user.addMoney(
								350,
								true,
								user.LangString("interaction.4dd6ef24b27b399ddf50aff0e5355e7b"),
							);
							target.user.health = 100;
							itm.useCount(1, player);
							player.notify(
								player.user.LangString(
									"interaction.101ef875a2a2eb76c79381805db23975",
								),
								"success",
							);
							CustomEvent.triggerClient(player, "markDeath:destroy"); // Удаляем маркер мертвого игрока если он есть
							target.notify(
								target.user.LangString(
									"interaction.8f458ad5155e0f0481bf3732cb83ad8f",
								),
								"success",
							);
							target.user.lastReanimationTime = system.timestamp;
						});
				},
			);
		} else if (target.user.health < 100) {
			interaction.add(
				langStringDefault("interaction.9632cab6d8fe4449b7ac10e5e69394df"),
				langStringDefault("interaction.19696fe4f8732f62f3ebffd03889646b"),
				"heart",
				() => {
					if (!check()) return;
					if (target.user.health === 100) return;
					const itm = user.haveItem(902);
					if (!itm)
						return player.notify(
							player.user.LangString(
								"interaction.eedde00e53cdd2983d6c81c446404d1f",
							),
							"error",
						);
					menu
						.input(
							player,
							player.user.LangString(
								"interaction.0a8ba7ad4e4db3dd2236f0310f37fbab",
							),
							100,
							3,
							"int",
						)
						.then((sum) => {
							if (typeof sum !== "number") return;
							if (isNaN(sum)) return;
							if (sum < 0 || sum > 700)
								return player.notify(
									player.user.LangString(
										"interaction.5586af4e3c9ff3333658fe283c438742",
									),
									"error",
								);
							if (!check()) return;
							if (target.user.health === 100) return;
							menu
								.accept(
									target,
									target.user.LangString(
										"interaction.8e8b5e6bde85f1be8ac76a7c35786581",
										system.numberFormat(sum),
									),
								)
								.then((status) => {
									if (!status) return;
									if (!check()) return;
									if (target.user.health === 100) return;
									const itm = user.haveItem(902);
									if (!itm)
										return player.notify(
											player.user.LangString(
												"interaction.3bd99f949070e932ab02100a136c52bf",
											),
											"error",
										);
									if (sum > 0) {
										if (target.user.money < sum)
											return target.notify(
												target.user.LangString(
													"interaction.be74c47495d42d3379be267f1fb473f0",
												),
												"error",
											);
										target.user.removeMoney(
											sum,
											true,
											target.user.LangString(
												"interaction.554b5ae0c10a8620fc47728f332375c7",
											),
										);
										user.addMoney(
											sum,
											true,
											user.LangString(
												"interaction.bc0fc02a1453143346bcc4689da7bd74",
											),
										);
									}
									target.user.health = 100;
									itm.useCount(1, player);
									player.notify(
										player.user.LangString(
											"interaction.bce0e196c78c681b823893bb190fa214",
										),
										"success",
									);
									target.notify(
										target.user.LangString(
											"interaction.8165ab0011b267fd6ec7e3958de8a6ff",
										),
										"success",
									);
								});
						});
				},
			);
		}
		if (target.user.health > 0.1) {
			const timer = await target.user.getHospitalTimer();
			if (!check()) return;
			if (timer > 0) {
				const sum = target.user.haveActiveLicense("med")
					? QUICK_HEAL_COST.MANUAL_LICENSE
					: QUICK_HEAL_COST.MANUAL;
				interaction.add(
					langStringDefault(
						"interaction.c624892fce931879cd33facbaee928dc",
						sum,
					),
					langStringDefault("interaction.50ce16600d179517e09bb58df7eee72e"),
					"documentText",
					async () => {
						if (!check()) return;
						const timer = await target.user.getHospitalTimer();
						if (timer <= 0) return;
						if (!check()) return;
						menu
							.accept(
								target,
								target.user.LangString(
									"interaction.8cea553a02bfb34158e256f624c1a4ab",
									sum,
								),
							)
							.then((status) => {
								if (!status) return;
								if (!check()) return;
								if (target.user.money < sum)
									return target.notify(
										target.user.LangString(
											"interaction.eafff8487a1a6fb6d0fd60c924f94338",
										),
										"error",
									);
								target.user.removeMoney(
									sum,
									true,
									target.user.LangString(
										"interaction.fb4590a68a8aa0e12b2f9fc0b60f7198",
										target.user.name,
										target.user.id,
									),
								);
								CustomEvent.triggerClient(target, "hospital:clearHealTimer");
								player.notify(
									player.user.LangString(
										"interaction.bc2e397dd9cd9d98d2ffa8ec37609c0b",
									),
									"success",
								);
								user.addMoney(
									sum * 0.3,
									true,
									user.LangString(
										"interaction.8233af0e55dacdab5aa6cdf4d1e9ec65",
									),
								);
								const chest = MoneyChestClass.getByFraction(16);
								if (chest) chest.addMoney(player, sum - sum * 0.3, false);
							});
					},
				);
			}
		}
	} else if (target.user.health <= 0) {
		interaction.add("Epinephrin-Spritze", "Лечение", "heart", () => {
			if (!check()) return;
			if (healByItemTimer.has(user.id))
				return player.notify(
					player.user.LangString(
						"interaction.0ef57f893912a7a5f45194432211a3af",
					),
					"error",
				);
			if (target.user.health > 0)
				return player.notify(
					player.user.LangString(
						"interaction.005e2d2a0dd028897a11fdaf359bdd1f",
					),
				);
			const item = user.haveItem(910);
			if (!item)
				return player.notify(
					player.user.LangString(
						"interaction.3d6ea9c7938228f497c457167fff25a7",
					),
					"error",
				);
			gui.chat.sendDoCommand(
				player,
				langStringDefault(
					"interaction.aadd3a7d00adf44acfde6daabf9a86a9",
					player.user.feemale ? "" : "",
					player.user.feemale ? "" : "",
				),
			);
			user
				.waitTimer(
					5,
					5,
					user.LangString("interaction.447b370fd0210020a0c7782c03ddd7a7"),
					["missheistfbi3b_ig8_2", "cpr_loop_paramedic", true],
					target,
				)
				.then((status2) => {
					if (!status2) return;
					if (!check()) return;
					if (healByItemTimer.has(user.id))
						return player.notify(
							player.user.LangString(
								"interaction.b1f6b55192f23e35c8f47bda0036bd6b",
							),
							"error",
						);
					if (target.user.health > 0)
						return player.notify(
							player.user.LangString(
								"interaction.7dc39a6e1ac41a7cf62c807640cd4d42",
							),
						);
					const item = user.haveItem(910);
					if (!item)
						return player.notify(
							player.user.LangString(
								"interaction.914f12eb1ec284c14bf01c2e631ade46",
							),
							"error",
						);
					item.useCount(1, player);
					let chance = system.getRandomInt(0, 100);
					if (user.haveActiveLicense("reanimation")) chance = 100;
					if (chance < 66)
						return player.notify(
							player.user.LangString(
								"interaction.ec6ab70433f026b291f4bed051b5c00b",
							),
							"error",
						);
					target.user.health = 100;
					player.notify(
						player.user.LangString(
							"interaction.33bda0a64db95ac9c039f105d6ef84b8",
						),
						"success",
					);
					target.notify(
						target.user.LangString(
							"interaction.b9168364d1fe7eef578f1a0e934537df",
						),
						"success",
					);
					healByItemTimer.set(user.id, true);
					const ids = user.id;
					setTimeout(() => {
						healByItemTimer.delete(ids);
					}, 1 * 60000);
				});
		});
	}
	const nearestVehicle = user.getNearestVehicle(4);
	if (nearestVehicle) {
		const truckCfg = Vehicle.haveTruck(nearestVehicle);
		if (truckCfg) {
			if (
				target &&
				target.user &&
				(target.user.cuffed || target.getVariable("inVehicleTruck"))
			) {
				interaction.add(
					target.getVariable("inVehicleTruck")
						? langStringDefault("interact.getTrunk")
						: langStringDefault("interact.putTrunk"),
					"Transport",
					"carTrunk",
					() => {
						if (!check()) return;
						if (!target.user.cuffed && !target.getVariable("inVehicleTruck"))
							return;
						if (!Vehicle.openTruckStatus(nearestVehicle))
							return (
								player.notify(
									player.user.LangString(
										"interaction.6c967d0a9a7979c96e02710bf5314779",
									),
									"error",
								),
								vehInteract(player, targetId)
							);
						const pos = system.offsetPosition(
							nearestVehicle.position,
							nearestVehicle.rotation,
							new mp.Vector3(truckCfg.x, truckCfg.y, truckCfg.z),
						);
						if (system.distanceToPos(player.position, pos) > 2)
							return (
								player.notify(
									player.user.LangString(
										"interaction.01d86089da8c6e314649178aac5d9795",
									),
									"error",
								),
								vehInteract(player, targetId)
							);
						if (system.distanceToPos(target.position, pos) > 2)
							return (
								player.notify(
									player.user.LangString(
										"interaction.8a3ab39b577b752dd944b38312482793",
									),
									"error",
								),
								vehInteract(player, targetId)
							);
						if (target.vehicle)
							return player.notify(
								player.user.LangString(
									"interaction.2345b1085b98ebc081d02ca7b0be09fe",
								),
								"error",
							);
						if (
							!target.getVariable("inVehicleTruck") &&
							nearestVehicle.playerInTruck
						)
							return (
								player.notify(
									player.user.LangString(
										"interaction.b93a4ca8bd2d4ce3ca86ba39e8d1bfb3",
									),
									"error",
								),
								vehInteract(player, targetId)
							);
						if (
							target.getVariable("inVehicleTruck") &&
							nearestVehicle.playerInTruck !== target.dbid
						)
							return (
								player.notify(
									player.user.LangString(
										"interaction.bfd4ef670837ef4c5c9339e1fb77bb8c",
									),
									"error",
								),
								vehInteract(player, targetId)
							);
						nearestVehicle.playerInTruck = target.getVariable("inVehicleTruck")
							? null
							: target.dbid;
						target.setVariable(
							"inVehicleTruck",
							target.getVariable("inVehicleTruck") ? null : nearestVehicle.id,
						);
						vehInteract(player, targetId);
					},
				);
			}
		}
	}

	if (
		user.fraction &&
		user.fractionData.mafia &&
		user.isLeader &&
		target.user.fraction &&
		target.user.fractionData.mafia &&
		target.user.isLeader
	) {
		const biz = business.data
			.filter((biz) => biz.mafiaOwner === user.fraction)
			.find((biz) =>
				system.isPointInPoints(player.position, biz.positions, 10),
			);
		if (biz) {
			interaction.add(
				langStringDefault("interaction.afcf016126eafc42cf5b38beef36ac27"),
				langStringDefault("interaction.ad03ba08fedf1f9a00786d66905d49c3"),
				"peoples",
				() => {
					if (!check()) return;
					menu.accept(player).then((status) => {
						if (!status) return;
						if (!check()) return;
						biz.mafiaOwner = target.user.fraction;
						biz.save().then(() => {
							if (!check()) return;
							player.notify(
								player.user.LangString(
									"interaction.fdb94a51ac6532d210d024e826beb5db",
								),
								"success",
							);
							target.notify(
								target.user.LangString(
									"interaction.11a93092dfe254417b29098e14788bea",
								),
								"success",
							);
						});
					});
				},
			);
		}
	}

	if (target.vehicle && target.user.cuffed) {
		interaction.add(
			langStringDefault("interaction.2fc5dcf4f3cb87e8916bc889837796e5"),
			langStringDefault("interaction.a25a148d2f4b4bc7d574e2c14b3e96c0"),
			"carTrunk",
			() => {
				if (!check()) return;
				if (target.vehicle && target.user.cuffed) {
					target.user.leaveVehicle();
				}
			},
		);
	}
	if (!target.vehicle && target.user.cuffed) {
		interaction.add(
			langStringDefault("interaction.6e3fae848c85b25b5e7032357083b393"),
			langStringDefault("interaction.1b0aebc7f761b8e8ddad6908ab492479"),
			"carTrunk",
			() => {
				if (!check()) return;
				if (!target.vehicle && target.user.cuffed) {
					const veh = User.getNearestVehicle(player, 3);
					if (!veh)
						return player.notify(
							player.user.LangString(
								"interaction.90241ad4143ebf130761139ad6fb1440",
							),
							"error",
						);
					if (veh.getOccupant(2) && veh.getOccupant(3))
						return player.notify(
							player.user.LangString(
								"interaction.9858e2559d5f978478c91d9be514ffaf",
							),
							"error",
						);
					if (veh.getOccupant(2)) target.user.putIntoVehicle(veh, 3);
					else target.user.putIntoVehicle(veh, 2);
				}
			},
		);
	}

	if (player.vehicle && user.isDriver && player.vehicle === target.vehicle) {
		interaction.add("Raus aus der CU", "Transport", "carTrunk", () => {
			if (!check()) return;
			if (
				player.vehicle &&
				user.isDriver &&
				player.vehicle === target.vehicle
			) {
				if (player.vehicle.taxiCar) {
					if (player.dbid === player.vehicle.taxiCar) {
						const order = taxi.list.find(
							(q) => q.driver === player.dbid && target.dbid === q.user,
						);
						if (order) {
							const dist = system.distanceToPos2D(player.position, order.end);
							if (dist > 20)
								return player.notify(
									player.user.LangString(
										"interaction.da1c91fcfdbf8d4643fcf7d3ae7cdd4c",
									),
									"error",
								);
						}
					}
				}
				target.user.leaveVehicle();
				target.notify(
					target.user.LangString(
						"interaction.88a08a8b80884c0c704f46545c68d76d",
					),
					"error",
				);
			}
		});
	}

	const items = user.allMyItems;
	const itcard = items.find(
		(q) => q.item_id === 800 && `${user.id}_${user.social_number}` === q.serial,
	);
	if (itcard) {
		interaction.add(
			langStringDefault("interaction.20c011ac1ddf0c3e75aa5adbb383466c"),
			langStringDefault("interaction.309e88846c5c9e457dafeb20e557be3f"),
			"documentText",
			async () => {
				if (!check()) return;
				if (
					!(await menu.accept(
						target,
						target.user.LangString(
							"interaction.2c1c1201bf50566b6f715b86d6fdf098",
						),
						null,
						15000,
					))
				)
					return player.notify(
						player.user.LangString(
							"interaction.f6143314c2698f0a06a21a14b81dd778",
						),
					);
				if (!check()) return;
				let data = await getDocumentData(itcard);
				if (!data)
					return player.notify(
						player.user.LangString(
							"interaction.873ea7a65c068155550fde34ae22ecff",
						),
						"error",
					);
				CustomEvent.triggerCef(target, "cef:idcard:new", data);
			},
		);
	}
	if (UdoData.find((q) => q.id === user.fraction)) {
		const doc = user.haveItem(824);
		if (doc) {
			interaction.add(
				langStringDefault(
					"interaction.a1d4125dbfe37e1b200805fa88a7b51e",
					getItemName(doc),
				),
				langStringDefault("interaction.280b2c1d11b6ae9e806de9b2ce701a2e"),
				"documentText",
				async () => {
					if (!check()) return;
					if (
						!(await menu.accept(
							target,
							target.user.LangString(
								"interaction.8deb39bfb0060d9350c6d37c5e364c40",
							),
							null,
							15000,
						))
					)
						return player.notify(
							player.user.LangString(
								"interaction.a438cb05ffa9be49b548dd964fab7c84",
							),
						);
					if (!check()) return;
					CustomEvent.triggerCef(target, "udo:show", user.udoData);
				},
			);
		}
	}
	items
		.filter((q) => q.item_id === 802)
		.map((item) => {
			interaction.add(
				langStringDefault(
					"interaction.fdb2b38169ca1e39cbb605a884a647ee",
					getItemName(item),
				),
				langStringDefault("interaction.a22a81fdfa82125cb5a139fce8be89ba"),
				"documentText",
				async () => {
					if (!check()) return;
					if (
						!(await menu.accept(
							target,
							target.user.LangString(
								"interaction.7035329c233c02699e7bc73b4bed3f9b",
							),
							null,
							15000,
						))
					)
						return player.notify(
							player.user.LangString(
								"interaction.8f747fe07ec0ef52379ec28091be0d14",
							),
						);
					if (!check()) return;
					const [
						document,
						date,
						code,
						id,
						name,
						social,
						idCreator,
						nameCreator,
						socialCreator,
						real,
					] = item.serial.split("|");
					CustomEvent.triggerCef(
						target,
						"document:show",
						document,
						date,
						code,
						id,
						name,
						social,
						idCreator,
						nameCreator,
						socialCreator,
						real,
					);
				},
			);
		});
	items
		.filter((q) => q.item_id === 803)
		.map((item) => {
			interaction.add(
				langStringDefault(
					"interaction.8bba0b936bb760f18f1905ffdeae33e0",
					getItemName(item),
				),
				langStringDefault("interaction.a0e45fb072cc177bdceb2f8e42a53561"),
				"documentText",
				async () => {
					if (!check()) return;
					if (
						!(await menu.accept(
							target,
							target.user.LangString(
								"interaction.72033f304098ec02c73a982fb64202d0",
							),
							null,
							15000,
						))
					)
						return player.notify(
							player.user.LangString(
								"interaction.980bb10800294a445ae63dec4736285f",
							),
						);
					if (!check()) return;
					const [type, serial, code, timestring, userid] =
						item.serial.split("-");
					const time = parseInt(timestring);
					const userdata = await User.getData(parseInt(userid));
					if (!userdata)
						return (
							player.notify(
								player.user.LangString(
									"interaction.771cf3930ab6691a1a550c329ca5e8f5",
								),
							),
							inventory.deleteItem(item)
						);
					CustomEvent.triggerCef(target, "license:show", {
						type,
						serial: parseInt(serial),
						time,
						player: userdata.rp_name,
						code,
					});
				},
			);
		});

	interaction.add(
		langStringDefault("interaction.cfcfa4d781ce66a2af28ef5f7f58eed8"),
		"",
		"cash",
		() => {
			if (!check()) return;
			menu
				.input(
					player,
					player.user.LangString(
						"interaction.9968c2e3b15f8d583fc02d57fb265b82",
						system.numberFormat(
							system.smallestNumber(GIVE_MONEY_PER_TASK, user.money),
						),
					),
					"",
					GIVE_MONEY_PER_TASK.toString().length,
					"int",
				)
				.then((sum) => {
					if (!sum) return;
					if (!check()) return;
					if (isNaN(sum))
						return player.notify(
							player.user.LangString(
								"interaction.b3fbcd177574b803ca4cdad335a2fc1f",
							),
							"error",
						);
					if (sum <= 0)
						return player.notify(
							player.user.LangString(
								"interaction.32cecd8f1a44d3d11b29bbd29311a2d9",
							),
							"error",
						);
					if (sum > 9999999)
						return player.notify(
							player.user.LangString(
								"interaction.31b0f3014f2822f79cccad8017843928",
							),
							"error",
						);
					if (sum > GIVE_MONEY_PER_TASK)
						return player.notify(
							player.user.LangString(
								"interaction.bd5c1251851dec2d901466ef40c3e11a",
								system.numberFormat(GIVE_MONEY_PER_TASK),
							),
							"error",
						);
					if (sum > player.user.money)
						return player.notify(
							player.user.LangString(
								"interaction.f39e910f837f878b9d0311d6f77f19a0",
								system.numberFormat(sum),
							),
							"error",
						);

					menu
						.accept(
							target,
							target.user.LangString(
								"interaction.c6d705380326a947f05dc8d3a38586c5",
								system.numberFormat(sum),
							),
							"small",
						)
						.then((status) => {
							if (!status) return;
							if (!check()) return;
							user.giveMoneyToPlayer(target, sum);
						});
				});
		},
	);

	interaction.add(
		langStringDefault("interaction.49bca9323deac6ed9d4427c95c53d8e3"),
		"",
		"exchange",
		() => sendExchangeRequest(player, target),
	);

	if (target.user.cuffed) {
		let uncuffText: string = null;

		if (target.user.policeCuffed && user.getItemsByIds([CUFFS_KEY_ITEM_ID])) {
			uncuffText = langStringDefault(
				"interaction.e1a7f2a71d367e3ec23166be5c1b0c43",
			);
		} else if (
			!target.user.policeCuffed &&
			user.getItemsByIds(SCREWS_DESTROYER_ITEM_IDS)
		) {
			uncuffText = langStringDefault(
				"interaction.4982260741f1d445e18888563ff9f644",
			);
		}

		if (uncuffText) {
			interaction.add(
				uncuffText,
				langStringDefault("interaction.e160f7366ff1daf512ea2b7f86539e04"),
				"handcuffs",
				() => {
					if (!check()) return;
					user.setUncuffedTarget(target);
				},
			);
		}
	} else if (!target.user.cuffed) {
		let cuffText: string = null;

		if (
			user.getItemsByIds([CUFFS_ITEM_ID]) &&
			(user.is_police || user.is_government)
		) {
			cuffText = langStringDefault(
				"interaction.5be9b69282cb9cbd3e5066f19abc97b8",
			);
		} else if (user.getItemsByIds([SCREWS_ITEM_ID])) {
			cuffText = langStringDefault(
				"interaction.59198451642c4f59c012dfacb083aca8",
			);
		}

		if (cuffText) {
			interaction.add(
				cuffText,
				langStringDefault("interaction.4693f2a27c63972482396e434d694244"),
				"handcuffs",
				() => {
					if (!check()) return;
					user.setCuffedTarget(target);
				},
			);
		}
	}

	if (user.is_police) {
		const inMask = !nonHiddenMasksIds.includes(target.getClothes(1).drawable);
		if (inMask)
			interaction.add("Die Maske entfernen", "Fractional", "mask", () => {
				if (!check()) return;
				if (
					target.user.getJobDress &&
					target.user.getJobDress.find((q) => q[0] === 1)
				) {
					const d = [...target.user.getJobDress];
					if (d.findIndex((q) => q[0] === 1) > -1)
						d.splice(
							d.findIndex((q) => q[0] === 1),
							1,
						);
					target.user.setJobDress(d);
				} else target.user.setDressValueById(950, 0);
				player.notify(
					player.user.LangString(
						"interaction.76b68d9e8a4b0f1abad7214f04dc90bf",
					),
				);
				target.notify(
					target.user.LangString(
						"interaction.6effbbce8eea0f6c095d86583677bc3f",
					),
				);
			});
	}

	if (user.is_gang || user.is_mafia) {
		// Если накинуты стяжки краймом
		if (target.user.cuffed && !target.user.policeCuffed) {
			interaction.add(
				langStringDefault("interaction.e2021d41737388f3ef669896d9f53f8e"),
				langStringDefault("interaction.999a88c6e5ce65916ea5ec917ce8c24d"),
				"thief",
				() => {
					if (!check()) return;

					if (target.user.dead) {
						return player.notify(
							player.user.LangString(
								"interaction.5b0280dd8a4bb9e80a64a78864e68a6a",
							),
							"error",
						);
					}

					if (!target.user.canBeRobbed)
						return player.notify(
							player.user.LangString(
								"interaction.d327a54b7820ce1b9d5a0b972d38e6b3",
							),
							"error",
						);

					if (
						user.family &&
						target.user.family &&
						user.familyId == target.user.familyId
					)
						return player.notify(
							player.user.LangString(
								"interaction.5d6c0fb7de6a1487e619986cbebb0fe0",
							),
							"error",
						);

					let totalRobbed = Math.floor(
						(target.user.money * CRIME_ROBBERY_INTEREST) / 100,
					);
					if (totalRobbed > CRIME_ROBBERY_PROFIT_LIMIT)
						totalRobbed = CRIME_ROBBERY_PROFIT_LIMIT;

					target.user.removeMoney(
						totalRobbed,
						false,
						target.user.LangString(
							"interaction.3059bf2cd9b1f5d669ce2f1f7bf942f5",
							player.user.dbid,
							system.numberFormat(totalRobbed),
						),
					);
					player.user.addMoney(
						totalRobbed,
						false,
						player.user.LangString(
							"interaction.bc05bf03a34ba7e8a685b8b275bd002e",
							target.user.dbid,
							system.numberFormat(totalRobbed),
						),
					);

					user.playAnimation(
						[["oddjobs@shop_robbery@rob_till", "loop"]],
						true,
						false,
					);

					target.notify(
						target.user.LangString(
							"interaction.523a8ab0d86aa54d5b44563a14e9014e",
							system.numberFormat(totalRobbed),
						),
					);
					target.user.lastRobbedTime = system.getTimeStamp();
				},
			);
		}
	}
	if (user.haveItem(869)) {
		interaction.add(
			langStringDefault("interaction.giftFlowers"),
			langStringDefault("interaction.socialize"),
			"flowers",
			() => {
				if (!check()) return;
				menu
					.accept(
						target,
						target.user.LangString(
							"interaction.b85c4eac44a3de44001511bc71d16668",
						),
						"small",
					)
					.then((status) => {
						if (!check()) return;
						if (!status)
							return player.notify(
								player.user.LangString(
									"interaction.c2c033ce8a44e2760e7b8d5c6eb5f7a8",
								),
								"error",
							);
						const item = user.haveItem(869);
						if (!item) return;
						player.user.removeAttachment("item_869");
						inventory.updateItemOwner(
							item.id,
							OWNER_TYPES.PLAYER,
							target.dbid,
							OWNER_TYPES.PLAYER,
							player.dbid,
						);
						target.user.addAttachment("item_869");
						user.playSyncAnimation(
							target,
							["mp_common", "givetake2_a"],
							["mp_common", "givetake1_a"],
						);
					});
			},
		);
	}

	if (target.user.cuffed) {
		if (user.haveItem(813)) {
			interaction.add(
				langStringDefault("interaction.openCuffs"),
				"",
				"handcuffs",
				() => {
					if (!check()) return;
					if (!target.user.cuffed) return;
					user
						.waitTimer(
							3,
							15,
							user.LangString("interaction.d9fabc717c00357f6cbd4361019c0da4"),
							["mp_arresting", "a_uncuff"],
							target,
						)
						.then((status) => {
							if (!status) return;
							if (!mp.players.exists(player)) return;
							if (!check()) return;
							if (!target.user.cuffed) return;
							if (
								target.user.cuffed &&
								target.user.policeCuffed &&
								!user.is_police &&
								target.user
									.getNearestPlayers(50)
									.find((q) => q && q.user && q.user.is_police && q.health > 0)
							)
								return player.notify(
									player.user.LangString(
										"interaction.0ce4b6083b0a764ec04007d31d5e0a9e",
									),
									"error",
								);
							const item = user.haveItem(813);
							if (!item) return;
							item.useCount(1, player);
							target.user.cuffed = false;
							player.notify(
								player.user.LangString(
									"interaction.8dc3b33fe4c3c9216b2013ab7fb0ac94",
								),
								"success",
							);
							target.notify(
								target.user.LangString(
									"interaction.ef7dce0d6f57d0bc38794c556b973774",
								),
								"success",
							);
						});
				},
			);
		}
		interaction.add(
			!target.user.follow
				? langStringDefault("interaction.473f33284d8ab7200b1de0d7c9bec6b6")
				: langStringDefault("interaction.ccced41a2bbca46f36a40c21c5d033cf"),
			langStringDefault("interaction.1e1fb84cf52510f71f7b589c928311fc"),
			"handshake",
			() => {
				if (!check()) return;
				user.setFollowTarget(target);
			},
		);
	}

	if (
		user.family &&
		!target.user.familyId &&
		user.familyId !== target.user.familyId &&
		user.family.isCan(user.familyRank, "invite")
	) {
		interaction.add(
			langStringDefault("interaction.aaadac8d761faf18b0e35fe72154fbe1"),
			langStringDefault("interaction.86718044f2ddcf28f77fc75f9c183233"),
			langStringDefault("interaction.1ba2a9441cbee6644d2765bb7adc8c92"),
			async () => {
				if (!check()) return;
				if (
					user.family.maximumMembersCount <=
					(await user.family.getMembersCount())
				)
					return player.notify(
						player.user.LangString(
							"interaction.be49158ea0eebfcebd386f47dce805a1",
						),
					);
				if (target.user.familyId)
					return player.notify(
						player.user.LangString(
							"interaction.ec7988fa8d18c004f5e83430b2907ae9",
						),
						"error",
					);

				player.notify(
					player.user.LangString(
						"interaction.058d72e005ceed4b29d93bf3e554395f",
					),
					"success",
				);
				menu
					.accept(
						target,
						target.user.LangString(
							"interaction.ddb24b168069869180a4b80447ece506",
							user.family.name,
						),
						"small",
					)
					.then((status) => {
						if (!check()) return;
						if (!status)
							return player.notify(
								player.user.LangString(
									"interaction.a1b67a807659da5924c6b4195b08a9b0",
								),
								"error",
							);
						target.user.family = user.family;
						user.log(
							"familyInvite",
							langStringDefault(
								"interaction.21ffbe61bf65fb951ffd036a31125ef4",
								user.family.name,
							),
							target,
						);
						player.notify(
							player.user.LangString(
								"interaction.11166509f1a0e74d34b991cfc54ef96d",
							),
							"success",
						);
						target.notify(
							target.user.LangString(
								"interaction.19647cd3d8cdf296a613077eb976a992",
							),
							"success",
						);
					});
			},
		);
	}

	if (user.fraction && user.fraction !== target.user.fraction) {
		if (
			fraction
				.getRightsForRank(user.fraction, user.rank)
				.includes(FRACTION_RIGHTS.INVITE)
		) {
			interaction.add(
				langStringDefault("interaction.a09d88d91236ae86e0a5c3aa61e594cf"),
				langStringDefault("interaction.1b19e26cc1f7265313b6e463b6926ed0"),
				langStringDefault("interaction.a10d29f8fde9960cda7aa3132868f814"),
				() => {
					if (!check()) return;
					if (target.user.fraction)
						return player.notify(
							player.user.LangString(
								"interaction.a9361288d825b94239e4f9d8ab2b1ac6",
							),
							"error",
						);
					if (target.user.haveActiveWarns) {
						player.notify(
							player.user.LangString(
								"interaction.505fb19d6f24a94e60aa646348b092d7",
							),
							"error",
						);
						target.notify(
							target.user.LangString(
								"interaction.24720408e1f3ab5131b8f90029358b6f",
							),
							"error",
						);
						return;
					}
					player.notify(
						player.user.LangString(
							"interaction.23a85906a29bdf57c0948e1fc7511a30",
						),
						"success",
					);
					menu
						.accept(
							target,
							target.user.LangString(
								"interaction.928f5bfc0d1dc358bb5481a8041ab110",
								fractionCfg.getFractionName(user.fraction),
							),
							"small",
						)
						.then((status) => {
							if (!check()) return;
							if (!status)
								return player.notify(
									player.user.LangString(
										"interaction.d3db28b5ccbe184a2a70741aa6755b64",
									),
									"error",
								);
							target.user.fraction = user.fraction;
							user.log(
								"familyInvite",
								langStringDefault(
									"interaction.6a6361535cb0daf365c8c40c412e2b62",
									fractionCfg.getFractionName(user.fraction),
								),
								target,
							);
							player.notify(
								player.user.LangString(
									"interaction.04a2b0cb10595e2add2ba8ee779d1864",
								),
								"success",
							);
							target.notify(
								target.user.LangString(
									"interaction.345a705e3a3015ac0f66970ac08a29f3",
								),
								"success",
							);
						});
				},
			);
		}
	}

	if (
		user.gr6job &&
		user.gr6jobLeader &&
		target.user.gr6job &&
		!target.user.gr6jobId
	) {
		interaction.add(
			langStringDefault("interaction.20bb924eb9d16dda21580f04329a09d6"),
			"",
			"peoples",
			() => {
				if (!check()) return;
				menu
					.accept(
						target,
						target.user.LangString(
							"interaction.e7b28461037e0da8d873ecdf8d21db1d",
						),
						"small",
					)
					.then((status) => {
						if (!status) return;
						if (!check()) return;
						if (
							user.gr6job &&
							user.gr6jobLeader &&
							target.user.gr6job &&
							!target.user.gr6jobId
						) {
							target.user.gr6jobId = user.gr6jobId;
							target.user.gr6jobLeader = false;
							player.notify(
								player.user.LangString(
									"interaction.ebc1599d27cfc612b1046b0eef7dac3a",
								),
							);
							target.notify(
								target.user.LangString(
									"interaction.dc9be20520ffa3671f8bc13ccd4f9495",
								),
							);
						}
					});
			},
		);
	}

	if (
		user.familyId != 0 &&
		target.user.familyId == user.familyId &&
		target.user.isFamilyLeader
	) {
		interaction.add(
			"Übertrage deine TC an eine Familie",
			"Fractional",
			"car",
			() => {
				if (!check()) return;

				if (!target.user.family.canBuyMoreCar)
					return user.notify(
						user.LangString("interaction.67a00cd23babaae45bf2c8fe15534dba"),
					);
				if (!user.myVehicles.length)
					return user.notify(
						user.LangString("interaction.fd548fdc34e9ed3856a6abb655fd057b"),
					);
				const m = menu.new(
					player,
					player.user.LangString(
						"interaction.c68648792f6e7d6074e3e298ed17e20d",
					),
				);
				user.myVehicles.map((v) => {
					m.newItem({
						name: v.model,
						onpress: () => {
							if (!check()) return;
							if (!user.myVehicles.includes(v)) return;
							if (
								system.distanceToPos(v.vehicle.position, player.position) > 50
							)
								return user.notify(
									user.LangString(
										"interaction.634c352103995326e7933f11782e2238",
									),
								);
							m.close();
							menu
								.accept(
									target,
									target.user.LangString(
										"interaction.4c499ad0ad15bd466d603a0dbc7cca67",
										target.user.getShowingNameString(player),
										target.user.getShowingIdString(player),
										v.model,
									),
									"small",
								)
								.then((status) => {
									if (!status) return;
									if (!check()) return;
									if (!user.myVehicles.includes(v)) return;
									if (
										user.familyId == 0 ||
										target.user.familyId != user.familyId ||
										!target.user.isFamilyLeader
									)
										return;
									if (!target.user.family.canBuyMoreCar)
										return user.notify(
											user.LangString(
												"interaction.fb624c6baf954b706fd275fd1b5b94cc",
											),
										);
									if (
										BATTLE_PASS_VEHICLES.find((el) => v.model === el) !==
										undefined
									)
										return player.notify(
											player.user.LangString(
												"interaction.73de97da249dbbfc3fbf8af083ab3c80",
											),
										);

									// v.setOwnerFamily(target.user.family.entity, )

									Vehicle.selectParkPlace(target, v.avia, true).then(
										(place) => {
											if (!place)
												return target.notify(
													target.user.LangString(
														"interaction.841ca96e7f07f11eacb86383acbcb69f",
													),
													"error",
												);
											if (!check()) return;
											if (!user.myVehicles.includes(v)) return;
											const getParkPos = () => {
												if (place.type === "house")
													return houses.getFreeVehicleSlot(place.id, v.avia);
												else return parking.getFreeSlot(place.id);
											};
											if (
												user.familyId == 0 ||
												target.user.familyId != user.familyId ||
												!target.user.isFamilyLeader
											)
												return;
											if (!target.user.family.canBuyMoreCar)
												return target.notify(
													target.user.LangString(
														"interaction.dab63b308969e6e2df10df38375ec705",
													),
												);
											v.setOwnerFamily(target.user.family.entity, getParkPos());
											user.notify(
												user.LangString(
													"interaction.e741a2fa509acdd6a2a71a3468e9faf5",
												),
											);
											target.notify(
												target.user.LangString(
													"interaction.5c9112d621870ebfae2890252bb2dbe1",
												),
											);
										},
									);
								});
						},
					});
				});

				m.open();
			},
		);
	}

	if (!target.user.cuffed) {
		interaction.add(
			langStringDefault("interaction.ad04f8f79c29d1a86fdecf22f7fb1caf"),
			"",
			"heart",
			() => {
				if (!check()) return;
				let subinteract = new InterractionMenu(player);
				subinteract.onBack = () => {
					playerInteract(player, targetId);
				};
				SYNC_ANIM_LIST.map((item) => {
					subinteract.add(item.name, "", "lips", () => {
						if (!check()) return;
						menu
							.accept(
								target,
								target.user.LangString(
									"interaction.f2c6f2fe52d13656e169dcd3754d9d28",
									item.name,
									target.user.getShowingNameString(player),
									target.user.getShowingIdString(player),
								),
								"small",
							)
							.then((status) => {
								if (!status) return;
								if (!check()) return;
								let playerAnim =
									typeof item.anim1 === "string"
										? item.anim1
										: player.user.male
											? item.anim1[0]
											: item.anim1[1];
								let targetAnim =
									typeof item.anim2 === "string"
										? item.anim2
										: target.user.male
											? item.anim2[0]
											: item.anim2[1];
								player.user.playSyncAnimation(
									target,
									[item.dict1, playerAnim],
									[item.dict2, targetAnim],
									item.dist,
								);
							});
					});
				});
				subinteract.open();
			},
		);
	}

	if (!user.isFamiliar(target))
		interaction.add(
			user.isFamiliar(target)
				? langStringDefault("interaction.dd3a8e0759d3e75475136d009ba88a82")
				: langStringDefault("interaction.57a434b3fe47bd37d3da9145d8cab15d"),
			"Soziales",
			"chatbubbles",
			() => {
				if (!check()) return;
				player.notify(
					player.user.LangString(
						"interaction.7a599b3e348efee61b27f80c51a4944a",
					),
					"success",
				);
				menu
					.accept(
						target,
						target.user.LangString(
							"interaction.9a634fdb5e09476503495712b1cd86dc",
							player.dbid,
						),
						"small",
					)
					.then((status) => {
						if (!check()) return;
						if (!status)
							return player.notify(
								player.user.LangString(
									"interaction.d4ed2014e1c504573855ea4fc11414d4",
								),
								"error",
							);

						user.newFamiliar(target, target.user.name);
						target.user.newFamiliar(player, user.name);
						if (!user.isFamiliar(target)) {
							player.user.achiev.achievTickByType("newMeet");
							target.user.achiev.achievTickByType("newMeet");
						}
						player.notify(
							player.user.LangString(
								"interaction.c83ff4863fe8a25bfb1b2e6aa859e0a2",
							),
							"success",
						);
						target.notify(
							target.user.LangString(
								"interaction.cd16184fb18a7ea946c17114ada8ee8c",
							),
							"success",
						);

						// menu.input(player, "Как хотите представиться", user.name).then(myname => {
						//     if (!check()) return;
						//     if (!myname) {
						//         player.notify("Знакомство не состоялось", "error")
						//         target.notify("Знакомство не состоялось", "error")
						//         return;
						//     }
						//     menu.input(target, "Как хотите запомнить человека?", myname).then(myname => {
						//         if (!check()) return;
						//         if (!myname) {
						//             player.notify("Знакомство не состоялось", "error")
						//             target.notify("Знакомство не состоялось", "error")
						//             return;
						//         }
						//         menu.input(target, "Как хотите представиться", target.user.name).then(targetname => {
						//             if (!check()) return;
						//             if (!targetname) {
						//                 player.notify("Знакомство не состоялось", "error")
						//                 target.notify("Знакомство не состоялось", "error")
						//                 return;
						//             }
						//             menu.input(player, "Как хотите запомнить человека?", targetname).then(targetname => {
						//                 if (!check()) return;
						//                 if (!targetname) {
						//                     player.notify("Знакомство не состоялось", "error")
						//                     target.notify("Знакомство не состоялось", "error")
						//                     return;
						//                 }
						//                 user.newFamiliar(target, targetname);
						//                 target.user.newFamiliar(player, myname);
						//                 if(!user.isFamiliar(target)){
						//                     player.user.achiev.achievTickByType("newMeet")
						//                     target.user.achiev.achievTickByType("newMeet")
						//                 }
						//                 player.notify("Вы успешно познакомились", "success")
						//                 target.notify("Вы успешно познакомились", "success")
						//                 user.playSyncAnimation(target, ["mp_ped_interaction", "handshake_guy_a"], ["mp_ped_interaction", "handshake_guy_b"])
						//             })
						//         })
						//     })
						// })
					});
			},
		);

	mp.events.call("interaction:openPlayer", player, target, interaction);

	interaction.open();
};

CustomEvent.registerClient(
	"interractionMenu:select",
	(player, id: number, index: number) => {
		const m = InterractionMenu.get(id);
		if (!m) return;
		m.handle(index);
	},
);
CustomEvent.registerClient("interractionMenu:onBack", (player, id: number) => {
	const m = InterractionMenu.get(id);
	if (!m) return;
	m.handle(99);
});
CustomEvent.registerClient("interractionMenu:onExit", (player, id: number) => {
	const m = InterractionMenu.get(id);
	if (!m) return;
	m.handle(100);
});

mp.events.add("playerDeath", (player) => {
	truckLeaveEvent(player);
});

mp.events.add("playerQuit", (player) => {
	truckLeaveEvent(player);
});

const truckLeaveEvent = (player: PlayerMp) => {
	if (!player.user) return;
	if (player.dbid && player.getVariable("inVehicleTruck")) {
		player.setVariable("inVehicleTruck", null);
		const veh = Vehicle.toArray().find(
			(target) => target.playerInTruck === player.dbid,
		);
		if (veh) veh.playerInTruck = null;
	}
};
