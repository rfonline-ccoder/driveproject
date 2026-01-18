import { DEFAULT_SELECTED_LANG } from "../../shared/lang/default";
import { langString } from "../../shared/lang";

// Настройка кодировки для консоли
process.stdout.setEncoding('utf8');
process.stderr.setEncoding('utf8');

// Переопределяем console.log для правильной работы с кириллицей
const originalConsoleLog = console.log;
const originalConsoleError = console.error;
const originalConsoleWarn = console.warn;
const originalConsoleInfo = console.info;

function encodeMessage(message: any): string {
    if (typeof message === 'string') {
        return message;
    }
    return String(message);
}

console.log = function(...args: any[]) {
    originalConsoleLog.apply(console, args.map(encodeMessage));
};

console.error = function(...args: any[]) {
    originalConsoleError.apply(console, args.map(encodeMessage));
};

console.warn = function(...args: any[]) {
    originalConsoleWarn.apply(console, args.map(encodeMessage));
};

console.info = function(...args: any[]) {
    originalConsoleInfo.apply(console, args.map(encodeMessage));
};

// Функция для локализованного вывода в консоль
export function consoleLog(messageKey: string, ...args: any[]) {
    const message = langString(DEFAULT_SELECTED_LANG, messageKey, ...args);
    console.log(message);
} 