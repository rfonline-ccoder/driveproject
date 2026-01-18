-- Добавление транспортных средств Marcedas в каталог бизнеса MERC_SHOP
-- ВАЖНО: Сначала выполните add_mercedes_vehicles.sql для добавления транспорта в vehicle_configs_entity
-- 
-- Формат каталога: [{"i": <item_id>, "p": <price>, "c": <count>, "m": <max_count>}]
-- 
-- Для обновления каталога используется JSON массив с короткими ключами:
-- i = item (ID транспортного средства из vehicle_configs_entity)
-- p = price (цена из колонки cost таблицы vehicle_configs_entity)
-- c = count (количество на складе, установлено 10)
-- m = max_count (максимальное количество, установлено 10)

-- Обновление каталога бизнеса MERC_SHOP (тип 12, sub_type 1)
-- Исключены ID: 517, 519, 520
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
    WHERE name LIKE 'Marcedas%'
    AND id NOT IN (517, 519, 520)
)
WHERE `type` = 12 AND `sub_type` = 1 AND `name` = 'Marcedas салон';
