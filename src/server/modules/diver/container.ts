/// <reference path="./mp.d.ts" />
import { IContainer, IMushroomConfig } from './types';
import { colshapes } from '../checkpoints';
import { CustomEvent } from '../custom.event';
import { inventory } from '../inventory';
import { getConnection } from 'typeorm';

// Константы для модуля
const MUSHROOM_CONFIG: IMushroomConfig = {
    ITEM_ID: 31, // ID гриба
    MODEL: 'prop_mush1',
    POSITION: new mp.Vector3(-616.13, 5757.88, 31.37),
    DIMENSION: 0,
    INTERACTION_RADIUS: 1.0,
    // Настройки анимации
    ANIMATION: {
        TASK: 'WORLD_HUMAN_GARDENER_PLANT', // Анимация сбора растений
        DURATION: 3, // Длительность анимации в секундах
        TEXT: 'Собираем гриб...', // Текст во время анимации
        HEADING: true // Поворачивать персонажа к объекту
    },
    // Настройки респауна
    RESPAWN_TIME: 1 * 60 * 1000 // 5 минут в миллисекундах
};

const MUSHROOM_CONFIG2: IMushroomConfig = {
    ITEM_ID: 32, // ID гриба
    MODEL: 'prop_mush2',
    POSITION: new mp.Vector3(-610.89, 5767.61, 31.07),
    DIMENSION: 0,
    INTERACTION_RADIUS: 1.0,
    // Настройки анимации
    ANIMATION: {
        TASK: 'WORLD_HUMAN_GARDENER_PLANT', // Анимация сбора растений
        DURATION: 3, // Длительность анимации в секундах
        TEXT: 'Собираем гриб...', // Текст во время анимации
        HEADING: true // Поворачивать персонажа к объекту
    },
    // Настройки респауна
    RESPAWN_TIME: 1 * 60 * 1000 // 5 минут в миллисекундах
};

const MUSHROOM_CONFIG3: IMushroomConfig = {
    ITEM_ID: 33, // ID гриба
    MODEL: 'prop_mush3',
    POSITION: new mp.Vector3(-609.95, 5761.71, 31.79),
    DIMENSION: 0,
    INTERACTION_RADIUS: 1.0,
    // Настройки анимации
    ANIMATION: {
        TASK: 'WORLD_HUMAN_GARDENER_PLANT', // Анимация сбора растений
        DURATION: 3, // Длительность анимации в секундах
        TEXT: 'Собираем гриб...', // Текст во время анимации
        HEADING: true // Поворачивать персонажа к объекту
    },
    // Настройки респауна
    RESPAWN_TIME: 1 * 60 * 1000 // 5 минут в миллисекундах
};

const MUSHROOM_CONFIG4: IMushroomConfig = {
    ITEM_ID: 34, // ID гриба
    MODEL: 'prop_mush_gold',
    POSITION: new mp.Vector3(-622.50, 5769.83, 29.91),
    DIMENSION: 0,
    INTERACTION_RADIUS: 1.0,
    // Настройки анимации
    ANIMATION: {
        TASK: 'WORLD_HUMAN_GARDENER_PLANT', // Анимация сбора растений
        DURATION: 3, // Длительность анимации в секундах
        TEXT: 'Собираем гриб...', // Текст во время анимации
        HEADING: true // Поворачивать персонажа к объекту
    },
    // Настройки респауна
    RESPAWN_TIME: 1 * 60 * 1000 // 5 минут в миллисекундах
};

const MUSHROOM_CONFIG5: IMushroomConfig = {
    ITEM_ID: 34, // ID гриба
    MODEL: 'prop_mush_gold',
    POSITION: new mp.Vector3(-616.34, 5768.33, 30.73),//Берём плоские координаты и минусуем зетку на 10, допусти было 30.83 значит 30.73
    DIMENSION: 0,
    INTERACTION_RADIUS: 1.0,
    // Настройки анимации
    ANIMATION: {
        TASK: 'WORLD_HUMAN_GARDENER_PLANT', // Анимация сбора растений
        DURATION: 3, // Длительность анимации в секундах
        TEXT: 'Собираем гриб...', // Текст во время анимации
        HEADING: true // Поворачивать персонажа к объекту
    },
    // Настройки респауна
    RESPAWN_TIME: 1 * 60 * 1000 // 5 минут в миллисекундах
};

// Массив всех конфигураций грибов
const MUSHROOM_CONFIGS: IMushroomConfig[] = [
    MUSHROOM_CONFIG,
    MUSHROOM_CONFIG2,
    MUSHROOM_CONFIG3,
    MUSHROOM_CONFIG4,
    MUSHROOM_CONFIG5
];

let currentContainers: IContainer[] = [];

function spawnSingleContainer(config: IMushroomConfig): IContainer | null {
    try {
        const object = mp.objects.new(
            config.MODEL,
            config.POSITION,
            {
                dimension: config.DIMENSION,
                rotation: new mp.Vector3(0, 0, 0)
            }
        );

        // Создаем колшейп для взаимодействия
        const shape = colshapes.new(
            config.POSITION, 
            'Нажмите E чтобы подобрать гриб',
            async (player) => {
                if (!player.user) return;
            
                // Проверяем, есть ли место в инвентаре
                if (!player.user.canTakeItem(config.ITEM_ID)) {
                    return player.notify('Недостаточно места в инвентаре', 'error');
                }

                try {
                    // Проигрываем анимацию
                    const status = await player.user.playAnimationWithResult(
                        config.ANIMATION.TASK,
                        config.ANIMATION.DURATION,
                        config.ANIMATION.TEXT,
                        config.ANIMATION.HEADING
                    );

                    // Если анимация была прервана, прекращаем выполнение
                    if (!status) return;

                    // Создаем предмет в инвентаре
                    await inventory.createItem({
                        owner_type: 1, // Тип владельца - игрок
                        owner_id: player.user.id,
                        item_id: config.ITEM_ID,
                        amount: 1
                    });

                    // Удаляем объект гриба и колшейп
                    object.destroy();
                    shape.destroy();

                    // Удаляем контейнер из массива
                    const index = currentContainers.findIndex(container => 
                        container.object === object && container.shape === shape
                    );
                    if (index !== -1) {
                        currentContainers.splice(index, 1);
                    }

                    player.notify('Вы подобрали гриб', 'success');

                    // Запускаем таймер респауна для этого гриба
                    setTimeout(() => {
                        const newContainer = spawnSingleContainer(config);
                        if (newContainer) {
                            currentContainers.push(newContainer);
                        }
                    }, config.RESPAWN_TIME);

                } catch (error) {
                    console.error('Error picking up mushroom:', error);
                    player.notify('Произошла ошибка при подборе гриба', 'error');
                }
            },
            {
                keyPress: 'E',
                radius: config.INTERACTION_RADIUS,
                type: 0, // Отключаем маркер
                color: [0, 0, 0, 0] // Полностью прозрачный цвет
            }
        );
        
        console.log(`Container spawned at ${config.POSITION.x}, ${config.POSITION.y}, ${config.POSITION.z}`);
        
        // Создаем и возвращаем контейнер
        return { object, position: config.POSITION, shape, config };
    } catch (error) {
        console.error('Error spawning container:', error);
        return null;
    }
}

export function spawnContainer(): IContainer[] {
    try {
        // Очищаем старые контейнеры
        currentContainers.forEach(container => {
            if (container.object && container.object.valid) {
                container.object.destroy();
            }
            if (container.shape) {
                container.shape.destroy();
            }
        });
        currentContainers = [];

        // Спавним все грибы
        MUSHROOM_CONFIGS.forEach(config => {
            const container = spawnSingleContainer(config);
            if (container) {
                currentContainers.push(container);
            }
        });

        return currentContainers;
    } catch (error) {
        console.error('Error spawning containers:', error);
        return [];
    }
}
