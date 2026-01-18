import { JobManager } from "../base/JobManager";
import { CustomEvent } from "../../custom.event";
import { system } from "../../system";
import { colshapes } from "../../checkpoints";
import { user } from "../../user";
import { JobId } from "../../../../shared/jobs";
import { MinigamePlay } from "../../minigame";
import { MINIGAME_TYPE } from "../../../../shared/minigame";


const MASTER_NPC_POS = new mp.Vector3(938.21, -2438.42, 28.46);
const MASTER_NPC_HEADING = 172;

// Точка аренды транспорта
const MASTER_RENT_POS = new mp.Vector3(937.15, -2450.28, 27.56);

// Точки спавна рабочего транспорта
const MASTER_VEHICLE_SPAWN_POINTS = [
    { x: 930.18, y: -2445.47, z: 28.51, h: 170 },
    { x: 937.51, y: -2445.86, z: 28.51, h: 177 },
    { x: 917.78, y: -2443.82, z: 28.51, h: 156 },
    { x: 945.47, y: -2446.31, z: 28.51, h: 182 },
    { x: 952.51, y: -2447.18, z: 28.51, h: 186 }
];

// Координаты солнечных панелей
const SOLAR_PANEL_POSITIONS = [
    { x: -1160.54, y: -1383.74, z: 17.83, h: 306 },
    { x: -1195.87, y: -1395.08, z: 16.90, h: 40 },
    { x: -1103.57, y: -1343.61, z: 14.00, h: 200 },
    { x: -1145.30, y: -1437.45, z: 13.75, h: 43 },
    { x: -1134.01, y: -1423.20, z: 13.55, h: 35 },
    { x: -1159.57, y: -1450.01, z: 9.74, h: 44 }
];

export class MasterJob extends JobManager {
    private workPed: PedMp = null;
    private workBlip: BlipMp = null;
    private workShape: ReturnType<typeof colshapes.new> = null;
    private rentPoint: ReturnType<typeof colshapes.new> = null;
    private rentBlip: BlipMp = null;
    private rentMarker: MarkerMp = null;
    private hasMasterVehicle: boolean = false;
    private vehicleLeaveTimeout: any = null;
    private inWorkVehicle: boolean = false; 
    private exitWarningShown: boolean = false;
    private deathJobStopTimeout: any = null;
    private currentVehicle: VehicleMp = null;
    private currentSolarPanel: ObjectMp = null;
    private currentSolarPanelBlip: BlipMp = null;
    private currentSolarPanelShape: ReturnType<typeof colshapes.new> = null;
    private currentSolarPanelMarker: MarkerMp = null;
    private usedPanelPositions: number[] = [];
    private orderTimer: any = null;

    constructor() {
        super();
        
        this.createWorkPed();
        
        CustomEvent.registerServer('job:start', (job: JobId) => {
            if (!mp.players.local) return;
            
            if (job === "master") {
                this.createRentPoint();
                user.notify(`Начало работы мастера по ремонту солнечных панелей. Отправляйтесь к синему маркеру, чтобы арендовать рабочий автомобиль.`, 'info');
                
                CustomEvent.triggerServer('checkX2JobStatus');
            }
        });
        
        mp.keys.bind(71, false, () => {
            if (!mp.players.local) return;
            if (!this.currentJob || this.currentJob.id !== "master") return;
            if (!this.hasMasterVehicle || !this.currentVehicle) return;
            
            if (!mp.players.local.vehicle || mp.players.local.vehicle.id !== this.currentVehicle.id) return;
            
            if (mp.players.local.seat !== 0) return;
            
            CustomEvent.triggerServer('job:master:openOrderMenu');
        });
        
        CustomEvent.registerServer('job:master:createNewOrder', () => {
            this.createRandomSolarPanel();
        });
        
        CustomEvent.registerServer('job:master:checkActiveOrder', (callback: (hasActiveOrder: boolean) => void) => {
            const hasActiveOrder = !!(this.currentSolarPanel || this.currentSolarPanelShape || this.currentSolarPanelBlip);
            callback(hasActiveOrder);
        });
        
        CustomEvent.registerServer('job:master:vinSet', (vehicleId: number) => {
            if (!mp.players.local) return;
            
            const vehicle = mp.vehicles.at(vehicleId);
            if (vehicle && mp.vehicles.exists(vehicle)) {
                mp.console.logInfo(`[Master] Получено подтверждение установки номера для автомобиля с ID ${vehicleId}`);
            }
        });
        
        mp.events.add('playerDeath', () => {
            try {
                if (!mp.players.local) return;
                
                if (!this.currentJob || this.currentJob.id !== "master") return;
                
                mp.console.logInfo(`[Master] Игрок умер, запускаем таймер на завершение работы через 10 секунд`);
                user.notify('Вы умерли. Работа мастера будет завершена через 10 секунд.', 'error');
                
                if (this.deathJobStopTimeout) {
                    try {
                        if (typeof this.deathJobStopTimeout === 'number') {
                            clearTimeout(this.deathJobStopTimeout);
                            mp.console.logInfo(`[Master] Предыдущий таймер завершения работы после смерти очищен: ${this.deathJobStopTimeout}`);
                        } else {
                            mp.console.logError(`[Master] Ошибка при очистке таймера смерти: deathJobStopTimeout не является числом, а имеет тип ${typeof this.deathJobStopTimeout}`);
                        }
                    } catch (e) {
                        mp.console.logError(`[Master] Ошибка при очистке таймера смерти: ${e.toString()}`);
                    }
                    this.deathJobStopTimeout = null;
                }
                
                this.deathJobStopTimeout = setTimeout(() => {
                    if (!mp.players.local) return;
                    
                    if (!this.currentJob || this.currentJob.id !== "master") return;
                    
                    mp.console.logInfo(`[Master] Прошло 10 секунд после смерти, завершаем работу`);
                    user.notify('Работа мастера завершена после смерти.', 'error');
                    
                    mp.console.logInfo(`[Master] Отправляем серверный запрос на принудительное завершение работы`);
                    CustomEvent.triggerServer('job:adminForceStop', mp.players.local.remoteId, "master");
                    
                    setTimeout(() => {
                        if (this.currentJob && this.currentJob.id === "master") {
                            mp.console.logInfo(`[Master] Запускаем резервный метод принудительного завершения работы`);
                            CustomEvent.triggerServer('job:forceStop');
                        }
                    }, 1000);
                    
                    setTimeout(() => {
                        if (this.currentJob && this.currentJob.id === "master") {
                            mp.console.logInfo(`[Master] Запускаем крайний резервный метод завершения работы (job:stop)`);
                            CustomEvent.triggerServer('job:stop');
                        }
                    }, 2000);
                    
                    setTimeout(() => {
                        if (this.currentJob && this.currentJob.id === "master") {
                            mp.console.logInfo(`[Master] Локальная очистка ресурсов работы`);
                            mp.events.call('master:finishWork');
                        }
                    }, 3000);
                    
                    this.deathJobStopTimeout = null;
                }, 10000); 
            } catch (e) {
                mp.console.logError(`[Master] Ошибка в обработчике смерти игрока: ${e.toString()}`);
            }
        });
        
        CustomEvent.registerServer('checkX2JobStatus', (isEnabled: boolean) => {
            if (!mp.players.local) return;
            
            if (isEnabled && this.currentJob && this.currentJob.id === "master") {
                user.notify('Сейчас действует множитель X2 для всех работ, включая ремонт солнечных панелей!', 'success');
            }
        });
        
        mp.events.add('playerLeaveVehicle', (vehicle: VehicleMp) => {
            try {
                if (!mp.players.local) return;
                
                if (!this.currentJob || 
                    this.currentJob.id !== "master") {
                    return;
                }
                
                if (!this.currentVehicle || 
                    !mp.vehicles.exists(this.currentVehicle) || 
                    !mp.vehicles.exists(vehicle) || 
                    vehicle.id !== this.currentVehicle.id) {
                    return;
                }
                
                mp.console.logInfo(`[Master] Игрок покинул рабочий транспорт в ${new Date().toLocaleTimeString()}`);
                this.inWorkVehicle = false;
                
                if (this.vehicleLeaveTimeout) {
                    try {
                        if (typeof this.vehicleLeaveTimeout === 'number') {
                            clearTimeout(this.vehicleLeaveTimeout);
                            mp.console.logInfo(`[Master] Предыдущий таймер выхода из транспорта очищен: ${this.vehicleLeaveTimeout}`);
                        } else {
                            mp.console.logError(`[Master] Ошибка при очистке предыдущего таймера: vehicleLeaveTimeout не является числом, а имеет тип ${typeof this.vehicleLeaveTimeout}`);
                        }
                    } catch (e) {
                        mp.console.logError(`[Master] Ошибка при очистке предыдущего таймера выхода: ${e.toString()}`);
                    }
                    this.vehicleLeaveTimeout = null;
                }
                
                user.notify('Вы покинули рабочий транспорт. У вас есть 10 минут, чтобы вернуться в него, иначе работа будет завершена.', 'warning');
                this.exitWarningShown = true;
                
                this.vehicleLeaveTimeout = setTimeout(() => {
                    if (!mp.players.local) return;
                    
                    mp.console.logInfo(`[Master] Прошло 10 минут с момента выхода из транспорта, завершаем работу`);
                    user.notify('Вы находились вне рабочего транспорта слишком долго. Работа завершена.', 'error');
                    mp.console.logInfo(`[Master] Отправка серверного события job:forceStop для принудительного завершения работы`);
                    
                    CustomEvent.triggerServer('job:forceStop');
                    
                    setTimeout(() => {
                        if (this.currentJob && this.currentJob.id === "master") {
                            mp.console.logInfo(`[Master] Работа не была остановлена сервером, запускаем локальную обработку`);
                            mp.events.call('master:finishWork');
                        }
                    }, 1000);
                    
                    this.vehicleLeaveTimeout = null;
                }, 600000); 
            } catch (e) {
                mp.console.logError(`[Master] Ошибка в обработчике выхода из транспорта: ${e.toString()}`);
            }
        });
        
        mp.events.add('playerEnterVehicle', (vehicle: VehicleMp, seat: number) => {
            try {
                if (!mp.players.local) return;
                
                if (!this.currentJob || 
                    this.currentJob.id !== "master") {
                    return;
                }
                
                if (!this.currentVehicle || 
                    !mp.vehicles.exists(this.currentVehicle) || 
                    !mp.vehicles.exists(vehicle) || 
                    vehicle.id !== this.currentVehicle.id) {
                    return;
                }
                
                mp.console.logInfo(`[Master] Игрок вернулся в рабочий транспорт`);
                this.inWorkVehicle = true;
                
                if (this.exitWarningShown) {
                    user.notify('Вы вернулись в рабочий транспорт.', 'success');
                    this.exitWarningShown = false;
                }
                
                if (this.vehicleLeaveTimeout) {
                    try {
                        if (typeof this.vehicleLeaveTimeout === 'number') {
                            clearTimeout(this.vehicleLeaveTimeout);
                            mp.console.logInfo(`[Master] Таймер выхода из транспорта успешно очищен при возвращении: ${this.vehicleLeaveTimeout}`);
                        } else {
                            mp.console.logError(`[Master] Ошибка при очистке таймера при возвращении: vehicleLeaveTimeout не является числом, а имеет тип ${typeof this.vehicleLeaveTimeout}`);
                        }
                    } catch (e) {
                        mp.console.logError(`[Master] Ошибка при очистке таймера выхода при возвращении: ${e.toString()}`);
                    }
                    this.vehicleLeaveTimeout = null;
                }
            } catch (e) {
                mp.console.logError(`[Master] Ошибка в обработчике входа в транспорт: ${e.toString()}`);
            }
        });
        
        mp.events.add('master:finishWork', () => {
            if (!this.currentJob || this.currentJob.id !== "master") return;
            
            mp.console.logInfo(`[Master] Вызвано событие master:finishWork - принудительное завершение работы`);
            
            if (this.vehicleLeaveTimeout) {
                try {
                    if (typeof this.vehicleLeaveTimeout === 'number') {
                        clearTimeout(this.vehicleLeaveTimeout);
                        mp.console.logInfo(`[Master] Таймер выхода из транспорта успешно очищен при завершении работы: ${this.vehicleLeaveTimeout}`);
                    } else {
                        mp.console.logError(`[Master] Ошибка при очистке таймера при завершении работы: vehicleLeaveTimeout не является числом, а имеет тип ${typeof this.vehicleLeaveTimeout}`);
                    }
                } catch (e) {
                    mp.console.logError(`[Master] Ошибка при очистке таймера выхода при завершении работы: ${e.toString()}`);
                }
                this.vehicleLeaveTimeout = null;
                mp.console.logInfo(`[Master] Таймер выхода из транспорта очищен`);
            }
            
            if (this.deathJobStopTimeout) {
                try {
                    if (typeof this.deathJobStopTimeout === 'number') {
                        clearTimeout(this.deathJobStopTimeout);
                        mp.console.logInfo(`[Master] Таймер завершения работы после смерти успешно очищен при завершении работы: ${this.deathJobStopTimeout}`);
                    } else {
                        mp.console.logError(`[Master] Ошибка при очистке таймера смерти при завершении работы: deathJobStopTimeout не является числом, а имеет тип ${typeof this.deathJobStopTimeout}`);
                    }
                } catch (e) {
                    mp.console.logError(`[Master] Ошибка при очистке таймера смерти при завершении работы: ${e.toString()}`);
                }
                this.deathJobStopTimeout = null;
                mp.console.logInfo(`[Master] Таймер завершения работы после смерти очищен`);
            }
            
            CustomEvent.triggerServer('job:stop');
        });
    }
    
    private createWorkPed(): void {
        try {           
            this.workBlip = system.createBlip(564, 46, MASTER_NPC_POS, "Работа мастера", 0, true);
            
            const modelHash = mp.game.joaat('s_m_y_construct_01');
            
            mp.game.streaming.requestModel(modelHash);
            
            let modelLoadInterval = setInterval(() => {
                if (mp.game.streaming.hasModelLoaded(modelHash)) {
                    if (modelLoadInterval !== null) {
                        try {
                            if (typeof modelLoadInterval === 'number') {
                                clearInterval(modelLoadInterval);
                                mp.console.logInfo(`[Master] Интервал проверки загрузки модели NPC очищен: ${modelLoadInterval}`);
                            } else {
                                mp.console.logError(`[Master] Ошибка при очистке интервала загрузки модели NPC: modelLoadInterval не является числом, а имеет тип ${typeof modelLoadInterval}`);
                            }
                        } catch (e) {
                            mp.console.logError(`[Master] Ошибка при очистке интервала загрузки модели NPC: ${e.toString()}`);
                        }
                        modelLoadInterval = null;
                    }
                    
                    const ped = mp.peds.new(modelHash, MASTER_NPC_POS, MASTER_NPC_HEADING);
                    
                    ped.setCanRagdoll(false);
                    ped.setCanBeDamaged(false);
                    ped.freezePosition(true);
                    this.workPed = ped;
                    
                }
            }, 100);
            
            setTimeout(() => {
                if (!this.workPed) {
                    if (modelLoadInterval !== null) {
                        try {
                            if (typeof modelLoadInterval === 'number') {
                                clearInterval(modelLoadInterval);
                                mp.console.logInfo(`[Master] Интервал проверки загрузки модели NPC очищен по таймауту: ${modelLoadInterval}`);
                            } else {
                                mp.console.logError(`[Master] Ошибка при очистке интервала загрузки модели NPC по таймауту: modelLoadInterval не является числом, а имеет тип ${typeof modelLoadInterval}`);
                            }
                        } catch (e) {
                            mp.console.logError(`[Master] Ошибка при очистке интервала загрузки модели NPC по таймауту: ${e.toString()}`);
                        }
                        modelLoadInterval = null;
                    }
                    user.notify('Не удалось загрузить модель NPC за отведенное время', 'error');
                }
            }, 10000);
        } catch (e) {
            user.notify(`Ошибка в createWorkPed: ${e.toString()}`, 'error');
        }
    }
    
    private createRentPoint(): void {
        if (this.rentPoint) return;
        try {           
            this.rentBlip = system.createBlip(225, 46, MASTER_RENT_POS, "Аренда рабочего автомобиля", 0, true);
            
            this.rentBlip.setRoute(true);
            this.rentBlip.setRouteColour(3);
            this.rentBlip.setAsShortRange(false);
            this.rentBlip.setScale(0.8);
            
            this.rentMarker = mp.markers.new(1, MASTER_RENT_POS, 3.0, {
                color: [0, 0, 255, 200],
                visible: true,
                dimension: 0
            });
            
            this.rentPoint = colshapes.new(MASTER_RENT_POS, "Нажмите [E] чтобы арендовать рабочий автомобиль", () => {
                this.handleRentPoint();
            }, {
                radius: 2.0,
                type: -1
            });
            
            user.notify(`Точка аренды рабочего автомобиля создана. Отправляйтесь к синему маркеру. Маршрут отмечен на карте.`, 'info');
        } catch (e) {
            user.notify(`Ошибка при создании точки аренды: ${e.toString()}`, 'error');
        }
    }
    
    private handleRentPoint(): void {
        try {
            if (!mp.players.local) return;
            if (!this.currentJob || this.currentJob.id !== "master") {
                user.notify('Вы не устроены на работу мастером', 'error');
                return;
            }
            
            if (this.hasMasterVehicle) {
                user.notify('У вас уже есть рабочий транспорт', 'error');
                return;
            }
            
            if (this.rentBlip && mp.blips.exists(this.rentBlip)) {
                this.rentBlip.setRoute(false);
                mp.console.logInfo(`[Master] Маршрут к точке аренды транспорта отключен`);
            }
            
            const spawnPointIndex = Math.floor(Math.random() * MASTER_VEHICLE_SPAWN_POINTS.length);
            const spawnPoint = MASTER_VEHICLE_SPAWN_POINTS[spawnPointIndex];
            const spawnPos = new mp.Vector3(spawnPoint.x, spawnPoint.y, spawnPoint.z);
            
            CustomEvent.triggerServer('job:spawnVehicle', 'bison2', spawnPos, spawnPoint.h);
            this.hasMasterVehicle = true;
            user.notify('Рабочий автомобиль ожидает вас на парковке', 'success');
            
            setTimeout(() => {
                try {
                    const localPlayer = mp.players.local;
                    if (!localPlayer) return;
                    
                    const vehicle = mp.vehicles.toArray().find(v => 
                        v && mp.vehicles.exists(v) && 
                        v.getVariable('jobVehicle') && 
                        v.getVariable('owner') === localPlayer.remoteId &&
                        v.model === mp.game.joaat('bison2')
                    );
                    
                    if (vehicle && vehicle.handle && localPlayer.handle) {
                        CustomEvent.triggerServer('job:master:setVin', vehicle.id);
                        
                        localPlayer.setIntoVehicle(vehicle.handle, -1);
                        this.currentVehicle = vehicle;
                        this.inWorkVehicle = true;
                        
                        CustomEvent.triggerServer('job:master:registerVehicleForKey', vehicle.id);
                        
                        user.notify('Садитесь в автомобиль и нажмите G, чтобы взять заказ на ремонт солнечной панели', 'info');
                    }
                } catch (e) {
                    user.notify(`Ошибка при посадке в транспорт: ${e.toString()}`, 'error');
                }
            }, 500);
        } catch (e) {
            user.notify(`Ошибка в handleRentPoint: ${e.toString()}`, 'error');
        }
    }
    
    private createRandomSolarPanel(): void {
        if (this.orderTimer) {
            clearTimeout(this.orderTimer);
            this.orderTimer = null;
        }
        
        this.cleanupCurrentSolarPanel();
        
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * SOLAR_PANEL_POSITIONS.length);
            const randomPanelPos = SOLAR_PANEL_POSITIONS[randomIndex];
            
            this.createSolarPanel(new mp.Vector3(randomPanelPos.x, randomPanelPos.y, randomPanelPos.z), randomPanelPos.h);
            
            mp.console.logInfo(`[Master] Создание новой солнечной панели с задержкой: индекс ${randomIndex}, позиция: ${randomPanelPos.x}, ${randomPanelPos.y}, ${randomPanelPos.z}`);
        }, 500); 
    }
    
    private createSolarPanel(position: Vector3Mp, heading: number): void {
        try {
            this.cleanupCurrentSolarPanel();
            
            CustomEvent.triggerServer('job:master:createSolarPanel', position, heading);
            
            this.currentSolarPanelBlip = system.createBlip(620, 47, position, "Солнечная панель для ремонта", 0, true);
            this.currentSolarPanelBlip.setRoute(true);
            this.currentSolarPanelBlip.setRouteColour(47);
            this.currentSolarPanelBlip.setAsShortRange(false);
            this.currentSolarPanelBlip.setScale(0.8);
            
            this.currentSolarPanelMarker = mp.markers.new(1, new mp.Vector3(position.x, position.y, position.z - 1.0), 2.0, {
                color: [0, 0, 0, 0],
                visible: false,
                dimension: 0
            });
            
            this.currentSolarPanelShape = colshapes.new(position, "Нажмите [E] чтобы отремонтировать солнечную панель", () => {
                this.handleSolarPanelRepair();
            }, {
                radius: 3.0,
                type: -1
            });
            
            user.notify('Отправляйтесь к отмеченной на карте солнечной панели для ремонта', 'info');
            mp.console.logInfo(`[Master] Создана солнечная панель для ремонта в позиции: ${position.x}, ${position.y}, ${position.z}`);
            
            
            if (mp.game.invoke('0x1DD1F58F493F1DA5')) {
                mp.game.ui.setNewWaypoint(position.x, position.y);
            }
        } catch (e) {
            user.notify(`Ошибка при создании солнечной панели: ${e.toString()}`, 'error');
        }
    }
    
    private handleSolarPanelRepair(): void {
        try {
            if (!mp.players.local) return;
            if (!this.currentJob || this.currentJob.id !== "master") {
                user.notify('Вы не устроены на работу мастером', 'error');
                return;
            }
            
            
            if (!this.hasMasterVehicle || !this.currentVehicle || !mp.vehicles.exists(this.currentVehicle)) {
                user.notify('У вас нет рабочего транспорта', 'error');
                return;
            }
            
            
            const playerPos = mp.players.local.position;
            const vehiclePos = this.currentVehicle.position;
            const distance = system.distanceToPos(playerPos, vehiclePos);
            
            if (distance > 50.0) {
                user.notify('Ваш рабочий транспорт находится слишком далеко', 'error');
                return;
            }
            
            
            CustomEvent.triggerServer('job:master:repairAnimation');
            
            user.notify('Начинаем ремонт солнечной панели...', 'info');
                       
            MinigamePlay(MINIGAME_TYPE.SVARKA).then((success) => {
                if (success) {
                    
                    user.notify('Сварка выполнена успешно!', 'success');
                                       
                    CustomEvent.triggerServer('job:master:stopAnimation');
                    
                    CustomEvent.triggerServer('job:master:replaceSolarPanel');
                                       
                    CustomEvent.triggerServer('job:master:completePanelRepair');
                                       
                    this.removeCurrentSolarPanelMarkers();
                                       
                    user.notify('Чтобы взять следующий заказ, нажмите G находясь в рабочем транспорте', 'info');
                    
                    this.cleanupCurrentSolarPanel();
                } else {
                    
                    CustomEvent.triggerServer('job:master:stopAnimation');
                    user.notify('Вы не смогли правильно выполнить сварку. Ремонт прерван.', 'error');
                }
            });
        } catch (e) {
            user.notify(`Ошибка при ремонте солнечной панели: ${e.toString()}`, 'error');
        }
    }
    
    
    private removeCurrentSolarPanelMarkers(): void {
        try {
            
            if (this.currentSolarPanelMarker && mp.markers.exists(this.currentSolarPanelMarker)) {
                this.currentSolarPanelMarker.destroy();
                this.currentSolarPanelMarker = null;
                mp.console.logInfo(`[Master] Маркер солнечной панели удален после ремонта`);
            }
            
            
            if (this.currentSolarPanelShape) {
                this.currentSolarPanelShape.destroy();
                this.currentSolarPanelShape = null;
                mp.console.logInfo(`[Master] Колшейп солнечной панели удален после ремонта`);
            }
            
            
            if (this.currentSolarPanelBlip && mp.blips.exists(this.currentSolarPanelBlip)) {
                this.currentSolarPanelBlip.setRoute(false);
                mp.console.logInfo(`[Master] Маршрут к солнечной панели отключен после ремонта`);
            }
        } catch (e) {
            mp.console.logError(`[Master] Ошибка при удалении маркеров солнечной панели: ${e.toString()}`);
        }
    }
    
    private cleanupCurrentSolarPanel(): void {
        try {
            mp.console.logInfo(`[Master] Начало очистки ресурсов текущей солнечной панели`);
            
            CustomEvent.triggerServer('job:master:deleteSolarPanel');
            mp.console.logInfo(`[Master] Отправлен запрос на удаление солнечной панели на сервере`);
            
            if (this.currentSolarPanelBlip && mp.blips.exists(this.currentSolarPanelBlip)) {
                this.currentSolarPanelBlip.destroy();
                this.currentSolarPanelBlip = null;
                mp.console.logInfo(`[Master] Блип солнечной панели удален`);
            } else {
                mp.console.logInfo(`[Master] Блип солнечной панели не существует или уже был удален`);
            }
            
            
            if (this.currentSolarPanelMarker && mp.markers.exists(this.currentSolarPanelMarker)) {
                this.currentSolarPanelMarker.destroy();
                this.currentSolarPanelMarker = null;
                mp.console.logInfo(`[Master] Маркер солнечной панели удален`);
            } else {
                mp.console.logInfo(`[Master] Маркер солнечной панели не существует или уже был удален`);
            }
            
            
            if (this.currentSolarPanelShape) {
                this.currentSolarPanelShape.destroy();
                this.currentSolarPanelShape = null;
                mp.console.logInfo(`[Master] Колшейп солнечной панели удален`);
            } else {
                mp.console.logInfo(`[Master] Колшейп солнечной панели не существует или уже был удален`);
            }
            
            mp.console.logInfo(`[Master] Очищены ресурсы текущей солнечной панели`);
        } catch (e) {
            mp.console.logError(`[Master] Ошибка при очистке солнечной панели: ${e.toString()}`);
        }
    }
    
    protected clearJob(): void {
        try {
            if (this.rentPoint) {
                this.rentPoint.destroy();
                this.rentPoint = null;
            }

            if (this.rentBlip && mp.blips.exists(this.rentBlip)) {
                this.rentBlip.destroy();
                this.rentBlip = null;
            }
            
            if (this.rentMarker && mp.markers.exists(this.rentMarker)) {
                this.rentMarker.destroy();
                this.rentMarker = null;
            }
            
            this.cleanupCurrentSolarPanel();
            
            this.usedPanelPositions = [];
            
            try {
                const workVehicles = mp.vehicles.toArray().filter(v => 
                    v && mp.vehicles.exists(v) && 
                    v.getVariable('jobVehicle') && 
                    v.getVariable('owner') === mp.players.local.remoteId
                );
                
                mp.console.logInfo(`[Master] Найдено ${workVehicles.length} рабочих транспортных средств для удаления`);
                
                for (const vehicle of workVehicles) {
                    if (vehicle && mp.vehicles.exists(vehicle)) {
                        CustomEvent.triggerServer('job:deleteVehicle', vehicle.id);
                    }
                }
            } catch (e) {
                mp.console.logError(`[Master] Ошибка при удалении транспорта: ${e.toString()}`);
            }
            
            this.currentVehicle = null;
            this.hasMasterVehicle = false;
            this.inWorkVehicle = false;
        } catch (e) {
            user.notify(`Ошибка при очистке ресурсов работы: ${e.toString()}`, 'error');
        }
    }
    
    protected stopJob(): void {
        try {
            if (!this.currentJob || this.currentJob.id !== "master") return;
            
            mp.console.logInfo(`[Master] Остановка работы мастера`);
            
            this.clearJob();
            
            this.hasMasterVehicle = false;
            
            user.notify(`Работа мастера завершена.`, 'success');
            
            super.stopJob();
        } catch (e) {
            user.notify(`Ошибка при завершении работы: ${e.toString()}`, 'error');
        }
    }
    
    public adminStopJob(): void {
        if (this.currentJob && this.currentJob.id === "master") {
            mp.console.logInfo(`[Master] Получен запрос на принудительное завершение работы`);
            mp.events.call('master:finishWork');
        }
    }
    
    public adminConfirmStop(): void {
        mp.console.logInfo(`[Master] Получено подтверждение успешного админского завершения работы`);
    }
}