/**
 * Модуль для настройки правильной кодировки консоли сервера
 * Исправляет проблемы с отображением русского текста
 */

import { execSync } from 'child_process';

export class ConsoleEncodingManager {
    private static instance: ConsoleEncodingManager;
    private isInitialized = false;

    public static getInstance(): ConsoleEncodingManager {
        if (!ConsoleEncodingManager.instance) {
            ConsoleEncodingManager.instance = new ConsoleEncodingManager();
        }
        return ConsoleEncodingManager.instance;
    }

    public initialize(): void {
        if (this.isInitialized) {
            return;
        }

        try {
            // Устанавливаем UTF-8 кодировку для Windows консоли
            if (process.platform === 'win32') {
                this.setupWindowsConsole();
            }

            // Настраиваем Node.js для правильной работы с UTF-8
            this.setupNodeEncoding();

            // Переопределяем console методы для правильного вывода
            this.setupConsoleOverrides();

            this.isInitialized = true;
            console.log('✅ Кодировка консоли настроена для русского языка');
        } catch (error) {
            console.error('❌ Ошибка настройки кодировки консоли:', error);
        }
    }

    private setupWindowsConsole(): void {
        try {
            // Устанавливаем кодовую страницу UTF-8 (65001)
            execSync('chcp 65001', { stdio: 'ignore' });
            
            // Устанавливаем переменные среды для правильной работы с UTF-8
            process.env.PYTHONIOENCODING = 'utf-8';
            process.env.LANG = 'ru_RU.UTF-8';
            process.env.LC_ALL = 'ru_RU.UTF-8';
        } catch (error) {
            console.warn('⚠️ Не удалось установить кодовую страницу Windows:', error);
        }
    }

    private setupNodeEncoding(): void {
        // Устанавливаем правильную кодировку для stdin/stdout
        if (process.stdout.setEncoding) {
            process.stdout.setEncoding('utf8');
        }
        if (process.stderr.setEncoding) {
            process.stderr.setEncoding('utf8');
        }
        if (process.stdin.setEncoding) {
            process.stdin.setEncoding('utf8');
        }
    }

    private setupConsoleOverrides(): void {
        const originalLog = console.log;
        const originalError = console.error;
        const originalWarn = console.warn;
        const originalInfo = console.info;

        // Переопределяем console.log для правильного вывода UTF-8
        console.log = (...args: any[]) => {
            const processedArgs = args.map(arg => this.processStringForConsole(arg));
            originalLog.apply(console, processedArgs);
        };

        console.error = (...args: any[]) => {
            const processedArgs = args.map(arg => this.processStringForConsole(arg));
            originalError.apply(console, processedArgs);
        };

        console.warn = (...args: any[]) => {
            const processedArgs = args.map(arg => this.processStringForConsole(arg));
            originalWarn.apply(console, processedArgs);
        };

        console.info = (...args: any[]) => {
            const processedArgs = args.map(arg => this.processStringForConsole(arg));
            originalInfo.apply(console, processedArgs);
        };
    }

    private processStringForConsole(arg: any): any {
        if (typeof arg === 'string') {
            // Убеждаемся, что строка правильно обрабатывается как UTF-8
            try {
                // Проверяем, содержит ли строка русские символы
                if (/[а-яё]/i.test(arg)) {
                    // Для Windows консоли может потребоваться дополнительная обработка
                    if (process.platform === 'win32') {
                        return Buffer.from(arg, 'utf8').toString('utf8');
                    }
                }
                return arg;
            } catch (error) {
                return arg;
            }
        }
        return arg;
    }

    public logRussianText(text: string): void {
        // Специальный метод для вывода русского текста
        try {
            const processedText = this.processStringForConsole(text);
            console.log(processedText);
        } catch (error) {
            console.error('Ошибка вывода русского текста:', error);
            console.log(text); // Fallback к обычному выводу
        }
    }
}

// Инициализируем при импорте модуля
const encodingManager = ConsoleEncodingManager.getInstance();
encodingManager.initialize();

export default encodingManager;
