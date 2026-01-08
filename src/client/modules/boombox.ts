import { CEF } from "./cef";
import { CustomEvent } from "./custom.event";

// Функция для безопасного открытия интерфейса бумбокса
const openBoomboxInterface = (data: any) => {
    try {
        // Открываем интерфейс бумбокса
        CEF.setGui('boombox');
        
        // Передаем данные в интерфейс
        CEF.emit('boombox:data', data || {});
    } catch (error) {
        console.error('Ошибка при открытии интерфейса бумбокса:', error);
    }
};

// Обработчик инициализации бумбокса
mp.events.add('boombox:init', (data: any) => {
    openBoomboxInterface(data);
});

// Обработчик начала воспроизведения
mp.events.add('boombox:startPlaying', (streamUrl: string, trackInfo: any, position: Vector3Mp) => {
    try {
        // Логика воспроизведения музыки на клиенте
        CEF.emit('boombox:play', { 
            streamUrl, 
            trackInfo: trackInfo || {}, 
            position 
        });
    } catch (error) {
        console.error('Ошибка при начале воспроизведения:', error);
    }
});

// Обработчик результатов поиска
mp.events.add('boombox:searchResults', (tracks: any[]) => {
    try {
        // Обработка результатов поиска музыки
        CEF.emit('boombox:search:results', tracks || []);
    } catch (error) {
        console.error('Ошибка при обработке результатов поиска:', error);
    }
});

// Обработчик ошибок поиска
mp.events.add('boombox:searchError', (errorMessage: string) => {
    try {
        // Обработка ошибок поиска
        CEF.emit('boombox:search:error', errorMessage || 'Неизвестная ошибка');
    } catch (error) {
        console.error('Ошибка при обработке ошибки поиска:', error);
    }
});

// Обработчик ошибок воспроизведения
mp.events.add('boombox:playError', (errorMessage: string) => {
    try {
        // Обработка ошибок воспроизведения
        CEF.emit('boombox:play:error', errorMessage || 'Неизвестная ошибка');
    } catch (error) {
        console.error('Ошибка при обработке ошибки воспроизведения:', error);
    }
});

// Обработчик запроса поиска музыки
CustomEvent.register('boombox:search', (query: string, service: string) => {
    try {
        // Отправляем запрос на поиск музыки на сервер
        CustomEvent.triggerServer('boombox:search', query, service);
    } catch (error) {
        console.error('Ошибка при отправке запроса на поиск музыки:', error);
        CEF.emit('boombox:search:error', 'Ошибка при отправке запроса на поиск');
    }
});

// Обработчик запроса воспроизведения трека
CustomEvent.register('boombox:play', (trackId: string, service: string) => {
    try {
        // Отправляем запрос на воспроизведение музыки на сервер
        CustomEvent.triggerServer('boombox:play', trackId, service);
    } catch (error) {
        console.error('Ошибка при отправке запроса на воспроизведение:', error);
        CEF.emit('boombox:play:error', 'Ошибка при отправке запроса на воспроизведение');
    }
}); 