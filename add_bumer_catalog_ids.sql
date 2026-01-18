-- Добавление транспортных средств с ID 524-560 в каталог бизнеса BUMER_SHOP
-- 
-- Формат каталога: [{"i": <item_id>, "p": <price>, "c": <count>, "m": <max_count}]
-- 
-- Для обновления каталога используется JSON массив с короткими ключами:
-- i = item (ID транспортного средства из vehicle_configs_entity)
-- p = price (цена из колонки cost таблицы vehicle_configs_entity)
-- c = count (количество на складе, установлено 10)
-- m = max_count (максимальное количество, установлено 10)

-- Обновление каталога бизнеса BUMER_SHOP (тип 11, sub_type 1)
-- Добавляются ID: 524-560
-- Исключены ID: 533, 554, 555, 556, 557
-- Количество (count) установлено на 10 для всех машин
-- Цены берутся из колонки cost таблицы vehicle_configs_entity
UPDATE `business_entity`
SET `catalog_data` = (
    SELECT CONCAT('[',
        GROUP_CONCAT(
            CONCAT('{"i":', id, ',"p":', cost, ',"c":10,"m":10}')
            ORDER BY id
            SEPARATOR ','
        ),
        ']')
    FROM vehicle_configs_entity
    WHERE id >= 524 AND id <= 561
    AND id NOT IN (533, 554, 555, 556, 557)
)
WHERE `type` = 11 AND `sub_type` = 1 AND `name` = 'Bumer салон';

