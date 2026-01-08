import {getJobData, getLevelByExp, jobData, JobId, jobsList} from "../../shared/jobs";
import {system} from "./system";
import {colshapes} from "./checkpoints";
import {CustomEvent} from "./custom.event";
import {quests} from "./quest";
import {QUESTS_DATA} from "../../shared/quests";
import {MARKERS_SETTINGS} from "../../shared/markers.settings";
import {AchievementItemJob, getAchievConfigByType} from "../../shared/achievements";
import {JOB_MONEY_PER_HOUR_MULTIPLE, PAYDAY_MONEY_PER_HOUR_MULTIPLE} from "../../shared/economy";
import {getX2Param} from "./usermodule/static";
import {getVipConfig} from "../../shared/vip";
import {JOB_TASK_MANAGER_EVENT} from "./battlePass/tasks/jobTaskManager";
import {Vehicle} from "./vehicles";
import {menu} from "./menu";


CustomEvent.registerClient('job:success', (player, key: string) => {
    const user = player.user;
    if (!user) return;
    if (!key) return;
    if (!user.job) return;
    if (typeof user.jobtask !== "number") return;
    if (user.jobkey !== key) return;
    const job = getJobData(user.job);
    if(!job) return;
    const task = job.tasks[user.jobtask];
    if(!task) return;

    const level = getLevelByExp(user.getJobExp(user.job));
    if(task.level && level < task.level){
        system.debug.error(`${user.id} ${user.name} try run task without level`);
        player.notify("Вы не можете выполнять задания такого уровня", "error");
        return;
    }
    const mon = task.money;
    user.quests.map(quest => {
        if (quest[2]) return;
        const qcfg = quests.getQuest(quest[0]);
        if (!qcfg) return;
        qcfg.tasks.map((task, taskindex) => {
            if(task.type === "jobFarm" && (!task.job || task.job === job.id)){
                user.addQuestTaskVal(quest[0], taskindex, mon)
            }
        })
    })
    let sum = getX2Param('job') ? task.money * 2 : task.money
    const tm = user.getDaylyOnline
    if(tm && JOB_MONEY_PER_HOUR_MULTIPLE[tm]) sum = sum * JOB_MONEY_PER_HOUR_MULTIPLE[tm]

    const vipPaymentMultiplier = getVipConfig(user.vip)?.jobPaymentMultiplier ?? 1;
    sum *= vipPaymentMultiplier;

    user.addMoney(sum, true, 'Выполнение задания ' + task.name + ' работы ' + job.name);
    if (job.id === 'builder' as JobId) mp.events.call(JOB_TASK_MANAGER_EVENT, player, 'builder');
    if (job.id === 'cleaning' as JobId) mp.events.call(JOB_TASK_MANAGER_EVENT, player, 'cleaning');
    if (job.id === 'garden' as JobId) mp.events.call(JOB_TASK_MANAGER_EVENT, player, 'garden');

    let exp = task.exp || 1;
    if (getX2Param('job')) exp *= 2;
    user.achiev.achievTickJob('jobexp', job.id, exp)
    user.achiev.achievTickJob('jobmoney', job.id, sum)
    user.addJobExp(job.id, exp)
})

CustomEvent.registerClient('job:spawnVehicle', (player, vehicleModel: string, spawnPoint?: {x: number, y: number, z: number, h: number}) => {
    const user = player.user;
    if (!user) return;
    if (!user.job) return;
    
    
    const existingJobVehicle = mp.vehicles.toArray().find(v => 
        v.getVariable('jobVehicle') && 
        v.getVariable('owner') === player.id && 
        v.modelname === vehicleModel
    );
    
    
    if (existingJobVehicle) {
        const pos = spawnPoint || player.position;
        existingJobVehicle.position = new mp.Vector3(pos.x, pos.y, pos.z);
        if (spawnPoint) {
            existingJobVehicle.rotation = new mp.Vector3(0, 0, spawnPoint.h);
        }
        return;
    }
    
    
    const pos = spawnPoint || player.position;
    const vehicle = mp.vehicles.new(mp.joaat(vehicleModel), new mp.Vector3(pos.x, pos.y, pos.z), {
        numberPlate: vehicleModel === 'airtug' ? "CLEANER" : 
                      (vehicleModel === 'towtruck2' ? "UTILIZATOR" : 
                      (vehicleModel === 'brickadeta' ? "ZAPRAVKA" : "MASTER")),//заправка
        color: vehicleModel === 'airtug' ? [[255, 255, 255], [255, 255, 255]] : 
               (vehicleModel === 'brickadeta' ? [[255, 255, 255], [255, 255, 255]] : [[255, 0, 0], [255, 0, 0]]),
        locked: false,
        engine: true
    });
    
    if (spawnPoint) {
        vehicle.rotation = new mp.Vector3(0, 0, spawnPoint.h);
    }
    
    
    vehicle.setVariable('jobVehicle', true);
    vehicle.setVariable('owner', player.id);
    vehicle.setVariable('anyoneHasAccess', true);
    vehicle.setVariable('noLock', true);
    vehicle.setVariable('modelname', vehicleModel);
    vehicle.setVariable('engine', true);
    vehicle.setVariable('fuel', 100);
    vehicle.setVariable('fuel_max', 100);
    vehicle.modelname = vehicleModel;
    vehicle.engine = true;
    vehicle.locked = false;
    
    // Для работы заправщика добавляем дополнительную информацию
    if (vehicleModel === 'brickadeta' && user.job === 'zapravka') {
        system.debug.info(`Создан специальный транспорт brickadeta для заправщика ${user.name} (${user.id})`);
    }
});

CustomEvent.registerCef('job:task:stop', (player) => {
    const user = player.user;
    if(!user) return;
    
    
    const jobVehicle = mp.vehicles.toArray().find(v => 
        v.getVariable('jobVehicle') && 
        v.getVariable('owner') === player.id
    );
    
    if (jobVehicle && mp.vehicles.exists(jobVehicle)) {
        
        if (player.vehicle === jobVehicle) {
            player.removeFromVehicle();
        }
        
        jobVehicle.destroy();
    }
    
    user.jobkey = null;
    user.jobtask = null;
    user.setJobDress(null);
    CustomEvent.triggerClient(player, 'job:stop')
})

CustomEvent.registerCef('job:task', (player, jobid: JobId, taskid: number) => {
    const user = player.user;
    if(!user) return;
    const item = getJobData(jobid);
    if(!item) return;
    const task = item.tasks[taskid];
    if(!task) return;
    const level = getLevelByExp(user.getJobExp(item.id))
    
    if (item.dressFemale || item.dressMale) {
        if (user.is_male && item.dressMale) {
            user.setJobDress(item.dressMale);
        } else if (user.feemale && item.dressFemale) {
            user.setJobDress(item.dressFemale);
        }
    }
    
    if (task.level && level < task.level) return player.notify(`Внимание!!! Для данного задания требуется уровень ${task.level}. Наберитесь опыта на заданиях попроще`, "error", 'CHAR_MP_BIKER_BOSS');
    player.notify(`Вы успешно взяли задание, в вашем навигаторе отмечена точка назначения`, "success", 'CHAR_MP_BIKER_BOSS');
    user.jobkey = system.randomStr(5)
    user.jobtask = taskid
    CustomEvent.triggerClient(player, 'job:start', item.id, taskid, user.jobkey)
})

CustomEvent.registerCef('job:join', (player, job: JobId) => {
    const user = player.user;
    if (!user) return;
    const item = jobsList.find(q => q.id === job);
    if (!item) return;

    if (user.job || user.jobkey || user.jobtask) {
        if(job === user.job) return player.notify('Вы уже устроены на эту работу', 'error');

        player.notify('Вы уже работаете на другой работе', 'error');
        return;
    }
    
    // Дополнительная проверка для работ с транспортными средствами
    const restrictedJobs = ['pizza', 'utilizator', 'master', 'cleaner', 'busman', 'builder', 'cleaning', 'garden', 'gruz', 'hammer', 'lawnmower', 'waterpot', 'electrician', 'touristbus'];
    
    const jobVehicle = mp.vehicles.toArray().find(v => 
        v && mp.vehicles.exists(v) &&
        v.getVariable('jobVehicle') && 
        v.getVariable('owner') === player.id
    );
    
    if (jobVehicle && restrictedJobs.includes(job)) {
        return player.notify('Вы не можете устроиться на эту работу, пока у вас есть рабочий транспорт', 'error');
    }

    if (item.dressFemale || item.dressMale) {
        if (user.is_male && item.dressMale) {
           
        } else if (user.feemale && item.dressFemale) {
            
        }
    }
    
    player.user.job = job;
    player.notify(`Вы успешно устроились на работу. В зависимости от вашего опыта вы можете выполнять различные задания`, 'error', 'CHAR_MP_BIKER_BOSS', 15000);
})

CustomEvent.registerCef('job:leave', (player, job: JobId) => {
    const user = player.user;
    if(!user) return;
    user.job = null;
    user.jobkey = null;
    user.jobtask = null;
    user.setJobDress(null);
    player.notify(`Вы успешно уволились`, 'error', 'CHAR_MP_BIKER_BOSS');
    CustomEvent.triggerClient(player, 'job:stop')
})

CustomEvent.registerClient('job:bonus', (player, amount: number) => {
    const user = player.user;
    if (!user) return;
    if (!user.job || user.job !== 'pizza' as JobId) return;
    
    const bonus = getX2Param('job') ? amount * 2 : amount;
    
    user.addMoney(bonus, true, 'Бонус за быструю доставку курицы');
    
    player.notify(`Вы получили бонус ${bonus}$ за быструю доставку!${getX2Param('job') ? ' (X2)' : ''}`, 'success');
});

CustomEvent.registerClient('job:master:setVin', (player, vehicleId) => {
    if (!player || !player.user) return;
    const user = player.user;
    
    
    if (!user.job || user.job !== 'master') return;
    
    const vehicle = mp.vehicles.at(vehicleId);
    if (vehicle && mp.vehicles.exists(vehicle) && 
        vehicle.getVariable('jobVehicle') && 
        vehicle.getVariable('owner') === player.id) {
        
        vehicle.numberPlate = "MASTER";
             
        CustomEvent.triggerClient(player, 'job:master:vinSet', vehicleId);
    }
});

// Регистрация транспорта мастера для кнопки G
CustomEvent.registerClient('job:master:registerVehicleForKey', (player, vehicleId) => {
    if (!player || !player.user) return;
    const user = player.user;
    
    if (!user.job || user.job !== 'master') return;
    
    const vehicle = mp.vehicles.at(vehicleId);
    if (vehicle && mp.vehicles.exists(vehicle) && 
        vehicle.getVariable('jobVehicle') && 
        vehicle.getVariable('owner') === player.id) {
        
        system.debug.info(`Игрок ${user.name} (${user.id}) зарегистрировал рабочий транспорт мастера с ID ${vehicleId} для кнопки G`);
    }
});

// Обработчик для создания нового заказа по кнопке G
CustomEvent.registerClient('job:master:createNewOrder', (player) => {
    if (!player || !player.user) return;
    const user = player.user;
    
    if (!user.job || user.job !== 'master') {
        player.notify('Вы не работаете мастером', 'error');
        return;
    }
    
    // Проверка наличия транспорта
    const jobVehicle = mp.vehicles.toArray().find(v => 
        v && mp.vehicles.exists(v) &&
        v.getVariable('jobVehicle') && 
        v.getVariable('owner') === player.id
    );
    
    if (!jobVehicle) {
        player.notify('У вас нет рабочего транспорта', 'error');
        return;
    }
    
    // Проверка, находится ли игрок в транспорте
    if (!player.vehicle || player.vehicle.id !== jobVehicle.id) {
        player.notify('Вы должны находиться в рабочем транспорте', 'error');
        return;
    }
    
    // Проверка, что игрок на месте водителя
    if (player.seat !== 0) {
        player.notify('Вы должны находиться на месте водителя', 'error');
        return;
    }
    
    // Отправляем клиенту событие для создания нового заказа
    player.notify('Новый заказ на ремонт солнечной панели принят', 'success');
    CustomEvent.triggerClient(player, 'job:master:createNewOrder');
    
    system.debug.info(`Игрок ${user.name} (${user.id}) взял новый заказ мастера по кнопке G`);
});

// Обработчик для открытия меню заказов мастера
CustomEvent.registerClient('job:master:openOrderMenu', (player) => {
    if (!player || !player.user) return;
    const user = player.user;
    
    if (!user.job || user.job !== 'master') {
        player.notify('Вы не работаете мастером', 'error');
        return;
    }
    
    // Проверка наличия транспорта
    const jobVehicle = mp.vehicles.toArray().find(v => 
        v && mp.vehicles.exists(v) &&
        v.getVariable('jobVehicle') && 
        v.getVariable('owner') === player.id
    );
    
    if (!jobVehicle) {
        player.notify('У вас нет рабочего транспорта', 'error');
        return;
    }
    
    // Проверка, находится ли игрок в транспорте
    if (!player.vehicle || player.vehicle.id !== jobVehicle.id) {
        player.notify('Вы должны находиться в рабочем транспорте', 'error');
        return;
    }
    
    // Проверка, что игрок на месте водителя
    if (player.seat !== 0) {
        player.notify('Вы должны находиться на месте водителя', 'error');
        return;
    }
    
    // Создаем меню заказов
    const m = menu.new(player, 'Служба мастера', 'Список заказов');
    
    // Проверка наличия активного заказа через клиентский запрос
    CustomEvent.triggerClient(player, 'job:master:checkActiveOrder', (hasActiveOrder: boolean) => {
        if (hasActiveOrder) {
            m.newItem({
                name: `~r~У вас уже есть активный заказ`,
                desc: 'Выполните текущий заказ, прежде чем брать новый',
                more: ``
            });
        } else {
            m.newItem({
                name: `~b~Взять новый заказ на ремонт`,
                desc: 'Система сгенерирует заказ на ремонт солнечной панели',
                more: ``,
                onpress: () => {
                    m.close();
                    // Отправляем клиенту событие для создания нового заказа
                    player.notify('Новый заказ на ремонт солнечной панели принят', 'success');
                    CustomEvent.triggerClient(player, 'job:master:createNewOrder');
                    system.debug.info(`Игрок ${user.name} (${user.id}) взял новый заказ мастера через меню`);
                }
            });
        }
    });
    
    m.open();
});

CustomEvent.registerClient('utilizator:chatMessage', (player, model: string, color: string, plate: string) => {
    if (!player || !player.user) return;
    const user = player.user;
    //if (!user.job || user.job !== 'utilizator') return;
    // Отправляем сообщение в чат
    player.outputChatBox(
        `!{25B000} Вам нужно утилизировать: ${model}. Цвет машины: ${color}. Номерной знак: ${plate}. Координаты на карте`
    );
});

CustomEvent.registerClient('job:forceStop', (player) => {
    if (!player || !player.user) return;
    const user = player.user;
    
    if (!user.job && !user.jobkey && !user.jobtask) return;
    
    system.debug.info(`Игрок ${user.name} (${user.id}) вызвал принудительное завершение работы через job:forceStop`);
    
    const jobVehicle = mp.vehicles.toArray().find(v => 
        v && mp.vehicles.exists(v) &&
        v.getVariable('jobVehicle') && 
        v.getVariable('owner') === player.id
    );
    
    const touristBusVehicle = mp.vehicles.toArray().find(v => 
        v && mp.vehicles.exists(v) && 
        v.model === mp.joaat('tourbus') && 
        v.getVariable('owner') === player.id
    );
    
    if (jobVehicle && mp.vehicles.exists(jobVehicle) && player.vehicle === jobVehicle) {
        player.removeFromVehicle();
    }
    
    if (jobVehicle && mp.vehicles.exists(jobVehicle)) {
        jobVehicle.destroy();
    }
    
    if (touristBusVehicle && mp.vehicles.exists(touristBusVehicle) && player.vehicle === touristBusVehicle) {
        player.removeFromVehicle();
    }
    
    if (touristBusVehicle && mp.vehicles.exists(touristBusVehicle)) {
        touristBusVehicle.destroy();
    }
    
    const jobInfo = `Предыдущая работа: ${user.job || "не задана"}, Ключ: ${user.jobkey || "не задан"}, Задание: ${user.jobtask || "не задано"}`;
    user.job = null;
    user.jobkey = null;
    user.jobtask = null;
    user.setJobDress(null);
    
    CustomEvent.triggerClient(player, 'job:stop');
    
    try {
        CustomEvent.triggerClient(player, 'utilizator:finishWork');
        CustomEvent.triggerClient(player, 'busman:finishWork');
        CustomEvent.triggerClient(player, 'touristbus:finishWork');
        CustomEvent.triggerClient(player, 'master:finishWork');
    } catch (e) {
        system.debug.error(`Ошибка при вызове финальных событий работы: ${e.toString()}`);
    }
    
    // Уведомляем игрока
    player.notify('Ваша работа была принудительно завершена из-за отсутствия в рабочем транспорте более 1 минуты', 'info');
    
    // Логируем действие с полной информацией
    system.debug.info(`Работа игрока ${user.name} (${user.id}) принудительно завершена через job:forceStop. ${jobInfo}`);
});

// Регистрируем команду /jobquit для быстрого завершения работы
mp.events.addCommand('jobquit', (player) => {
    if (!player || !player.user) return;
    const user = player.user;
    
    
    if (!user.job && !user.jobkey && !user.jobtask) {
        player.notify('Вы не работаете ни на одной работе', 'error');
        return;
    }
    
    
    const jobInfo = `Предыдущая работа: ${user.job || "не задана"}, Ключ: ${user.jobkey || "не задан"}, Задание: ${user.jobtask || "не задано"}`;
    
   
    const jobVehicle = mp.vehicles.toArray().find(v => 
        v && mp.vehicles.exists(v) &&
        v.getVariable('jobVehicle') && 
        v.getVariable('owner') === player.id
    );
    
    
    if (jobVehicle && mp.vehicles.exists(jobVehicle) && player.vehicle === jobVehicle) {
        player.removeFromVehicle();
    }
    
    
    if (jobVehicle && mp.vehicles.exists(jobVehicle)) {
        jobVehicle.destroy();
    }
    
    
    user.job = null;
    user.jobkey = null;
    user.jobtask = null;
    user.setJobDress(null);
    
    
    CustomEvent.triggerClient(player, 'job:stop');
    
    
    try {
        CustomEvent.triggerClient(player, 'utilizator:finishWork');
        CustomEvent.triggerClient(player, 'busman:finishWork');
        CustomEvent.triggerClient(player, 'master:finishWork');
    } catch (e) {
        system.debug.error(`Ошибка при вызове финальных событий работы: ${e.toString()}`);
    }
    
    
    player.notify('Вы успешно завершили работу', 'success');
    
    
    system.debug.info(`Игрок ${user.name} (${user.id}) использовал команду /jobquit. ${jobInfo}`);
});

jobsList.map(item => {
    const pos = new mp.Vector3(item.pos.x, item.pos.y, item.pos.z)
    colshapes.new(pos, item.name, player => {
        reloadJobCef(player, item);
    }, {
        radius: MARKERS_SETTINGS.JOBS.r,
        color: MARKERS_SETTINGS.JOBS.color
    })
})


const reloadJobCef = (player: PlayerMp, item: jobData) => {
    const user = player.user;
    if(!user) return;
    if (item.quest && user.job !== item.id){
        const qwcfg = QUESTS_DATA.find(q => q.id)
        const qw = user.quests.find(q => q[0] === item.quest.id);
        if (!qw) return player.notify(`У вас отсутствует квест ${qwcfg.name}`, "error", 'CHAR_MP_BIKER_BOSS');
        if(item.quest.completed != 2){
            if (item.quest.completed === 0 && qw[2]) return player.notify(`Для данной работы квест ${qwcfg.name} должен быть не завершённым`, "error", 'CHAR_MP_BIKER_BOSS');
            if (item.quest.completed === 1 && !qw[2]) return player.notify(`Для данной работы квест ${qwcfg.name} должен быть завершённым`, "error", 'CHAR_MP_BIKER_BOSS');
        }
    }
    CustomEvent.triggerClient(player, 'job:data', item.id, user.job, user.job === item.id ? user.jobtask : null, user.getJobExp(item.id), false, false)
}

mp.events.add('playerQuit', player => {
    const user = player.user;
    if (!user) return;
    const vehicles = Vehicle.getPlayerVehicles(user.id)
    
    vehicles.forEach((veh: any) => {
        veh.vehicle.getOccupants().map((occupant: PlayerMp) => {
            if (mp.players.exists(occupant)) occupant.user.leaveVehicle()
        })
        Vehicle.respawn(veh.vehicle)
    })
    
    const jobVehicles = mp.vehicles.toArray().filter(v => 
        v && mp.vehicles.exists(v) && 
        v.getVariable('jobVehicle') && 
        v.getVariable('owner') === player.id
    );
    
    if (jobVehicles.length > 0) {
        system.debug.info(`Игрок ${user.name} (${user.id}) вышел из игры, удаляем его рабочие транспортные средства (${jobVehicles.length} шт.)`);
        jobVehicles.forEach(vehicle => {
            if (mp.vehicles.exists(vehicle)) {
                try {
                    vehicle.destroy();
                } catch (e) {
                    system.debug.error(`Ошибка при удалении рабочего транспорта: ${e.toString()}`);
                }
            }
        });
    }
    
    const touristBusVehicles = mp.vehicles.toArray().filter(v => 
        v && mp.vehicles.exists(v) && 
        v.model === mp.joaat('tourbus') && 
        v.getVariable('owner') === player.id
    );
    
    if (touristBusVehicles.length > 0) {
        system.debug.info(`Игрок ${user.name} (${user.id}) вышел из игры, удаляем его туристические автобусы (${touristBusVehicles.length} шт.)`);
        touristBusVehicles.forEach(vehicle => {
            if (mp.vehicles.exists(vehicle)) {
                try {
                    vehicle.destroy();
                } catch (e) {
                    system.debug.error(`Ошибка при удалении туристического автобуса: ${e.toString()}`);
                }
            }
        });
    }
});

/*CustomEvent.registerClient('checkX2JobStatus', (player) => {
    if (!player || !player.user) return;
    
    const isX2Enabled = getX2Param('job');
    if (isX2Enabled) {
        player.notify('Сейчас действует множитель X2 для всех работ, включая доставку!', 'success');
    }
});*/