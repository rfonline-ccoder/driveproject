import { CustomEvent } from "./custom.event";
import { gui } from "./gui";

let loginBrowser: BrowserMp | null = null;

export const getLoginBrowser = () => loginBrowser;
export const setLoginBrowser = (browser: BrowserMp | null) => {
    loginBrowser = browser;
};

// Создание браузера для нового меню авторизации
export const createLoginBrowser = () => {
    // Если браузер уже существует, не создаем новый
    if (loginBrowser && mp.browsers.exists(loginBrowser)) {
        mp.console.logInfo("Login browser already exists");
        return loginBrowser;
    }
    
    // Создаем новый браузер для HTML меню авторизации
    mp.console.logInfo("Creating login browser: http://package/login/login.html");
    const browser = mp.browsers.new("http://package/login/login.html");
    // Не используем markAsChat() для HTML меню авторизации, чтобы оно было видимым
    setLoginBrowser(browser);
    
    // Устанавливаем браузер как активный
    browser.active = true;
    
    // Устанавливаем курсор и блюр
    gui.cursor = true;
    mp.gui.cursor.visible = true;
    mp.gui.cursor.show(true, true);
    
    // Ждем загрузки браузера и загружаем сохраненный логин
    setTimeout(() => {
        if (mp.browsers.exists(browser)) {
            // Загрузка сохраненного логина будет выполнена автоматически в HTML
            browser.eventReady = true;
            browser.active = true; // Убеждаемся, что браузер активен
            mp.console.logInfo("Login browser ready, active: " + browser.active);
        } else {
            mp.console.logError("Login browser was destroyed before ready");
        }
    }, 500);
    
    return browser;
};

// Закрытие браузера авторизации
export const destroyLoginBrowser = () => {
    if (loginBrowser && mp.browsers.exists(loginBrowser)) {
        loginBrowser.destroy();
        setLoginBrowser(null);
        gui.cursor = false;
    }
};

// Обработка событий от HTML меню авторизации
// Примечание: основной обработчик для callServer находится в custom.event.ts

