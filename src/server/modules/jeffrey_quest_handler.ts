import { CustomEvent } from "./custom.event";
import { langStringDefault } from "../../shared/lang";

// Регистрируем обработчик диалоговых выборов для квеста Джеффри
CustomEvent.register("bot:dialog:answer", (player: PlayerMp, index: number) => {
    const user = player.user;
    if (!user) return;

    // Проверяем, есть ли у игрока активный квест Джеффри (ID 500)
    const jeffreyQuest = user.haveQuest(500);
    if (!jeffreyQuest) return;

    // Проверяем, не завершен ли уже квест
    if (jeffreyQuest[2]) return;

    // Обрабатываем разные варианты диалога
    switch (index) {
        case 0: // "Расскажи мне о городе"
            // Отмечаем вторую задачу (индекс 1) как выполненную
            if (!user.getQuestTaskComplete(500, 1)) {
                user.setQuestTaskComplete(500, 1);
                player.notify(langStringDefault("jeffrey.city_learned"), "success");
            }
            break;
        case 1: // "Как заработать деньги?"
            // Отмечаем третью задачу (индекс 2) как выполненную
            if (!user.getQuestTaskComplete(500, 2)) {
                user.setQuestTaskComplete(500, 2);
                player.notify(langStringDefault("jeffrey.jobs_learned"), "success");
            }
            break;
    }
});

// Экспортируем модуль для гарантии его загрузки
export const jeffrey_quest_handler = true; 