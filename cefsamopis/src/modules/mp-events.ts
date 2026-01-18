// Проксирование событий из customevent.triggerCef в window.mp.events для Vue приложения
if (typeof window !== 'undefined') {
    // Создаем объект mp для Vue приложения если его нет
    if (!window.mp) {
        const eventsMap = new Map<string, Array<(...args: any[]) => void>>();
        
        window.mp = {
            events: {
                add: (eventName: string, callback: (...args: any[]) => void) => {
                    if (!eventsMap.has(eventName)) {
                        eventsMap.set(eventName, []);
                    }
                    eventsMap.get(eventName)!.push(callback);
                },
                call: (eventName: string, ...args: any[]) => {
                    if (eventsMap.has(eventName)) {
                        eventsMap.get(eventName)!.forEach(cb => cb(...args));
                    }
                },
                remove: (eventName: string, callback?: (...args: any[]) => void) => {
                    if (eventsMap.has(eventName)) {
                        if (callback) {
                            const callbacks = eventsMap.get(eventName)!;
                            const index = callbacks.indexOf(callback);
                            if (index > -1) callbacks.splice(index, 1);
                        } else {
                            eventsMap.delete(eventName);
                        }
                    }
                }
            },
            trigger: (eventName: string, ...args: any[]) => {
                if (window.mp && window.mp.events) {
                    window.mp.events.call(eventName, ...args);
                }
            }
        };
    }
    
    // Проксирование событий из customevent.triggerCef в window.mp.events
    // Ждем пока customevent будет доступен
    const setupCustomeventProxy = () => {
        if (typeof window.customevent !== 'undefined' && window.customevent) {
            const originalTriggerCef = window.customevent.triggerCef;
            if (originalTriggerCef) {
                window.customevent.triggerCef = function(eventName: string, data: string) {
                    // Вызываем оригинальный метод
                    originalTriggerCef.call(this, eventName, data);
                    
                    // Также проксируем в window.mp.events для Vue приложения
                    try {
                        // Данные приходят в бинарном формате (encodeURIComponent)
                        // Нужно их декодировать и распарсить
                        let args: any[] = [];
                        if (data) {
                            try {
                                // Декодируем из бинарного формата (decodeURIComponent)
                                let decodedData: string;
                                try {
                                    decodedData = decodeURIComponent(data);
                                } catch (e) {
                                    // Если не удалось декодировать, пробуем как есть
                                    decodedData = data;
                                }
                                
                                // Пытаемся распарсить как JSON
                                const parsed = JSON.parse(decodedData);
                                
                                // Если это массив, используем его как есть
                                // Если это объект, оборачиваем в массив
                                if (Array.isArray(parsed)) {
                                    args = parsed;
                                } else {
                                    args = [parsed];
                                }
                            } catch (e) {
                                // Если не JSON, пробуем как массив с одной строкой
                                try {
                                    args = [data];
                                } catch (e2) {
                                    console.error('Error parsing event data:', e2);
                                    args = [];
                                }
                            }
                        }
                        
                        if (window.mp && window.mp.events) {
                            // Если args - массив с одним элементом (объектом), распаковываем его
                            if (args.length === 1 && typeof args[0] === 'object' && !Array.isArray(args[0])) {
                                window.mp.events.call(eventName, args[0]);
                            } else {
                                window.mp.events.call(eventName, ...args);
                            }
                        }
                    } catch (e) {
                        console.error('Error proxying event to window.mp.events:', e, eventName, data);
                    }
                };
            }
        } else {
            // Если customevent еще не загружен, пробуем снова через небольшой таймаут
            setTimeout(setupCustomeventProxy, 100);
        }
    };
    
    // Запускаем настройку прокси
    setupCustomeventProxy();
}

