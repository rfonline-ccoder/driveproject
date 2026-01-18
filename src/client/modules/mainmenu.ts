// Lang file ready
import {CustomEvent} from "./custom.event";
import {gui} from "./gui";
import {survival} from "./survival";
import {user} from "./user";
import {currentHotkeys} from "./hotkeys";
import {fractionCfg} from "./fractions";

// Старое событие отключено - используем Vue приложение
// CustomEvent.registerServer("mainmenu:data", ...) - отключено

mp.events.add("menu:setItemsOnPage", (menuItems: number) => {
    mp.storage.data.menuItems = menuItems;
})

mp.events.add("voiceUser:set", (id: number, val: number) => {
    if(!mp.storage.data.voiceUsers) mp.storage.data.voiceUsers = []
    let data = mp.storage.data.voiceUsers.find(s => s[0] === id);
    if(data) data[1] = val
    else mp.storage.data.voiceUsers.push([id, val]);
})
mp.events.add("voiceUser:voiceLevel", (val: number) => {
    mp.storage.data.voiceLevel = val;
})

let playerPanelBrowser: BrowserMp | null = null;

export const getPlayerPanelBrowser = () => playerPanelBrowser;
export const setPlayerPanelBrowser = (browser: BrowserMp | null) => {
    playerPanelBrowser = browser;
};

CustomEvent.register("mmenu", () => {
    const currentBrowser = getPlayerPanelBrowser();
    
    // Если меню уже открыто, закрываем его
    if (currentBrowser && mp.browsers.exists(currentBrowser)) {
        currentBrowser.destroy();
        setPlayerPanelBrowser(null);
        gui.cursor = false;
        return;
    }
    
    // Создаем браузер для Vue приложения
    const newBrowser = mp.browsers.new("http://package/cefsamopis/index.html#/playerpanel/user");
    newBrowser.markAsChat();
    setPlayerPanelBrowser(newBrowser);
    
    // НЕ устанавливаем gui.setGui("mainmenu") чтобы старое React меню не открывалось
    // Устанавливаем только курсор
    gui.cursor = true;
    
    // Ждем загрузки браузера и переходим на нужную страницу
    setTimeout(() => {
        if (mp.browsers.exists(newBrowser)) {
            newBrowser.execute(`if(window.router) window.router.push('/playerpanel/user');`);
        }
    }, 500);
    
    // Запрашиваем данные
    CustomEvent.triggerServer("mainmenu:open");
})
CustomEvent.register("report", () => {
    CustomEvent.triggerServer("mainmenu:open", true);
})


let int = setInterval(() => {
    if(!user.login) return;
    clearInterval(int);
    CustomEvent.triggerServer("alertsEnable:data", mp.storage.data.alertsEnable);
}, 1000)


mp.events.add("saveAlertSettings", (datas: string) => {
    if(!datas) return;
    const data = JSON.parse(datas)
    mp.storage.data.alertsEnable = data;
    CustomEvent.triggerServer("alertsEnable:data", mp.storage.data.alertsEnable);
    CustomEvent.triggerCef("alerts:enable", mp.storage.data.alertsEnable)
})

export const getAlertSetting = (key: keyof typeof mp.storage.data.alertsEnable) => {
    return !!mp.storage.data.alertsEnable[key]
}

// Обработчик событий от Vue приложения через RAGE.Client
mp.events.add("ee8f3f8479b79", (eventName: string, secretCode: string, ...args: any[]) => {
    if (eventName === "client.gameMenu.close") {
        const browser = getPlayerPanelBrowser();
        if (browser && mp.browsers.exists(browser)) {
            browser.destroy();
            setPlayerPanelBrowser(null);
        }
        gui.setGui(null);
        gui.cursor = false;
    }
})

// Также поддерживаем прямой вызов события для совместимости
mp.events.add("client.gameMenu.close", () => {
    const browser = getPlayerPanelBrowser();
    if (browser && mp.browsers.exists(browser)) {
        browser.destroy();
        setPlayerPanelBrowser(null);
    }
    gui.setGui(null);
    gui.cursor = false;
})