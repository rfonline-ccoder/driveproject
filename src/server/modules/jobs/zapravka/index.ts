import { CustomEvent } from "../../custom.event";
import { system } from "../../system";
import { User } from "../../user";
import { LEAVE_JOB_PLAYER_EVENT } from "../../advancedQuests/impl/MultiStepQuest/leaveFromJobQuestStep";
import { JOB_TASK_MANAGER_EVENT } from "../../battlePass/tasks/jobTaskManager";
import { getX2Param } from "../../usermodule/static";

CustomEvent.registerClient('zapravka:drainComplete', (player: PlayerMp, kilometers: number) => {
    if (!player || !player.user) return;
    const user = player.user;
    
    if (user.job !== 'zapravka') {
        player.notify('Вы не работаете заправщиком!', 'error');
        return;
    }
    
    if (typeof kilometers !== 'number' || isNaN(kilometers) || kilometers < 0) {
        kilometers = 1; 
        system.debug.error(`Получено некорректное значение километража: ${kilometers} от игрока ${user.name} (${user.id})`);
    }
    
    const maxAllowedKilometers = 25; 
    if (kilometers > maxAllowedKilometers) {
        system.debug.warn(`Игрок ${user.name} (${user.id}) отправил подозрительно большое значение километража: ${kilometers}, ограничиваем до ${maxAllowedKilometers}`);
        kilometers = maxAllowedKilometers;
    }
    
    // Оплата: 100$ за километр
    const ratePerKm = 100;
    const payment = Math.floor(kilometers * ratePerKm);
    
    // Минимальная оплата 100$, чтобы игрок всегда что-то получал
    const basePayment = Math.max(payment, 100);
    
    const isX2Enabled = getX2Param('job');
    const finalPayment = isX2Enabled ? basePayment * 2 : basePayment;
    
    user.addMoney(finalPayment, true, `Работа заправщика: ${kilometers.toFixed(2)} км${isX2Enabled ? ' (X2)' : ''}`);
    
    mp.events.call(JOB_TASK_MANAGER_EVENT, player, 'zapravka', 'deliveries', 1);
    
    
    CustomEvent.triggerClient(player, 'zapravka:rewardConfirm', finalPayment);
    
   // system.debug.info(`Игрок ${user.name} (${user.id}) слил топливо, пройдено ${kilometers.toFixed(2)} км, получено $${finalPayment}`);
});

CustomEvent.registerClient('zapravka:finishWork', (player: PlayerMp) => {
    if (!player || !player.user) return;
    const user = player.user;
    
    user.setJobDress(null);
    
    mp.events.call(LEAVE_JOB_PLAYER_EVENT, player, 'zapravka');
    
    const zapravkaVehicles = mp.vehicles.toArray().filter(v => 
        v && mp.vehicles.exists(v) && 
        ((v.model === mp.joaat('brickade') && v.getVariable('owner') === player.id) ||
        (v.getVariable('jobVehicle') && v.getVariable('owner') === player.id))
    );
    
    if (zapravkaVehicles.length > 0) {
        system.debug.info(`Игрок ${user.name} (${user.id}) завершил работу заправщика, удаляем транспорт (${zapravkaVehicles.length} шт.)`);
        
        zapravkaVehicles.forEach(vehicle => {
            try {
                if (mp.vehicles.exists(vehicle)) {
                    vehicle.destroy();
                }
            } catch (e) {
                system.debug.error(`Ошибка при удалении транспорта заправщика: ${e.toString()}`);
            }
        });
    }
    
    player.notify('Работа заправщика завершена.', 'success');
});

mp.events.add('playerQuit', (player: PlayerMp) => {
    if (!player || !player.user) return;
    const user = player.user;
    
    if (user.job !== 'zapravka') return;
    
    const zapravkaVehicles = mp.vehicles.toArray().filter(v => 
        v && mp.vehicles.exists(v) && 
        ((v.model === mp.joaat('brickade') && v.getVariable('owner') === player.id) ||
        (v.getVariable('jobVehicle') && v.getVariable('owner') === player.id))
    );
    
    if (zapravkaVehicles.length > 0) {
        system.debug.info(`Игрок ${user.name} (${user.id}) вышел из игры, удаляем его транспорт заправщика (${zapravkaVehicles.length} шт.)`);
        
        zapravkaVehicles.forEach(vehicle => {
            try {
                if (mp.vehicles.exists(vehicle)) {
                    vehicle.destroy();
                }
            } catch (e) {
                system.debug.error(`Ошибка при удалении транспорта заправщика: ${e.toString()}`);
            }
        });
    }
}); 