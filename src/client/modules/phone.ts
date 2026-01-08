import {CustomEvent} from "./custom.event";

// Регистрируем обработчики событий для телефонного приложения майнинга
let miningDataReceived = false;
let miningRequestTimeout: any = null;

// Регистрируем обработчик для запросов CEF от сервера
mp.events.add('requestCef', (eventName: string, ...args: any[]) => {
    console.log('[DEBUG] Получено событие requestCef:', eventName);
    // Передаем событие в CEF
    CustomEvent.triggerCef(eventName, ...args);
});

// Прямые обработчики для телефонного приложения майнинга
mp.events.add('phone:mining:updateData', (data: any) => {
    console.log('[CLIENT] Получено событие phone:mining:updateData');
    
    // Отмечаем, что данные получены
    miningDataReceived = true;
    
    // Сбрасываем таймер ожидания, если он был установлен
    if (miningRequestTimeout) {
        clearTimeout(miningRequestTimeout);
        miningRequestTimeout = null;
    }
    
    // Передаем данные в CEF
    try {
        CustomEvent.triggerCef('phone:mining:updateData', data);
        
        // Создаем нативное событие для прямой обработки в CEF
        try {
            if (typeof window !== 'undefined') {
                const event = new CustomEvent('phone:mining:updateData', { detail: data });
                window.dispatchEvent(event);
            }
        } catch (err) {
            console.log('[CLIENT ERROR] Не удалось создать нативное событие:', err);
        }
    } catch (error) {
        console.log('[CLIENT ERROR] Ошибка при передаче данных в CEF:', error);
    }
});

mp.events.add('phone:mining:simplifiedData', (data: any) => {
    console.log('[CLIENT] Получено событие phone:mining:simplifiedData');
    
    // Передаем данные в CEF
    try {
        CustomEvent.triggerCef('phone:mining:simplifiedData', data);
        
        // Создаем нативное событие для прямой обработки в CEF
        try {
            if (typeof window !== 'undefined') {
                const event = new CustomEvent('phone:mining:simplifiedData', { detail: data });
                window.dispatchEvent(event);
            }
        } catch (err) {
            console.log('[CLIENT ERROR] Не удалось создать нативное событие:', err);
        }
    } catch (error) {
        console.log('[CLIENT ERROR] Ошибка при передаче упрощенных данных в CEF:', error);
    }
});

// Обработчик для получения списка домов с майнингом
CustomEvent.registerServer('phone:mining:getHouses', () => {
    console.log('[CLIENT] Отправка запроса phone:mining:getHouses на сервер');
    
    // Сбрасываем флаг получения данных
    miningDataReceived = false;
    
    // Отправляем запрос на сервер
    CustomEvent.triggerServer('phone:mining:getHouses');
    
    // Устанавливаем таймер для проверки получения данных
    if (miningRequestTimeout) {
        clearTimeout(miningRequestTimeout);
    }
    
    miningRequestTimeout = setTimeout(() => {
        // Если данные не получены за 3 секунды, запрашиваем упрощенные данные
        if (!miningDataReceived) {
            console.log('[CLIENT] Таймаут при ожидании полных данных, запрашиваем упрощенные данные');
            CustomEvent.triggerServer('phone:mining:getSimplifiedData');
            
            // Сообщаем серверу о проблеме
            CustomEvent.triggerServer('phone:mining:statusReceived', 'not_received');
        }
    }, 3000);
});

// Регистрируем обработчик проверки статуса
CustomEvent.registerServer('phone:mining:checkStatus', () => {
    const status = miningDataReceived ? 'received' : 'not_received';
    console.log('[CLIENT] Отправка статуса получения данных:', status);
    CustomEvent.triggerServer('phone:mining:statusReceived', status);
});

// Добавляем обработчик для получения упрощенных данных
CustomEvent.registerServer('phone:mining:getSimplifiedData', () => {
    console.log('[CLIENT] Запрос упрощенных данных');
    CustomEvent.triggerServer('phone:mining:getSimplifiedData');
});

// Обработчик для продажи криптовалюты
CustomEvent.registerServer('phone:mining:sellAll', (houseId: number) => {
    CustomEvent.triggerServer('phone:mining:sellAll', houseId);
    
    // Обновляем данные через 1 секунду после действия
    setTimeout(() => {
        CustomEvent.triggerServer('phone:mining:getHouses');
    }, 1000);
});

// Обработчик для удаления вирусов
CustomEvent.registerServer('phone:mining:removeViruses', (houseId: number) => {
    CustomEvent.triggerServer('phone:mining:removeViruses', houseId);
    
    // Обновляем данные через 1 секунду после действия
    setTimeout(() => {
        CustomEvent.triggerServer('phone:mining:getHouses');
    }, 1000);
});

// Обработчик для оптимизации охлаждения
CustomEvent.registerServer('phone:mining:resolveCooling', (houseId: number) => {
    CustomEvent.triggerServer('phone:mining:resolveCooling', houseId);
    
    // Обновляем данные через 1 секунду после действия
    setTimeout(() => {
        CustomEvent.triggerServer('phone:mining:getHouses');
    }, 1000);
});

// Обработчик для настройки автопродажи
CustomEvent.registerServer('mining:autosell:toggle', (houseId: number, enabled: boolean) => {
    CustomEvent.triggerServer('mining:autosell:toggle', houseId, enabled);
    
    // Обновляем данные через 500 мс после действия
    setTimeout(() => {
        CustomEvent.triggerServer('phone:mining:getHouses');
    }, 500);
});

// Обработчик для получения текущего курса криптовалюты
CustomEvent.registerServer('mining:getRate', () => {
    CustomEvent.triggerServer('mining:getRate');
});

console.log('Phone module loaded successfully with improved mining functionality.'); 