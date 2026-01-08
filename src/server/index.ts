import {warehouses} from "./modules/warehouse";
import {JobDress} from "./modules/job.dress";
import fs from 'fs';
import {initDatabaseConnection} from "./modules/typeorm"
import {loadVehicleConfigs, Vehicle} from './modules/vehicles'
import {inventory} from './modules/inventory'
import {business} from './modules/business'
import {houses} from './modules/houses';
import {dress} from './modules/customization';
import {system} from './modules/system';
import './modules/'
import {fractionChest} from "./modules/chest";
import {FractionGarage} from "./modules/fraction.garages";
import {fractionChestOrder} from "./modules/chest.order";
import {MoneyChestClass} from "./modules/money.chest";
import {race} from "./modules/race";
import {duels} from "./modules/duels";
import {fetchIp} from "./modules/web";
import {loadAdsDB} from "./modules/main";
import {loadGangZone} from "./modules/gangwar";
import {Family} from './modules/families/family';
import {loadAllVotes} from "./modules/vote";
import {Logs} from "./modules/logs";
import {loadTop3Drifters} from "./modules/drift";
import {marketItemsDb} from "./modules/market/marketItemsDb";
import {promocodes1x} from "./modules/onetimePromocodes";
import { initLogsDatabaseConnection } from './modules/typeorm/logs'
import {loadConfig} from "./modules/businesses/lsc";
import "./modules/musicPlayer";
import {initPhoneEvents} from "./modules/phone";
import "./modules/console-test";
import chalk from 'chalk';
import { langString, DEFAULT_SELECTED_LANG } from '../shared/lang/index';
// Импортируем обработчик квеста Джеффри
import "./modules/jeffrey_quest_handler";
import { DiverSystem } from './modules/diver';
import { AdminObjectsManager } from './modules/adminObject';
import { CustomEvent } from './modules/custom.event';

const lang = DEFAULT_SELECTED_LANG;

process.env.TZ = 'Europe/Berlin'
process.env.TZ = 'Europe/Berlin'
mp.events.delayInitialization = true;

// ASCII-арт RAGEMP
const logo = `
8888888888P 888     888 8888888888 8888888b.   d888          8888888888      8888888b.  8888888888 888     888 
      d88P  888     888 888        888   Y88b d8888                d88P      888  "Y88b 888        888     888 
     d88P   888     888 888        888    888   888               d88P       888    888 888        888     888 
    d88P    Y88b   d88P 8888888    888   d88P   888   .d88b.     d88P        888    888 8888888    Y88b   d88P 
   d88P      Y88b d88P  888        8888888P"    888  d88""88b 88888888       888    888 888         Y88b d88P  
  d88P        Y88o88P   888        888 T88b     888  888  888  d88P          888    888 888          Y88o88P   
 d88P          Y888P    888        888  T88b    888  Y88..88P d88P           888  .d88P 888           Y888P    
d8888888888     Y8P     8888888888 888   T88b 8888888 "Y88P" d88P            8888888P"  8888888888     Y8P     
                                                                                                               
                                                                                                                                                                                                                   
`;


console.log(chalk.hex('#FFD700').bold(logo));
console.log(chalk.hex('#FFD700').bold(langString(lang, 'server.console.1')));
console.log(chalk.hex('#FFD700').bold(langString(lang, 'server.console.2')));
console.log(chalk.hex('#FFD700').bold('        https://arsgame.pro/  |  ' + langString(lang, 'server.console.3') + ' 🚀 ONYX RAGEMP SERVER 2025 🚀'));
system.debug.neon(langString(lang, 'server.console.4'));
system.debug.electric(langString(lang, 'server.console.5'));
system.debug.plasma(langString(lang, 'server.console.6'));
system.debug.quantum(langString(lang, 'server.console.7'));

system.debug.success(langString(lang, 'server.console.8'))

const init = async () => {
    await initLogsDatabaseConnection();
    await initDatabaseConnection();
    
    await houses.load();
    if (fs.existsSync('./client_packages/dress.json.js')){
        system.debug.debug(`🗑️ Конфигурация одежды существует, удаляем её`);
        fs.unlinkSync('./client_packages/dress.json.js');
    } else {
        system.debug.debug(`ℹ️ Конфигурации одежды отсутствуют`);
    }
    await loadConfig()
    await dress.load();
    await business.load();
    await fetchIp()
    system.debug.success('✅ Загружены основные модули, необходимые перед инициализацией');
    system.debug.neon(langString(lang, 'server.console.11'));
    if(!mp.config.announce) mp.events.delayInitialization = false;
    await inventory.load();
    await loadVehicleConfigs()
    await Vehicle.spawnPlayersVehicles();
    await FractionGarage.loadAll()
    await MoneyChestClass.loadAll()
    await race.loadAll()
    await duels.loadAll()
    await JobDress.loadAll()
    await loadAdsDB()
    await Family.load();
    await fractionChest.loadAll()
    await fractionChestOrder.loadAll()
    await loadAllVotes()
    await warehouses.loadAll()
    await Logs.loadAll()
    await loadTop3Drifters()
    await marketItemsDb.init();
    await promocodes1x.load();
    await AdminObjectsManager.loadAllObjects()
    initPhoneEvents();
    loadGangZone()
    system.debug.success(langString(lang, 'server.console.12'));
    system.debug.electric(langString(lang, 'server.console.13'));
    system.debug.quantum(langString(lang, 'server.console.14'));
    system.debug.rainbow(langString(lang, 'server.console.15'));
    system.debug.gradientHeader(langString(lang, 'server.console.16'));
    if (mp.config.announce) mp.events.delayInitialization = false;
}

init().catch(err => {
    system.debug.plasma(langString(lang, 'server.console.17'));
    system.debug.error(langString(lang, 'server.console.18'));
    system.debug.error(err);
    system.debug.gradientHeader(langString(lang, 'server.console.19'));
});

process.on('uncaughtException', (err) => {
    system.debug.plasma(langString(lang, 'server.console.20'));
    system.debug.error('Uncaught Exception:', err);
    system.debug.security(langString(lang, 'server.console.21'));
});

process.on('unhandledRejection', (reason, promise) => {
    system.debug.plasma(langString(lang, 'server.console.22'));
    system.debug.error('Unhandled Rejection:', reason);
    system.debug.security(langString(lang, 'server.console.23'));
});

CustomEvent.registerClient('job:master:createSolarPanel', (player: PlayerMp, position: Vector3Mp, heading: number) => {
    if (!player.user) return;
    
    //console.log(`[Master] Начинаем создание солнечной панели для игрока ${player.name} (${player.id})`);
    
    const existingSolarPanelId = player.getVariable('masterSolarPanel');
   // console.log(`[Master] Текущее значение переменной masterSolarPanel: ${existingSolarPanelId}`);
    
    if (existingSolarPanelId !== undefined && existingSolarPanelId !== null) {
        try {
            const existingSolarPanel = mp.objects.at(existingSolarPanelId);
            if (existingSolarPanel && mp.objects.exists(existingSolarPanel)) {
                existingSolarPanel.destroy();
                //console.log(`[Master] Удалена существующая солнечная панель ID ${existingSolarPanelId} для игрока ${player.name} (${player.id})`);
            } else {
                //console.log(`[Master] Объект с ID ${existingSolarPanelId} не существует или уже был удален`);
            }
        } catch (e) {
           // console.log(`[Master] Ошибка при удалении существующей панели: ${e.toString()}`);
        }
              
        player.setVariable('masterSolarPanel', null);
        //console.log(`[Master] Сброшена переменная masterSolarPanel для игрока ${player.name} (${player.id})`);
    }
    
    setTimeout(() => {
        try {
            const solarPanel = mp.objects.new(
                mp.joaat('mk_work_solarpanel_crush'), //сломанная панель
                position,
                {
                    rotation: new mp.Vector3(0, 0, heading),
                    dimension: player.dimension
                }
            );
                        
            player.setVariable('masterSolarPanel', solarPanel.id);
            //console.log(`[Master] Создана новая солнечная панель ID ${solarPanel.id} для игрока ${player.name} (${player.id}) на позиции: ${position.x}, ${position.y}, ${position.z}`);
        } catch (e) {
            //console.log(`[Master] Ошибка при создании новой панели: ${e.toString()}`);
        }
    }, 200); 
});

CustomEvent.registerClient('job:master:deleteSolarPanel', (player: PlayerMp) => {
    if (!player.user) return;
    
    const solarPanelId = player.getVariable('masterSolarPanel');
    if (solarPanelId !== undefined && solarPanelId !== null) {
        const solarPanel = mp.objects.at(solarPanelId);
        if (solarPanel && mp.objects.exists(solarPanel)) {
            solarPanel.destroy();
           // console.log(`[Master] Удалена солнечная панель для игрока ${player.name} (${player.id})`);
        }
        player.setVariable('masterSolarPanel', null);
       // console.log(`[Master] Сброшена переменная masterSolarPanel для игрока ${player.name} (${player.id})`);
    } else {
       // console.log(`[Master] Попытка удалить солнечную панель, но панель не найдена для игрока ${player.name} (${player.id})`);
    }
});

CustomEvent.registerClient('job:master:replaceSolarPanel', (player: PlayerMp) => {
    if (!player.user) return;
     
    const solarPanelId = player.getVariable('masterSolarPanel');
    
    if (solarPanelId !== undefined && solarPanelId !== null) {
        try {
            const oldPanel = mp.objects.at(solarPanelId);
            if (oldPanel && mp.objects.exists(oldPanel)) {
                const pos = oldPanel.position;
                const rot = oldPanel.rotation;
                const dimension = oldPanel.dimension;              
                oldPanel.destroy();
                
                player.setVariable('masterSolarPanel', null);
                
                setTimeout(() => {
                    try {
                        const newPanel = mp.objects.new(
                            mp.joaat('prop_solarpanel_02'), //отремонтированная панель
                            new mp.Vector3(pos.x, pos.y, pos.z),
                            {
                                rotation: new mp.Vector3(rot.x, rot.y, rot.z),
                                dimension: dimension
                            }
                        );
                        
                        player.setVariable('masterSolarPanel', newPanel.id);
                        //console.log(`[Master] Создана отремонтированная панель ID ${newPanel.id} на месте сломанной`);
                    } catch (e) {
                        //console.log(`[Master] Ошибка при создании отремонтированной панели: ${e.toString()}`);
                    }
                }, 200); 
            } else {
                //console.log(`[Master] Сломанная панель с ID ${solarPanelId} не найдена или уже удалена`);
            }
        } catch (e) {
            //console.log(`[Master] Ошибка при замене панели: ${e.toString()}`);
        }
    } else {
        //console.log(`[Master] Не найдена сломанная панель для замены у игрока ${player.name} (${player.id})`);
    }
});

CustomEvent.registerClient('job:master:repairAnimation', (player: PlayerMp) => {
    if (!player.user) return;
    
    player.playAnimation('amb@medic@standing@tendtodead@idle_a', 'idle_a', 1, 33);
   // console.log(`[Master] Игрок ${player.name} (${player.id}) выполняет анимацию ремонта`);
});

CustomEvent.registerClient('job:master:completePanelRepair', (player: PlayerMp) => {
    if (!player.user) return;
    
    const payment = Math.floor(Math.random() * (3000 - 1000) + 1000);
    player.user.addMoney(payment, true, 'Оплата за ремонт солнечной панели');
    player.user.giveExp(15);
    player.notify(`Вы успешно отремонтировали солнечную панель и заработали ${payment} ₽`, 'success');
    
    player.stopAnimation();
   // console.log(`[Master] Игрок ${player.name} (${player.id}) завершил ремонт панели и получил ${payment}$`);
});

CustomEvent.registerClient('job:master:stopAnimation', (player: PlayerMp) => {
    if (!player.user) return;
    
    player.stopAnimation();
    //console.log(`[Master] Игрок ${player.name} (${player.id}) остановил анимацию ремонта`);
});

mp.events.add('job:master:replaceSolarPanel', (player) => {
    try {
        
        player.call('job:master:replaceSolarPanel');
        //console.log(`[JOB:MASTER] Игрок ${player.name} заменил солнечную панель`);
    } catch (e) {
        //console.log(`[ERROR] job:master:replaceSolarPanel: ${e.toString()}`);
    }
});


mp.events.add('job:master:repairAnimation', (player) => {
    try {
        
        player.playAnimation('amb@medic@standing@tendtodead@idle_a', 'idle_a', 1, 33);
        //console.log(`[JOB:MASTER] Игрок ${player.name} запустил анимацию ремонта`);
    } catch (e) {
        //console.log(`[ERROR] job:master:repairAnimation: ${e.toString()}`);
    }
});


mp.events.add('job:master:stopAnimation', (player) => {
    try {
        player.stopAnimation();
        //console.log(`[JOB:MASTER] Игрок ${player.name} остановил анимацию ремонта`);
    } catch (e) {
        //console.log(`[ERROR] job:master:stopAnimation: ${e.toString()}`);
    }
});