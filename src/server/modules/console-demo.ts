/**
 * 🎨 Демонстрация современной консоли RageMP 2025
 * Этот файл показывает все возможности новой системы логирования
 * с поддержкой локализации и красивым дизайном
 */

import { system } from './system';

// 🚀 Демонстрация всех методов консоли
export function demonstrateConsole() {
    // 🎨 Красивый заголовок
    system.debug.gradientHeader('ДЕМОНСТРАЦИЯ КОНСОЛИ 2025');
    
    // ✅ Основные методы
    system.debug.success('Операция выполнена успешно');
    system.debug.error('Произошла ошибка в системе');
    system.debug.warn('Внимание: низкий уровень памяти');
    system.debug.info('Информация о состоянии сервера');
    system.debug.debug('Отладочное сообщение для разработчиков');
    
    // 🎯 Специализированные методы
    system.debug.input('Получен ввод от пользователя');
    system.debug.verbose('Подробная информация о процессе');
    system.debug.prompt('Ожидание ответа от администратора');
    system.debug.data('Обработка массива данных размером 1024 элемента');
    system.debug.help('Доступные команды: /help, /admin, /stats');
    
    // 🌟 Современные стили 2025
    system.debug.neon('Неоновое уведомление о важном событии');
    system.debug.electric('Быстрая операция завершена');
    system.debug.plasma('Критическая системная операция');
    system.debug.quantum('Сложные вычисления завершены');
    
    // 🎭 Специальные эффекты
    system.debug.rainbow('Особое событие с радужным эффектом');
    
    // 📊 Статистика сервера
    system.debug.serverStats({
        players: 150,
        uptime: '2 часа 30 минут',
        memory: '512 MB',
        cpu: '45%'
    });
    
    // 📦 Загрузка модулей
    system.debug.moduleLoad('Authentication', 'loading');
    setTimeout(() => {
        system.debug.moduleLoad('Authentication', 'loaded', 'OAuth 2.0 готов');
    }, 1000);
    
    // 👤 Действия игроков
    system.debug.playerAction('Player123', 'купил автомобиль', 'Infernus за $240,000');
    system.debug.playerAction('Admin_Ivan', 'выдал предупреждение', 'Player456');
    
    // 🛡️ Команды администратора
    system.debug.adminAction('SuperAdmin', '/ban Player789', 'читерство');
    system.debug.adminAction('Moderator_Anna', '/kick Cheater', 'спам в чате');
    
    // 🔒 Безопасность
    system.debug.security('Обнаружена подозрительная активность от IP 192.168.1.100');
    system.debug.performance('Время отклика базы данных: 15мс');
    
    // 🎨 Заключительный заголовок
    system.debug.gradientHeader('ДЕМОНСТРАЦИЯ ЗАВЕРШЕНА');
}

// 🎯 Пример использования в реальном модуле
export function exampleModuleUsage() {
    // При загрузке модуля
    system.debug.moduleLoad('PlayerManager', 'loading');
    
    try {
        // Симуляция загрузки
        // ... код загрузки ...
        
        system.debug.moduleLoad('PlayerManager', 'loaded', '1500 игроков загружено');
        system.debug.neon('PlayerManager готов к работе');
    } catch (error) {
        system.debug.moduleLoad('PlayerManager', 'error', error.message);
        system.debug.plasma('Критическая ошибка в PlayerManager');
    }
}

// 🌍 Пример с локализацией
export function demonstrateLocalization() {
    system.debug.gradientHeader('ТЕСТИРОВАНИЕ ЛОКАЛИЗАЦИИ');
    
    // Все сообщения автоматически локализуются в зависимости от DEFAULT_SELECTED_LANG
    system.debug.success('Локализация работает корректно');
    system.debug.info('Поддерживаются языки: RU, EN, ES, DE, PL, KR, RS, TR');
    system.debug.electric('Переключение языка происходит автоматически');
    
    system.debug.gradientHeader('ЛОКАЛИЗАЦИЯ ПРОТЕСТИРОВАНА');
}

// 🚀 Автоматический запуск демонстрации (раскомментируйте для тестирования)
// setTimeout(() => {
//     demonstrateConsole();
//     setTimeout(() => {
//         exampleModuleUsage();
//         setTimeout(() => {
//             demonstrateLocalization();
//         }, 2000);
//     }, 5000);
// }, 3000); 