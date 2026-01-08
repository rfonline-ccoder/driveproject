-- SQL запросы для добавления бизнесов BUMER_SHOP и MERC_SHOP
-- 
-- Для автосалонов (sub_type != 0) требуется минимум 6 точек:
-- positions[0] = вход
-- positions[1] = просмотр транспорта (с углом h)
-- positions[2] = начало тестдрайва (с углом h)
-- positions[3] = спавн купленной машины (с углом h)
-- positions[4-5] = дополнительные точки для тестдрайва (можно дублировать точку тестдрайва)

-- Bumer салон (BUMER_SHOP, тип 11, sub_type 1 - обычный автосалон)
INSERT INTO `business_entity` (
    `name`,
    `mafiaOwner`,
    `type`,
    `sub_type`,
    `dimension`,
    `userId`,
    `money`,
    `reserve_money`,
    `tax`,
    `price`,
    `upgrade`,
    `param1`,
    `donate`,
    `multiple_price`,
    `max_per_day`,
    `positions_data`,
    `bankId`,
    `catalog_data`
) VALUES (
    'Bumer салон',
    0,
    11,
    1,
    0,
    NULL,
    0,
    0,
    0,
    10000000,
    0,
    0,
    0,
    2,
    0,
    '[{"x":-228.38,"y":-915.87,"z":31.22},{"x":-260.17,"y":-904.03,"z":31.22,"h":180},{"x":-276.64,"y":-900.01,"z":31.08,"h":0},{"x":-219.05,"y":-892.20,"z":29.59,"h":0},{"x":-276.64,"y":-900.01,"z":31.08,"h":0},{"x":-276.64,"y":-900.01,"z":31.08,"h":0}]',
    0,
    '[]'
);

-- Marcedas салон (MERC_SHOP, тип 12, sub_type 1 - обычный автосалон)
INSERT INTO `business_entity` (
    `name`,
    `mafiaOwner`,
    `type`,
    `sub_type`,
    `dimension`,
    `userId`,
    `money`,
    `reserve_money`,
    `tax`,
    `price`,
    `upgrade`,
    `param1`,
    `donate`,
    `multiple_price`,
    `max_per_day`,
    `positions_data`,
    `bankId`,
    `catalog_data`
) VALUES (
    'Marcedas салон',
    0,
    12,
    1,
    0,
    NULL,
    0,
    0,
    0,
    10000000,
    0,
    0,
    0,
    2,
    0,
    '[{"x":-1858.09,"y":-347.75,"z":49.84},{"x":-1861.14,"y":-349.58,"z":55.81,"h":180},{"x":-1898.63,"y":-366.70,"z":49.08,"h":0},{"x":-1895.85,"y":-301.50,"z":49.24,"h":0},{"x":-1898.63,"y":-366.70,"z":49.08,"h":0},{"x":-1898.63,"y":-366.70,"z":49.08,"h":0}]',
    0,
    '[]'
);

