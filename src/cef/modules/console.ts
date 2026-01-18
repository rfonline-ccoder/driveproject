// Объявляем глобальный mp объект
declare const mp: any;

// Импортируем систему локализации
import { LangString } from "../modules/lang";

// Типы консольных сообщений
export enum ConsoleMessageType {
    LOG = "log",
    INFO = "info", 
    WARN = "warn",
    ERROR = "error",
    DEBUG = "debug",
    SUCCESS = "success"
}

// Интерфейс для консольного сообщения
export interface ConsoleMessage {
    type: ConsoleMessageType;
    message: string;
    timestamp: Date;
    args?: any[];
}

class ConsoleManager {
    private messages: ConsoleMessage[] = [];
    private maxMessages = 100;

    // Базовый метод логирования
    private logMessage(type: ConsoleMessageType, ...message: any[]) {
        const timestamp = new Date();
        const messageText = message.join(" ");
        
        // Создаем объект сообщения
        const consoleMessage: ConsoleMessage = {
            type,
            message: messageText,
            timestamp,
            args: message
        };

        // Добавляем в локальную историю
        this.messages.push(consoleMessage);
        
        // Ограничиваем количество сообщений
        if (this.messages.length > this.maxMessages) {
            this.messages.shift();
        }

        // Отправляем на сервер для логирования через глобальный mp объект
        if (typeof mp !== 'undefined') {
            mp.trigger("console:cef", this.formatMessage(type, messageText));
        }
    }

    // Красивое форматирование сообщения с локализацией и цветами
    private formatMessage(type: ConsoleMessageType, message: string): string {
        const timestamp = new Date().toLocaleTimeString();
        
        // Получаем локализованный префикс из системы локализации
        let prefix = "";
        let colorClass = "";
        
        try {
            switch (type) {
                case ConsoleMessageType.SUCCESS:
                    prefix = LangString("console.success", "");
                    colorClass = "console-success";
                    break;
                case ConsoleMessageType.ERROR:
                    prefix = LangString("console.error", "");
                    colorClass = "console-error";
                    break;
                case ConsoleMessageType.WARN:
                    prefix = LangString("console.warning", "");
                    colorClass = "console-warning";
                    break;
                case ConsoleMessageType.INFO:
                    prefix = LangString("console.info", "");
                    colorClass = "console-info";
                    break;
                case ConsoleMessageType.DEBUG:
                    prefix = LangString("console.debug", "");
                    colorClass = "console-debug";
                    break;
                case ConsoleMessageType.LOG:
                    prefix = LangString("console.verbose", "");
                    colorClass = "console-verbose";
                    break;
                default:
                    prefix = `[${String(type).toUpperCase()}]`;
                    colorClass = "console-default";
            }
        } catch (error) {
            // Fallback если локализация недоступна с красивыми цветными эмодзи
            switch (type) {
                case ConsoleMessageType.SUCCESS:
                    prefix = "✅ [SUCCESS]";
                    colorClass = "console-success";
                    break;
                case ConsoleMessageType.ERROR:
                    prefix = "❌ [ERROR]";
                    colorClass = "console-error";
                    break;
                case ConsoleMessageType.WARN:
                    prefix = "⚠️ [WARNING]";
                    colorClass = "console-warning";
                    break;
                case ConsoleMessageType.INFO:
                    prefix = "ℹ️ [INFO]";
                    colorClass = "console-info";
                    break;
                case ConsoleMessageType.DEBUG:
                    prefix = "🔧 [DEBUG]";
                    colorClass = "console-debug";
                    break;
                case ConsoleMessageType.LOG:
                    prefix = "📝 [LOG]";
                    colorClass = "console-verbose";
                    break;
                default:
                    prefix = `[${String(type).toUpperCase()}]`;
                    colorClass = "console-default";
            }
        }

        // Создаем красивый HTML с цветами
        const timeSpan = `<span class="console-time">[${timestamp}]</span>`;
        const prefixSpan = `<span class="${colorClass}">${prefix.replace("%1%", "")}</span>`;
        const messageSpan = `<span class="console-message">${message}</span>`;
        
        return `${timeSpan} ${prefixSpan} ${messageSpan}`;
    }

    // Публичные методы для разных типов логирования
    log(...message: any[]) {
        this.logMessage(ConsoleMessageType.LOG, ...message);
    }

    info(...message: any[]) {
        this.logMessage(ConsoleMessageType.INFO, ...message);
    }

    warn(...message: any[]) {
        this.logMessage(ConsoleMessageType.WARN, ...message);
    }

    error(...message: any[]) {
        this.logMessage(ConsoleMessageType.ERROR, ...message);
    }

    debug(...message: any[]) {
        this.logMessage(ConsoleMessageType.DEBUG, ...message);
    }

    success(...message: any[]) {
        this.logMessage(ConsoleMessageType.SUCCESS, ...message);
    }

    // Получить историю сообщений
    getMessages(): ConsoleMessage[] {
        return [...this.messages];
    }

    // Очистить историю
    clear() {
        this.messages = [];
    }

    // Получить сообщения определенного типа
    getMessagesByType(type: ConsoleMessageType): ConsoleMessage[] {
        return this.messages.filter(msg => msg.type === type);
    }

    // Поиск в сообщениях
    searchMessages(query: string): ConsoleMessage[] {
        const lowerQuery = query.toLowerCase();
        return this.messages.filter(msg => 
            msg.message.toLowerCase().includes(lowerQuery)
        );
    }
}

// Создаем экземпляр менеджера консоли
const consoleManager = new ConsoleManager();

// Экспортируем улучшенный debug объект
export const debug = {
    log: (...message: any[]) => consoleManager.log(...message),
    info: (...message: any[]) => consoleManager.info(...message),
    warn: (...message: any[]) => consoleManager.warn(...message),
    error: (...message: any[]) => consoleManager.error(...message),
    debug: (...message: any[]) => consoleManager.debug(...message),
    success: (...message: any[]) => consoleManager.success(...message),
    
    // Дополнительные методы
    clear: () => consoleManager.clear(),
    getMessages: () => consoleManager.getMessages(),
    getMessagesByType: (type: ConsoleMessageType) => consoleManager.getMessagesByType(type),
    searchMessages: (query: string) => consoleManager.searchMessages(query)
};

// Экспортируем менеджер для прямого доступа
export { consoleManager, ConsoleManager };

// Обратная совместимость - оставляем старый экспорт
export default debug;