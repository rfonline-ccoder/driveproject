/**
 * 🧪 Простой тест консоли RageMP 2025
 * Этот файл проверяет работу всех методов консоли
 */

import { system } from './system';

// 🧪 Тестирование всех методов консоли
export function testConsole() {
    console.log('🧪 Начинаем тестирование консоли...');
    
    // ✅ Базовые методы
    system.debug.success('Тест успешного сообщения');
    system.debug.error('Тест сообщения об ошибке');
    system.debug.warn('Тест предупреждения');
    system.debug.info('Тест информационного сообщения');
    system.debug.debug('Тест отладочного сообщения');
    
    // 🌟 Новые методы
    system.debug.neon('Тест неонового стиля');
    system.debug.electric('Тест электрического стиля');
    system.debug.plasma('Тест плазменного стиля');
    system.debug.quantum('Тест квантового стиля');
    
    // 🎨 Заголовки
    system.debug.gradientHeader('ТЕСТ ЗАГОЛОВКА');
    system.debug.rainbow('Тест радужного текста');
    
    console.log('✅ Тестирование консоли завершено!');
}

// Автоматический запуск теста через 5 секунд после загрузки модуля
setTimeout(() => {
    testConsole();
}, 5000); 