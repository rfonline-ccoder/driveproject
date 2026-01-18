import { CustomEvent } from "../custom.event";
import { npcDialog } from "../npc";
import { CHIP_COST, CHIP_MIN_BUY, CHIP_MIN_SELL, CHIP_SELL_COST } from "../../../shared/casino/main";
import { system } from "../system";

// Обработчик взаимодействия с продавцом фишек
CustomEvent.registerClient("casino:chip_seller:interact", (player) => {
    const user = player.user;
    if (!user) return;

    // Показываем приветствие и меню
    showChipSellerDialog(player);
});

// Функция покупки фишек
function buyChips(player: PlayerMp, count: number) {
    const user = player.user;
    if (!user) return;
    
    if (!count || count < CHIP_MIN_BUY) {
        return player.notify(user.LangString("casino.chip_seller.min_buy_error", CHIP_MIN_BUY), "error");
    }
    
    const sum = CHIP_COST * count;
    if (user.money < sum) {
        return player.notify(user.LangString("casino.chip_seller.not_enough_money"), "error");
    }
    
    user.removeMoney(sum, true, user.LangString("casino.chip_seller.buy_success", count, system.numberFormat(sum)));
    user.addChips(count, false, user.LangString("casino.chip_seller.buy_success", count, system.numberFormat(sum)));
    
    player.notify(user.LangString("casino.chip_seller.buy_success", count, system.numberFormat(sum)), "success");
    
    // Показываем диалог снова для продолжения торговли
    setTimeout(() => showChipSellerDialog(player), 1000);
}

// Функция продажи фишек
function sellChips(player: PlayerMp, count: number) {
    const user = player.user;
    if (!user) return;
    
    if (!count || count < CHIP_MIN_SELL) {
        return player.notify(user.LangString("casino.chip_seller.min_sell_error", CHIP_MIN_SELL), "error");
    }
    
    if (user.chips < count) {
        return player.notify(user.LangString("casino.chip_seller.not_enough_chips"), "error");
    }
    
    const sum = CHIP_SELL_COST * count;
    user.addMoney(sum, true, user.LangString("casino.chip_seller.sell_success", count, system.numberFormat(sum)));
    user.removeChips(count, false, user.LangString("casino.chip_seller.sell_success", count, system.numberFormat(sum)));
    
    player.notify(user.LangString("casino.chip_seller.sell_success", count, system.numberFormat(sum)), "success");
    
    // Показываем диалог снова для продолжения торговли
    setTimeout(() => showChipSellerDialog(player), 1000);
}

// Обработчик покупки фишек через продавца
CustomEvent.registerClient("casino:chip_seller:buy", (player, count: number) => {
    buyChips(player, count);
});

// Обработчик продажи фишек через продавца
CustomEvent.registerClient("casino:chip_seller:sell", (player, count: number) => {
    sellChips(player, count);
});

// Функция показа диалога с продавцом фишек
function showChipSellerDialog(player: PlayerMp) {
    const user = player.user;
    if (!user) return;

    const greeting = user.LangString("casino.chip_seller.greeting") + "\n\n" +
        user.LangString("casino.chip_seller.chip_price", CHIP_COST) + "\n" +
        user.LangString("casino.chip_seller.sell_price", CHIP_SELL_COST) + "\n" +
        user.LangString("casino.chip_seller.current_balance", system.numberFormat(user.chips));

    const options = [
        user.LangString("casino.chip_seller.buy_chips"),
        user.LangString("casino.chip_seller.sell_chips"),
        "Закрыть"
    ];

    npcDialog.openDialog(player, greeting, options, (index) => {
        switch (index) {
            case 0: // Купить фишки
                showBuyChipsDialog(player);
                break;
            case 1: // Продать фишки
                showSellChipsDialog(player);
                break;
            default: // Закрыть
                npcDialog.closeDialog(player);
                break;
        }
    }, user.LangString("casino.chip_seller.name"), "Продавец фишек");
}

// Диалог покупки фишек
function showBuyChipsDialog(player: PlayerMp) {
    const user = player.user;
    if (!user) return;

    const message = user.LangString("casino.chip_seller.buy_dialog") + "\n\n" +
        `Доступно денег: ${system.numberFormat(user.money)} ₽\n` +
        `Цена за фишку: ${CHIP_COST} ₽\n` +
        `Минимум для покупки: ${CHIP_MIN_BUY} фишек`;

    const amounts = [10, 50, 100, 500, 1000, 5000];
    const options = amounts
        .filter(amount => user.money >= amount * CHIP_COST)
        .map(amount => `${amount} фишек ($${system.numberFormat(amount * CHIP_COST)})`)
        .concat(["Назад"]);

    npcDialog.openDialog(player, message, options, (index) => {
        if (index >= amounts.length) {
            // Назад
            showChipSellerDialog(player);
            return;
        }

        const selectedAmount = amounts.filter(amount => user.money >= amount * CHIP_COST)[index];
        if (selectedAmount) {
            // Вызываем функцию покупки напрямую
            buyChips(player, selectedAmount);
        }
    }, user.LangString("casino.chip_seller.name"), "Покупка фишек");
}

// Диалог продажи фишек
function showSellChipsDialog(player: PlayerMp) {
    const user = player.user;
    if (!user) return;

    const message = user.LangString("casino.chip_seller.sell_dialog") + "\n\n" +
        `Доступно фишек: ${system.numberFormat(user.chips)}\n` +
        `Цена продажи: ${CHIP_SELL_COST} ₽ за фишку\n` +
        `Минимум для продажи: ${CHIP_MIN_SELL} фишек`;

    const amounts = [10, 50, 100, 500, 1000, Math.floor(user.chips)];
    const options = amounts
        .filter(amount => amount >= CHIP_MIN_SELL && user.chips >= amount)
        .map(amount => `${amount} фишек ($${system.numberFormat(amount * CHIP_SELL_COST)})`)
        .concat(["Назад"]);

    npcDialog.openDialog(player, message, options, (index) => {
        const validAmounts = amounts.filter(amount => amount >= CHIP_MIN_SELL && user.chips >= amount);
        
        if (index >= validAmounts.length) {
            // Назад
            showChipSellerDialog(player);
            return;
        }

        const selectedAmount = validAmounts[index];
        if (selectedAmount) {
            // Вызываем функцию продажи напрямую
            sellChips(player, selectedAmount);
        }
    }, user.LangString("casino.chip_seller.name"), "Продажа фишек");
} 