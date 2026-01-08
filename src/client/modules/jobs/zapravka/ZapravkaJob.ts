import { JobManager } from "../base/JobManager";
import { CustomEvent } from "../../custom.event";
import { system } from "../../system";
import { colshapes } from "../../checkpoints";
import { user } from "../../user";
import { JobId } from "../../../../shared/jobs";

// Позиция NPC для устройства на работу
const ZAPRAVKA_NPC_POS = new mp.Vector3(1705.22, -1637.65, 112.49);
const ZAPRAVKA_NPC_HEADING = 279;

// Точка аренды транспорта
const ZAPRAVKA_RENT_POS = new mp.Vector3(1712.84, -1635.87, 111.49);

// Константы для звуков
const ZAPRAVKA_SOUND_ID = 'zapravka';
const SLIV_SOUND_ID = 'sliv';
const SOUND_VOLUME = 2.4;

// Точки спавна транспорта
const ZAPRAVKA_CAR_SPAWN_POINTS = [
    { position: new mp.Vector3(1708.24, -1574.80, 112.59), heading: 180 },
    { position: new mp.Vector3(1729.48, -1559.75, 112.65), heading: 180 },
    { position: new mp.Vector3(1740.95, -1578.02, 112.61), heading: 180 },
    { position: new mp.Vector3(1733.50, -1626.41, 112.43), heading: 180 },
    { position: new mp.Vector3(1743.95, -1558.30, 112.66), heading: 180 }
];

export class ZapravkaJob extends JobManager {
    private workPed: PedMp = null;
    private rentPoint: ReturnType<typeof colshapes.new> = null;
    private rentBlip: BlipMp = null;
    private rentMarker: MarkerMp = null;
    private hasWorkCar: boolean = false;
    private vehicleLeaveTimeout: any = null;
    private inWorkVehicle: boolean = false; 
    private exitWarningShown: boolean = false; 
    private deathJobStopTimeout: any = null; 
    private currentCar: VehicleMp = null;
    
    private fuelPoint: ReturnType<typeof colshapes.new> = null;
    private fuelBlip: BlipMp = null;
    private fuelMarker: MarkerMp = null;
    private isFueling: boolean = false;
    private fuelingTimeout: any = null;
    
    private drainPoint: ReturnType<typeof colshapes.new> = null;
    private drainBlip: BlipMp = null;
    private drainMarker: MarkerMp = null;
    private isDraining: boolean = false;
    private drainingTimeout: any = null;
    
    private hasFuel: boolean = false;
    private activeDrainSpots: {x: number, y: number, z: number, h: number}[] = [];
    private currentDrainSpotIndex: number = 0;
    private startPosition: Vector3Mp = null;
    private distanceTraveled: number = 0;
    private totalDistanceDriven: number = 0;
    private lastPosition: Vector3Mp = null;
    private distanceTrackingInterval: any = null;
    private currentDrainBlip: BlipMp = null;
    
    private allDrainSpots: {x: number, y: number, z: number, h: number}[] = [
        {x: 649.79, y: 279.60, z: 102.13, h: 300},
        {x: -56.96, y: -1744.75, z: 28.29, h: 310},
        {x: -339.77, y: -1495.77, z: 29.58, h: 90},
        {x: 291.09, y: -1249.05, z: 28.26, h: 0},
        {x: 1195.75, y: -1410.62, z: 34.19, h: 90},
        {x: -528.36, y: -1195.31, z: 17.35, h: 200},
        {x: -1418.05, y: -287.78, z: 45.30, h: 320},
        {x: -2098.86, y: -293.36, z: 12.01, h: 185},
        {x: 2555.36, y: 346.21, z: 107.45, h: 180},
        {x: -2519.65, y: 2340.16, z: 32.03, h: 235},
        {x: 69.21, y: 2782.23, z: 56.85, h: 310},
        {x: 276.13, y: 2609.89, z: 43.65, h: 255},
        {x: 2698.71, y: 3279.50, z: 54.20, h: 300},
        {x: 1975.14, y: 3778.06, z: 31.14, h: 60},
        {x: 1694.08, y: 6429.45, z: 31.57, h: 205},
        {x: 160.82, y: 6595.72, z: 30.81, h: 90},
        {x: -81.09, y: 6418.69, z: 30.45, h: 45},
        {x: -721.73, y: -914.43, z: 17.98, h: 270},
        {x: 1176.05, y: -314.14, z: 68.14, h: 170},
        {x: 183.54, y: -1546.91, z: 28.12, h: 230},
        {x: 1215.31, y: 2664.85, z: 36.78, h: 265},
        {x: 1782.90, y: 3314.37, z: 40.33, h: 155},
        {x: 810.12, y: -1046.83, z: 25.66, h: 0},
        {x: -752.51, y: -1507.56, z: 3.98, h: 340},
        {x: 1707.13, y: 4945.97, z: 41.16, h: 215},
        {x: 1018.99, y: 2671.96, z: 38.56, h: 90}
    ];

    private readonly FUEL_STATION_POS = new mp.Vector3(1716.41, -1621.70, 111.48);
    private readonly FUEL_STATION_HEADING = 189;
    
    constructor() {
        super();
        
        if (this.fuelBlip && mp.blips.exists(this.fuelBlip)) {
            this.fuelBlip.destroy();
            this.fuelBlip = null;
            mp.console.logInfo('[Zapravka] Конструктор: блип заправки удален');
        }
        
        if (this.drainBlip && mp.blips.exists(this.drainBlip)) {
            this.drainBlip.destroy();
            this.drainBlip = null;
            mp.console.logInfo('[Zapravka] Конструктор: блип слива удален');
        }
        
        if (this.rentBlip && mp.blips.exists(this.rentBlip)) {
            this.rentBlip.destroy();
            this.rentBlip = null;
            mp.console.logInfo('[Zapravka] Конструктор: блип аренды удален');
        }
        
        this.createWorkPed();
        
        CustomEvent.registerServer('job:start', (job: JobId) => {
            if (!mp.players.local) return;
            
            if (job === "zapravka") {
                this.createRentPoint();
                user.notify(`Начало работы заправщика. Отправляйтесь к синему маркеру, чтобы арендовать рабочий транспорт.`, 'info');
            }
        });

        CustomEvent.registerServer('job:zapravka:vinSet', (vehicleId: number) => {
            if (!mp.players.local) return;
            
            const vehicle = mp.vehicles.at(vehicleId);
            if (vehicle && mp.vehicles.exists(vehicle)) {
                mp.console.logInfo(`[Zapravka] Получено подтверждение установки номера для автомобиля с ID ${vehicleId}`);
                
                const localPlayer = mp.players.local;
                if (localPlayer && localPlayer.handle && vehicle.handle) {
                    this.currentCar = vehicle;
                    this.inWorkVehicle = true;
                    
                    localPlayer.setIntoVehicle(vehicle.handle, -1);
                    
                    user.notify('Садитесь в автомобиль и отправляйтесь на заправки', 'info');
                }
            }
        });
        
        mp.events.add('playerDeath', () => {
            try {
                if (!mp.players.local) return;
                
                if (!this.currentJob || this.currentJob.id !== "zapravka") return;
                
                mp.console.logInfo(`[Zapravka] Игрок умер, запускаем таймер на завершение работы через 10 секунд`);
                user.notify('Вы умерли. Работа заправщика будет завершена через 10 секунд.', 'error');
                
                if (this.deathJobStopTimeout) {
                    try {
                        if (typeof this.deathJobStopTimeout === 'number') {
                            clearTimeout(this.deathJobStopTimeout);
                            mp.console.logInfo(`[Zapravka] Предыдущий таймер завершения работы после смерти очищен: ${this.deathJobStopTimeout}`);
                        } else {
                            mp.console.logError(`[Zapravka] Ошибка при очистке таймера смерти: deathJobStopTimeout не является числом, а имеет тип ${typeof this.deathJobStopTimeout}`);
                        }
                    } catch (e) {
                        mp.console.logError(`[Zapravka] Ошибка при очистке таймера смерти: ${e.toString()}`);
                    }
                    this.deathJobStopTimeout = null;
                }
                
                this.deathJobStopTimeout = setTimeout(() => {
                    if (!mp.players.local) return;
                    
                    if (!this.currentJob || this.currentJob.id !== "zapravka") return;
                    
                    mp.console.logInfo(`[Zapravka] Прошло 10 секунд после смерти, завершаем работу`);
                    user.notify('Работа заправщика завершена после смерти.', 'error');
                    
                    mp.console.logInfo(`[Zapravka] Отправляем серверный запрос на принудительное завершение работы`);
                    
                    CustomEvent.triggerServer('job:adminForceStop', mp.players.local.remoteId, "zapravka");
                    
                    setTimeout(() => {
                        if (this.currentJob && this.currentJob.id === "zapravka") {
                            mp.console.logInfo(`[Zapravka] Запускаем резервный метод принудительного завершения работы`);
                            CustomEvent.triggerServer('job:forceStop');
                        }
                    }, 1000);
                    
                    setTimeout(() => {
                        if (this.currentJob && this.currentJob.id === "zapravka") {
                            mp.console.logInfo(`[Zapravka] Запускаем крайний резервный метод завершения работы (job:stop)`);
                            CustomEvent.triggerServer('job:stop');
                        }
                    }, 2000);
                    
                    setTimeout(() => {
                        if (this.currentJob && this.currentJob.id === "zapravka") {
                            mp.console.logInfo(`[Zapravka] Локальная очистка ресурсов работы`);
                            mp.events.call('zapravka:finishWork');
                        }
                    }, 3000);
                    
                    this.deathJobStopTimeout = null;
                }, 10000); // 10 секунд
            } catch (e) {
                mp.console.logError(`[Zapravka] Ошибка в обработчике смерти игрока: ${e.toString()}`);
            }
        });
        
        mp.events.add('playerStartEnterVehicle', (vehicle: VehicleMp, seat: number) => {
            try {
                if (!vehicle || !mp.vehicles.exists(vehicle) || !this.currentCar || vehicle !== this.currentCar) return;
                
                const localPlayer = mp.players.local;
                if (!localPlayer) return;
                
                if (seat !== 0 && vehicle.getVariable('owner') === localPlayer.remoteId) {
                    mp.console.logInfo(`[Zapravka] Игрок попытался сесть в рабочий автомобиль, но доступ был заблокирован`);
                }
            } catch (e) {
                mp.console.logError(`[Zapravka] Ошибка в обработчике попытки входа в транспорт: ${e.toString()}`);
            }
        });
        
        mp.events.add('playerLeaveVehicle', (vehicle: VehicleMp) => {
            try {
                if (!mp.players.local) return;
                
                if (!this.currentJob || 
                    this.currentJob.id !== "zapravka") {
                    return;
                }
                
                if (!this.currentCar || 
                    !mp.vehicles.exists(this.currentCar) || 
                    !mp.vehicles.exists(vehicle) || 
                    vehicle.id !== this.currentCar.id) {
                    return;
                }
                
                mp.console.logInfo(`[Zapravka] Игрок покинул рабочий транспорт ID: ${vehicle.id} в ${new Date().toLocaleTimeString()}`);
                this.inWorkVehicle = false;
                
                if (user.isAdminNow()) {
                    mp.console.logInfo(`[Zapravka] Игрок с включенной админкой покинул рабочий транспорт - таймер завершения работы не запускается`);
                    user.notify('Вы вышли из рабочего транспорта. У вас включена админка, поэтому работа не будет завершена автоматически.', 'info');
                    return;
                }
                
                if (this.vehicleLeaveTimeout) {
                    try {
                        if (typeof this.vehicleLeaveTimeout === 'number') {
                            clearTimeout(this.vehicleLeaveTimeout);
                            mp.console.logInfo(`[Zapravka] Предыдущий таймер выхода из транспорта очищен: ${this.vehicleLeaveTimeout}`);
                        } else {
                            mp.console.logError(`[Zapravka] Ошибка при очистке предыдущего таймера: vehicleLeaveTimeout не является числом, а имеет тип ${typeof this.vehicleLeaveTimeout}`);
                        }
                    } catch (e) {
                        mp.console.logError(`[Zapravka] Ошибка при очистке предыдущего таймера выхода: ${e.toString()}`);
                    }
                    this.vehicleLeaveTimeout = null;
                }
                
                user.notify('Вы покинули рабочий транспорт. У вас есть 1 минута, чтобы вернуться в него, иначе работа будет завершена.', 'warning');
                this.exitWarningShown = true;
                
                this.vehicleLeaveTimeout = setTimeout(() => {
                    if (!mp.players.local) return;
                    
                    if (user.isAdminNow()) {
                        mp.console.logInfo(`[Zapravka] Игрок включил админку после выхода из транспорта - отменяем завершение работы`);
                        user.notify('Работа заправщика не была завершена, так как у вас включена админка.', 'info');
                        return;
                    }
                    
                    if (!this.inWorkVehicle && this.currentJob && this.currentJob.id === "zapravka") {
                        mp.console.logInfo(`[Zapravka] Прошла 1 минута с момента выхода из транспорта, завершаем работу`);
                        
                        mp.console.logInfo(`[Zapravka] Отправка серверного события job:forceStop для принудительного завершения работы`);
                        CustomEvent.triggerServer('job:forceStop');
                        
                        setTimeout(() => {
                            if (this.currentJob && this.currentJob.id === "zapravka") {
                                mp.console.logInfo(`[Zapravka] Работа не была остановлена сервером, запускаем локальную обработку`);
                                mp.events.call('zapravka:finishWork');
                            }
                        }, 1000);
                        
                        user.notify('Вы находились вне рабочего транспорта слишком долго. Работа заправщика завершена.', 'error');
                    }
                }, 60000); // 1 минута
            } catch (e) {
                mp.console.logError(`[Zapravka] Ошибка в обработчике выхода из транспорта: ${e.toString()}`);
            }
        });
        
        mp.events.add('playerEnterVehicle', (vehicle: VehicleMp, seat: number) => {
            try {
                if (!mp.players.local) return;
                
                if (!this.currentJob || 
                    this.currentJob.id !== "zapravka") {
                    return;
                }
                
                if (!this.currentCar || 
                    !mp.vehicles.exists(this.currentCar) || 
                    !mp.vehicles.exists(vehicle) || 
                    vehicle.id !== this.currentCar.id) {
                    return;
                }
                
                
                mp.console.logInfo(`[Zapravka] Игрок вернулся в рабочий транспорт ID: ${vehicle.id}`);
                this.inWorkVehicle = true;
                
                if (this.exitWarningShown) {
                    user.notify('Вы вернулись в рабочий транспорт.', 'success');
                    this.exitWarningShown = false;
                }
                
                if (this.vehicleLeaveTimeout) {
                    try {
                        if (typeof this.vehicleLeaveTimeout === 'number') {
                            clearTimeout(this.vehicleLeaveTimeout);
                            mp.console.logInfo(`[Zapravka] Таймер выхода из транспорта успешно очищен при возвращении: ${this.vehicleLeaveTimeout}`);
                        } else {
                            mp.console.logError(`[Zapravka] Ошибка при очистке таймера при возвращении: vehicleLeaveTimeout не является числом, а имеет тип ${typeof this.vehicleLeaveTimeout}`);
                        }
                    } catch (e) {
                        mp.console.logError(`[Zapravka] Ошибка при очистке таймера выхода при возвращении: ${e.toString()}`);
                    }
                    this.vehicleLeaveTimeout = null;
                }
            } catch (e) {
                mp.console.logError(`[Zapravka] Ошибка в обработчике возвращения в транспорт: ${e.toString()}`);
            }
        });
        
        mp.events.add('zapravka:finishWork', () => {
            if (!this.currentJob || this.currentJob.id !== "zapravka") return;
            
            mp.console.logInfo(`[Zapravka] Вызвано событие zapravka:finishWork - принудительное завершение работы`);
            
            this.clearJob();
            CustomEvent.triggerServer('zapravka:finishWork');
        });
        
        CustomEvent.registerServer('zapravka:rewardConfirm', (amount: number) => {
            if (!mp.players.local) return;
            
            mp.console.logInfo(`[Zapravka] Получено подтверждение выплаты ${amount}$ за слив топлива`);
             
            mp.game.audio.playSoundFrontend(-1, "CHALLENGE_UNLOCKED", "HUD_AWARDS", true);
        });
    }
    
    private createFuelPoint(): void {
        if (this.fuelPoint) return;
        
        try {
            if (this.fuelBlip && mp.blips.exists(this.fuelBlip)) {
                this.fuelBlip.destroy();
            }
            
            if (!this.hasFuel) {
                this.fuelBlip = system.createBlip(361, 1, this.FUEL_STATION_POS, "Заправка цистерны", 0, true);
                
                this.fuelBlip.setRoute(true);
                this.fuelBlip.setRouteColour(1); 
                this.fuelBlip.setAsShortRange(true); 
                this.fuelBlip.setScale(0.8);
                
                mp.console.logInfo('[Zapravka] Блип заправки топлива создан, маршрут установлен');
            } else {
                mp.console.logInfo('[Zapravka] Блип заправки не создан, т.к. цистерна уже заправлена');
            }
            
            this.fuelMarker = mp.markers.new(1, this.FUEL_STATION_POS, 10.0, {
                color: [0, 255, 0, 0], //Прозрачный
                visible: true,
                dimension: 0
            });
            
            this.fuelPoint = colshapes.new(this.FUEL_STATION_POS, "Нажмите [E] чтобы заправить цистерну", () => {
                this.handleFuelPoint();
            }, {
                radius: 5.0, 
                type: -1
            });
            
            mp.console.logInfo('[Zapravka] Точка заправки топлива создана');
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при создании точки заправки: ${e.toString()}`);
        }
    }
    
    private handleFuelPoint(): void {
        try {
            if (!mp.players.local) return;
            
            if (!this.currentJob || this.currentJob.id !== "zapravka") {
                user.notify('Вы не работаете заправщиком!', 'error');
                return;
            }
            
            const isAdmin = user.isAdminNow();
            
            if (!isAdmin) {
                if (!this.currentCar || !mp.vehicles.exists(this.currentCar)) {
                    user.notify('У вас нет рабочего транспорта!', 'error');
                    return;
                }
                
                if (!mp.players.local.vehicle || mp.players.local.vehicle !== this.currentCar) {
                    user.notify('Вы должны находиться в рабочем транспорте!', 'error');
                    return;
                }
            } else {
                mp.console.logInfo(`[Zapravka] Администратор использует точку заправки без проверок на транспорт`);
            }
            
            if (this.hasFuel) {
                user.notify('Ваша цистерна уже заправлена!', 'error');
                return;
            }
            
            if (this.isFueling) {
                user.notify('Заправка уже идет!', 'error');
                return;
            }
            
            this.startFueling();
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при обработке точки заправки: ${e.toString()}`);
        }
    }
    
    private startFueling(): void {
        try {
            this.isFueling = true;
            
            const isAdmin = user.isAdminNow();
            
            if (!isAdmin && this.currentCar && mp.vehicles.exists(this.currentCar)) {
                this.currentCar.freezePosition(true);
            }
            
            CustomEvent.triggerCef('playSound', ZAPRAVKA_SOUND_ID, SOUND_VOLUME);
            mp.console.logInfo(`[Zapravka] Воспроизведение звука заправки`);
            
            user.notify('Началась заправка цистерны. Оставайтесь на месте 30 секунд.', 'info');
            
            let progress = 0;
            const totalTime = 30; 
            const updateInterval = 1000; 
            
            const progressInterval = setInterval(() => {
                progress++;
                
                
                if (progress % 5 === 0) {
                    const percent = Math.floor(progress / totalTime * 100);
                    user.notify(`Заправка: ${percent}%`, 'info');
                }
                             
                if (!isAdmin && (!mp.players.local || !this.currentCar || !mp.vehicles.exists(this.currentCar) || 
                    !mp.players.local.vehicle || mp.players.local.vehicle !== this.currentCar)) {
                    
                    this.cancelFueling();
                    
                    if (progressInterval) {
                        clearInterval(progressInterval);
                    }
                    
                    user.notify('Заправка прервана! Вы покинули транспорт или он был уничтожен.', 'error');
                    return;
                }
            }, updateInterval);
                     
            this.fuelingTimeout = setTimeout(() => {
                if (progressInterval) {
                    clearInterval(progressInterval);
                }
                
                this.completeFueling();
            }, totalTime * 1000);
            
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при запуске процесса заправки: ${e.toString()}`);
            this.cancelFueling();
        }
    }
    
    private generateRandomDrainSpots(): void {
        try {
            this.activeDrainSpots = [];
            this.currentDrainSpotIndex = 0;
            
            const availableSpots = [...this.allDrainSpots];
            
            for (let i = 0; i < 10 && availableSpots.length > 0; i++) {
                const randomIndex = Math.floor(Math.random() * availableSpots.length);
                
                this.activeDrainSpots.push(availableSpots.splice(randomIndex, 1)[0]);
            }
            
            mp.console.logInfo(`[Zapravka] Сгенерирован новый список из ${this.activeDrainSpots.length} точек слива`);
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при генерации списка точек слива: ${e.toString()}`);
        }
    }
    
    private completeFueling(): void {
        try {
            if (!mp.players.local) return;
            
            
            if (this.currentCar && mp.vehicles.exists(this.currentCar)) {
                this.currentCar.freezePosition(false);
            }
            
            CustomEvent.triggerCef('playSound', `stop_${ZAPRAVKA_SOUND_ID}`);
            mp.console.logInfo(`[Zapravka] Остановка звука заправки`);
            
            this.isFueling = false;
            this.hasFuel = true;
            
            
            this.removeFuelPoint();
            
            
            this.generateRandomDrainSpots();
            
            this.totalDistanceDriven = 0;
            
            const localPlayer = mp.players.local;
            if (localPlayer) {
                this.lastPosition = localPlayer.position;
                mp.console.logInfo(`[Zapravka] Запомнили начальную позицию для расчета расстояния: ${this.lastPosition.x}, ${this.lastPosition.y}, ${this.lastPosition.z}`);
                
                this.startDistanceTracking();
            }
            
            this.createDrainPoint();
            
            user.notify('Заправка завершена. Отправляйтесь к отмеченной на карте АЗС для слива топлива.', 'success');
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при завершении заправки: ${e.toString()}`);
        }
    }
    
    // Отмена заправки
    private cancelFueling(): void {
        try {
            
            if (this.currentCar && mp.vehicles.exists(this.currentCar)) {
                this.currentCar.freezePosition(false);
            }
            
            
            CustomEvent.triggerCef('playSound', `stop_${ZAPRAVKA_SOUND_ID}`);
            mp.console.logInfo(`[Zapravka] Остановка звука заправки при отмене`);
            
            this.isFueling = false;
            
            if (this.fuelingTimeout) {
                clearTimeout(this.fuelingTimeout);
                this.fuelingTimeout = null;
            }
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при отмене заправки: ${e.toString()}`);
        }
    }
    
    private removeFuelPoint(): void {
        try {
            if (this.fuelBlip && mp.blips.exists(this.fuelBlip)) {
                this.fuelBlip.destroy();
                this.fuelBlip = null;
                mp.console.logInfo('[Zapravka] Блип заправки удален');
            }
            
            if (this.fuelMarker && mp.markers.exists(this.fuelMarker)) {
                this.fuelMarker.destroy();
                this.fuelMarker = null;
            }
            
            if (this.fuelPoint) {
                this.fuelPoint.destroy();
                this.fuelPoint = null;
            }
            
            mp.console.logInfo('[Zapravka] Точка заправки удалена');
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при удалении точки заправки: ${e.toString()}`);
        }
    }
    
    private createDrainPoint(): void {
        if (this.drainPoint) return;
        
        try {
            
            if (this.currentDrainSpotIndex >= this.activeDrainSpots.length) {
                user.notify('Вы слили топливо на всех назначенных АЗС. Возвращайтесь на базу для перезаправки.', 'info');
                this.currentDrainSpotIndex = 0;
                this.hasFuel = false;
                this.createFuelPoint();
                return;
            }
            
            const spotPos = this.activeDrainSpots[this.currentDrainSpotIndex];
            const position = new mp.Vector3(spotPos.x, spotPos.y, spotPos.z);
            
            
            if (this.drainBlip && mp.blips.exists(this.drainBlip)) {
                this.drainBlip.destroy();
            }
            
            this.drainBlip = system.createBlip(361, 2, position, "Слив топлива", 0, true);
            
            this.drainBlip.setRoute(true);
            this.drainBlip.setRouteColour(2); 
            this.drainBlip.setAsShortRange(false);
            this.drainBlip.setScale(0.8);
            
            this.currentDrainBlip = this.drainBlip;
            
            
            this.drainMarker = mp.markers.new(1, position, 10.0, {
                color: [0, 255, 0, 0], 
                visible: true,
                dimension: 0
            });
            
            
            this.drainPoint = colshapes.new(position, "Нажмите [E] чтобы слить топливо", () => {
                this.handleDrainPoint();
            }, {
                radius: 10.0, 
                type: -1
            });
            
           // mp.game.ui.setNewWaypoint(position.x, position.y);
            
            mp.console.logInfo(`[Zapravka] Создана точка слива топлива №${this.currentDrainSpotIndex + 1} из ${this.activeDrainSpots.length}`);
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при создании точки слива: ${e.toString()}`);
        }
    }
    
    
    private handleDrainPoint(): void {
        try {
            if (!mp.players.local) return;
            
            if (!this.currentJob || this.currentJob.id !== "zapravka") {
                user.notify('Вы не работаете заправщиком!', 'error');
                return;
            }
            
            const isAdmin = user.isAdminNow();
            
            if (!isAdmin) {
                
                if (!this.currentCar || !mp.vehicles.exists(this.currentCar)) {
                    user.notify('У вас нет рабочего транспорта!', 'error');
                    return;
                }
                
                if (!mp.players.local.vehicle || mp.players.local.vehicle !== this.currentCar) {
                    user.notify('Вы должны находиться в рабочем транспорте!', 'error');
                    return;
                }
            } else {
                mp.console.logInfo(`[Zapravka] Администратор использует точку слива без проверок на транспорт`);
            }
            
            if (!this.hasFuel && !isAdmin) {
                user.notify('Ваша цистерна пуста! Сначала заправьте её.', 'error');
                return;
            }
            
            if (this.isDraining) {
                user.notify('Слив уже идет!', 'error');
                return;
            }
            
            this.startDraining();
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при обработке точки слива: ${e.toString()}`);
        }
    }
    
    private startDraining(): void {
        try {
            this.isDraining = true;
            
            const isAdmin = user.isAdminNow();
            
            if (!isAdmin && this.currentCar && mp.vehicles.exists(this.currentCar)) {
                this.currentCar.freezePosition(true);
            }
            
            CustomEvent.triggerCef('playSound', SLIV_SOUND_ID, SOUND_VOLUME);
            mp.console.logInfo(`[Zapravka] Воспроизведение звука слива`);
            
            user.notify('Начался слив топлива. Оставайтесь на месте 30 секунд.', 'info');
            
            let progress = 0;
            const totalTime = 30; 
            const updateInterval = 1000; 
            
            const progressInterval = setInterval(() => {
                progress++;
                
                
                if (progress % 5 === 0) {
                    const percent = Math.floor(progress / totalTime * 100);
                    user.notify(`Слив топлива: ${percent}%`, 'info');
                }
                
                
                if (!isAdmin && (!mp.players.local || !this.currentCar || !mp.vehicles.exists(this.currentCar) || 
                    !mp.players.local.vehicle || mp.players.local.vehicle !== this.currentCar)) {
                    
                    this.cancelDraining();
                    
                    if (progressInterval) {
                        clearInterval(progressInterval);
                    }
                    
                    user.notify('Слив прерван! Вы покинули транспорт или он был уничтожен.', 'error');
                    return;
                }
            }, updateInterval);
            
            this.drainingTimeout = setTimeout(() => {
                if (progressInterval) {
                    clearInterval(progressInterval);
                }
                
                this.completeDraining();
            }, totalTime * 1000);
            
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при запуске процесса слива: ${e.toString()}`);
            this.cancelDraining();
        }
    }
    
    private completeDraining(): void {
        try {
            if (!mp.players.local) return;
            
            if (this.currentCar && mp.vehicles.exists(this.currentCar)) {
                this.currentCar.freezePosition(false);
            }
            
            CustomEvent.triggerCef('playSound', `stop_${SLIV_SOUND_ID}`);
            mp.console.logInfo(`[Zapravka] Остановка звука слива`);
            
            this.isDraining = false;
            
            this.removeDrainPoint();
            
            const isAdmin = user.isAdminNow();
            
            let kilometers = this.totalDistanceDriven / 1000; 
            mp.console.logInfo(`[Zapravka] Реальное пройденное расстояние: ${this.totalDistanceDriven.toFixed(2)} м (${kilometers.toFixed(2)} км)`);
            
            this.totalDistanceDriven = 0;
            
            if (isAdmin && mp.keys.isDown(18)) { 
                kilometers = 5.0; 
                mp.console.logInfo(`[Zapravka] Админ использует фиксированное расстояние: ${kilometers.toFixed(2)} км`);
            }
            
            
            kilometers = Math.max(kilometers, 0.5); 
            kilometers = Math.min(kilometers, 11); 
            
            const roundedKilometers = parseFloat(kilometers.toFixed(2));
            
            CustomEvent.triggerServer('zapravka:drainComplete', roundedKilometers);
            
            user.notify(`Топливо слито. Пройдено: ${roundedKilometers} км.`, 'success');
            
            this.currentDrainSpotIndex++;
            
            if (this.currentDrainSpotIndex >= this.activeDrainSpots.length) {
                this.hasFuel = false;
                this.stopDistanceTracking();
                user.notify('Вы слили топливо на всех назначенных АЗС. Возвращайтесь на базу для перезаправки.', 'info');
                
                this.createFuelPoint();
                
                if (this.fuelBlip && mp.blips.exists(this.fuelBlip)) {
                    this.fuelBlip.setRoute(true);
                    this.fuelBlip.setRouteColour(1); 
                    mp.console.logInfo(`[Zapravka] Маршрут к точке заправки установлен после завершения всех точек слива`);
                }
            } else {
                this.createDrainPoint();
                
                if (mp.players.local) {
                    this.lastPosition = mp.players.local.position;
                }
            }
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при завершении слива: ${e.toString()}`);
        }
    }
    
    private startDistanceTracking(): void {
        try {
            if (this.distanceTrackingInterval) {
                try {
                    if (typeof this.distanceTrackingInterval === 'number') {
                        clearInterval(this.distanceTrackingInterval);
                    }
                } catch (e) {
                    mp.console.logError(`[Zapravka] Ошибка при очистке интервала отслеживания расстояния: ${e.toString()}`);
                }
                this.distanceTrackingInterval = null;
            }
            
            this.totalDistanceDriven = 0;
            
            if (mp.players.local) {
                this.lastPosition = mp.players.local.position;
                mp.console.logInfo(`[Zapravka] Начальная позиция для отслеживания: ${this.lastPosition.x}, ${this.lastPosition.y}, ${this.lastPosition.z}`);
            }
            
            this.distanceTrackingInterval = setInterval(() => {
                try {
                    const localPlayer = mp.players.local;
                    if (!localPlayer) return;
                    
                    const isAdmin = user.isAdminNow();
                    
                    if (!isAdmin && (!this.currentCar || !mp.vehicles.exists(this.currentCar) || 
                        !localPlayer.vehicle || localPlayer.vehicle !== this.currentCar)) {
                        return;
                    }
                    
                    const currentPosition = localPlayer.position;
                    
                    if (this.lastPosition) {
                        const dx = currentPosition.x - this.lastPosition.x;
                        const dy = currentPosition.y - this.lastPosition.y;
                        const distanceInGameUnits = Math.sqrt(dx * dx + dy * dy);
                        
                        if (distanceInGameUnits > 0.5) {
                            this.totalDistanceDriven += distanceInGameUnits;
                            
                            if (this.totalDistanceDriven % 100 < 1) {
                                mp.console.logInfo(`[Zapravka] Пройдено расстояние: ${this.totalDistanceDriven.toFixed(2)} м (${(this.totalDistanceDriven / 1000).toFixed(2)} км)`);
                            }
                        }
                    }
                    
                    this.lastPosition = currentPosition;
                } catch (e) {
                    mp.console.logError(`[Zapravka] Ошибка при отслеживании расстояния: ${e.toString()}`);
                }
            }, 250); 
            
            mp.console.logInfo(`[Zapravka] Начато отслеживание пройденного расстояния`);
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при запуске отслеживания расстояния: ${e.toString()}`);
        }
    }
    
    private stopDistanceTracking(): void {
        try {
            if (this.distanceTrackingInterval) {
                try {
                    if (typeof this.distanceTrackingInterval === 'number') {
                        clearInterval(this.distanceTrackingInterval);
                        mp.console.logInfo(`[Zapravka] Интервал отслеживания расстояния остановлен: ${this.distanceTrackingInterval}`);
                    } else {
                        mp.console.logError(`[Zapravka] Ошибка при остановке интервала: distanceTrackingInterval не является числом, а имеет тип ${typeof this.distanceTrackingInterval}`);
                    }
                } catch (e) {
                    mp.console.logError(`[Zapravka] Ошибка при остановке отслеживания расстояния: ${e.toString()}`);
                }
                this.distanceTrackingInterval = null;
            }
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при остановке отслеживания расстояния: ${e.toString()}`);
        }
    }
    
    private calculateDistance(point1: Vector3Mp, point2: Vector3Mp): number {
        try {
            const dx = point2.x - point1.x;
            const dy = point2.y - point1.y;
            const dz = point2.z - point1.z;
            
            return Math.sqrt(dx * dx + dy * dy + dz * dz);
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при расчете расстояния: ${e.toString()}`);
            return 0;
        }
    }
    
    // Отмена слива
    private cancelDraining(): void {
        try {
            if (this.currentCar && mp.vehicles.exists(this.currentCar)) {
                this.currentCar.freezePosition(false);
            }
            
            CustomEvent.triggerCef('playSound', `stop_${SLIV_SOUND_ID}`);
            mp.console.logInfo(`[Zapravka] Остановка звука слива при отмене`);
            
            this.isDraining = false;
            
            if (this.drainingTimeout) {
                clearTimeout(this.drainingTimeout);
                this.drainingTimeout = null;
            }
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при отмене слива: ${e.toString()}`);
        }
    }
    
    private removeDrainPoint(): void {
        try {
            if (this.drainBlip && mp.blips.exists(this.drainBlip)) {
                this.drainBlip.destroy();
                this.drainBlip = null;
            }
            
            if (this.drainMarker && mp.markers.exists(this.drainMarker)) {
                this.drainMarker.destroy();
                this.drainMarker = null;
            }
            
            if (this.drainPoint) {
                this.drainPoint.destroy();
                this.drainPoint = null;
            }
            
            mp.console.logInfo('[Zapravka] Точка слива удалена');
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при удалении точки слива: ${e.toString()}`);
        }
    }
    
    protected clearJob(): void {
        try {
        
            this.stopDistanceTracking();
            
            CustomEvent.triggerCef('playSound', `stop_${ZAPRAVKA_SOUND_ID}`);
            CustomEvent.triggerCef('playSound', `stop_${SLIV_SOUND_ID}`);
            mp.console.logInfo('[Zapravka] Остановка всех звуков при очистке ресурсов');
            
            this.removeRentPoint();
            this.removeFuelPoint();
            this.removeDrainPoint();
            
            if (this.rentBlip && mp.blips.exists(this.rentBlip)) {
                this.rentBlip.destroy();
                this.rentBlip = null;
                mp.console.logInfo('[Zapravka] Дополнительная очистка: блип аренды удален');
            }
            
            if (this.fuelBlip && mp.blips.exists(this.fuelBlip)) {
                this.fuelBlip.destroy();
                this.fuelBlip = null;
                mp.console.logInfo('[Zapravka] Дополнительная очистка: блип заправки удален');
            }
            
            if (this.drainBlip && mp.blips.exists(this.drainBlip)) {
                this.drainBlip.destroy();
                this.drainBlip = null;
                mp.console.logInfo('[Zapravka] Дополнительная очистка: блип слива удален');
            }
            
            this.currentDrainBlip = null;
            
            if (this.vehicleLeaveTimeout) {
                try {
                    if (typeof this.vehicleLeaveTimeout === 'number') {
                        clearTimeout(this.vehicleLeaveTimeout);
                    }
                } catch (e) {
                    mp.console.logError(`[Zapravka] Ошибка при очистке таймера выхода из транспорта: ${e.toString()}`);
                }
                this.vehicleLeaveTimeout = null;
            }
            
            if (this.fuelingTimeout) {
                try {
                    if (typeof this.fuelingTimeout === 'number') {
                        clearTimeout(this.fuelingTimeout);
                    }
                } catch (e) {
                    mp.console.logError(`[Zapravka] Ошибка при очистке таймера заправки: ${e.toString()}`);
                }
                this.fuelingTimeout = null;
            }
            
            if (this.drainingTimeout) {
                try {
                    if (typeof this.drainingTimeout === 'number') {
                        clearTimeout(this.drainingTimeout);
                    }
                } catch (e) {
                    mp.console.logError(`[Zapravka] Ошибка при очистке таймера слива: ${e.toString()}`);
                }
                this.drainingTimeout = null;
            }
            
            if (this.deathJobStopTimeout) {
                try {
                    if (typeof this.deathJobStopTimeout === 'number') {
                        clearTimeout(this.deathJobStopTimeout);
                    }
                } catch (e) {
                    mp.console.logError(`[Zapravka] Ошибка при очистке таймера смерти: ${e.toString()}`);
                }
                this.deathJobStopTimeout = null;
            }
            
            this.hasWorkCar = false;
            this.inWorkVehicle = false;
            this.exitWarningShown = false;
            this.isFueling = false;
            this.isDraining = false;
            this.hasFuel = false;
            this.currentCar = null;
            
            mp.console.logInfo('[Zapravka] Ресурсы работы заправщика очищены');
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при очистке ресурсов работы: ${e.toString()}`);
        }
    }

    private createWorkPed(): void {
        try {
            if (this.workPed && mp.peds.exists(this.workPed)) {
                this.workPed.destroy();
            }
            
            const modelHash = mp.game.joaat('s_m_m_dockwork_01');
            
            mp.game.streaming.requestModel(modelHash);
            
            let modelLoadInterval = setInterval(() => {
                if (mp.game.streaming.hasModelLoaded(modelHash)) {
                    if (modelLoadInterval !== null) {
                        try {
                            if (typeof modelLoadInterval === 'number') {
                                clearInterval(modelLoadInterval);
                                mp.console.logInfo(`[Zapravka] Интервал проверки загрузки модели NPC очищен: ${modelLoadInterval}`);
                            } else {
                                mp.console.logError(`[Zapravka] Ошибка при очистке интервала загрузки модели NPC: modelLoadInterval не является числом, а имеет тип ${typeof modelLoadInterval}`);
                            }
                        } catch (e) {
                            mp.console.logError(`[Zapravka] Ошибка при очистке интервала загрузки модели NPC: ${e.toString()}`);
                        }
                        modelLoadInterval = null;
                    }
                    
                    const ped = mp.peds.new(modelHash, ZAPRAVKA_NPC_POS, ZAPRAVKA_NPC_HEADING);
                    
                    ped.setCanRagdoll(false);
                    ped.setCanBeDamaged(false);
                    ped.freezePosition(true);
                    this.workPed = ped;
                    
                    mp.console.logInfo('[Zapravka] NPC для работы заправщика создан');
                }
            }, 100);
            
            setTimeout(() => {
                if (!this.workPed) {
                    if (modelLoadInterval !== null) {
                        try {
                            if (typeof modelLoadInterval === 'number') {
                                clearInterval(modelLoadInterval);
                                mp.console.logInfo(`[Zapravka] Интервал проверки загрузки модели NPC очищен по таймауту: ${modelLoadInterval}`);
                            } else {
                                mp.console.logError(`[Zapravka] Ошибка при очистке интервала загрузки модели NPC по таймауту: modelLoadInterval не является числом, а имеет тип ${typeof modelLoadInterval}`);
                            }
                        } catch (e) {
                            mp.console.logError(`[Zapravka] Ошибка при очистке интервала загрузки модели NPC по таймауту: ${e.toString()}`);
                        }
                        modelLoadInterval = null;
                    }
                    user.notify('Не удалось загрузить модель NPC за отведенное время', 'error');
                }
            }, 10000);
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при создании NPC: ${e.toString()}`);
        }
    }
    
    private createRentPoint(): void {
        if (this.rentPoint) return;
        try {
            if (this.rentBlip && mp.blips.exists(this.rentBlip)) {
                this.rentBlip.destroy();
            }
            
            this.rentBlip = system.createBlip(1, 3, ZAPRAVKA_RENT_POS, "Аренда рабочего автомобиля", 0, true);
            
            this.rentBlip.setRoute(true);
            this.rentBlip.setRouteColour(3);
            this.rentBlip.setAsShortRange(false);
            this.rentBlip.setScale(0.8);
            
            this.rentMarker = mp.markers.new(1, ZAPRAVKA_RENT_POS, 1.0, {
                color: [0, 0, 255, 100],
                visible: true,
                dimension: 0
            });
            
            this.rentPoint = colshapes.new(ZAPRAVKA_RENT_POS, "Нажмите [E] чтобы арендовать рабочий автомобиль", () => {
                this.handleRentPoint();
            }, {
                radius: 1.0,
                type: -1
            });
            
            mp.console.logInfo('[Zapravka] Точка аренды автомобиля для заправщика создана');
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при создании точки аренды: ${e.toString()}`);
        }
    }
    
    private handleRentPoint(): void {
        try {
            if (!mp.players.local) return;
            if (!this.currentJob || this.currentJob.id !== "zapravka") {
                user.notify('Вы не работаете заправщиком!', 'error');
                return;
            }
            
            if (this.rentBlip && mp.blips.exists(this.rentBlip)) {
                this.rentBlip.setRoute(false);
                mp.console.logInfo(`[Zapravka] Маршрут к точке аренды транспорта отключен`);
            }
            
            const spawnPointIndex = Math.floor(Math.random() * ZAPRAVKA_CAR_SPAWN_POINTS.length);
            const spawnPoint = ZAPRAVKA_CAR_SPAWN_POINTS[spawnPointIndex];
            
            CustomEvent.triggerServer('job:spawnVehicle', 'brickadeta', {
                x: spawnPoint.position.x,
                y: spawnPoint.position.y,
                z: spawnPoint.position.z,
                h: spawnPoint.heading
            });
            
            user.notify('Рабочий автомобиль ожидает вас на парковке', 'success');
            
            this.hasWorkCar = true;
            
            setTimeout(() => {
                try {
                    const localPlayer = mp.players.local;
                    if (!localPlayer) return;
                    
                    const vehicle = mp.vehicles.toArray().find(v => 
                        v && mp.vehicles.exists(v) &&
                        v.getVariable('jobVehicle') && 
                        v.getVariable('owner') === localPlayer.remoteId
                    );
                    
                    if (vehicle && vehicle.handle) {
                        mp.console.logInfo(`[Zapravka] Найден рабочий автомобиль ID: ${vehicle.id}, садим игрока в него через 2 секунды`);
                        this.currentCar = vehicle;
                        
                        setTimeout(() => {
                            try {
                                if (!mp.players.local || !vehicle || !mp.vehicles.exists(vehicle)) return;
                                
                                mp.console.logInfo(`[Zapravka] Сажаем игрока в автомобиль с ID: ${vehicle.id}`);
                                this.inWorkVehicle = true;
                                mp.players.local.setIntoVehicle(vehicle.handle, -1);
                                
                                user.notify('Садитесь в автомобиль и отправляйтесь на заправки', 'info');
                                
                                this.hasFuel = false; 
                                mp.console.logInfo(`[Zapravka] Создаем точку заправки после аренды транспорта`);
                                this.createFuelPoint();
                            } catch (e) {
                                mp.console.logError(`[Zapravka] Ошибка при посадке игрока в автомобиль с задержкой: ${e.toString()}`);
                            }
                        }, 1000);
                    } else {
                        mp.console.logError(`[Zapravka] Не удалось найти созданный рабочий автомобиль`);
                        user.notify('Автомобиль создан. Найдите его на парковке', 'info');
                    }
                } catch (e) {
                    mp.console.logError(`[Zapravka] Ошибка при посадке игрока в автомобиль: ${e.toString()}`);
                }
            }, 1000);
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при обработке точки аренды: ${e.toString()}`);
        }
    }
    
    private removeRentPoint(): void {
        try {
            if (this.rentBlip && mp.blips.exists(this.rentBlip)) {
                this.rentBlip.destroy();
                this.rentBlip = null;
            }
            
            if (this.rentMarker && mp.markers.exists(this.rentMarker)) {
                this.rentMarker.destroy();
                this.rentMarker = null;
            }
            
            if (this.rentPoint) {
                this.rentPoint.destroy();
                this.rentPoint = null;
            }
            
            mp.console.logInfo('[Zapravka] Точка аренды удалена');
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при удалении точки аренды: ${e.toString()}`);
        }
    }
    
    protected stopJob(): void {
        try {
            mp.console.logInfo('[Zapravka] Остановка работы заправщика');
            
            if (this.currentJob && this.currentJob.id === "zapravka") {
                CustomEvent.triggerServer('zapravka:finishWork');
            }
            
            this.clearJob();
            this.createWorkPed();
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при остановке работы: ${e.toString()}`);
        }
    }
    
    private blockCarForOtherPlayers(): void {
        try {
            if (!this.currentCar || !mp.vehicles.exists(this.currentCar)) return;
            
            this.currentCar.setVariable('jobVehicle', true);
            this.currentCar.setVariable('owner', mp.players.local.remoteId);
            
        } catch (e) {
            mp.console.logError(`[Zapravka] Ошибка при блокировке автомобиля: ${e.toString()}`);
        }
    }
}